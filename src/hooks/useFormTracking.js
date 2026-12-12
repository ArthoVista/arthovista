import { useCallback, useEffect, useRef } from "react";
import { getSchemeNameForPath, pushDataLayer } from "../utils/analytics";

export default function useFormTracking({
  formId,
  formName,
  serviceName = "General Consultation",
  isActive = true,
}) {
  const startedRef = useRef(false);
  const submittedRef = useRef(false);
  const abandonedRef = useRef(false);
  const startedAtRef = useRef(0);
  const lastFieldRef = useRef("");
  const filledFieldsRef = useRef(new Set());
  const serviceRef = useRef(serviceName);
  const pathRef = useRef(
    typeof window !== "undefined" ? window.location.pathname : ""
  );

  serviceRef.current = serviceName;

  const fireAbandon = useCallback(
    (reason = "navigation_or_exit") => {
      if (
        !startedRef.current ||
        submittedRef.current ||
        abandonedRef.current
      ) {
        return;
      }

      abandonedRef.current = true;
      const pagePath = pathRef.current;
      const schemeName = getSchemeNameForPath(pagePath);
      const timeSpent = startedAtRef.current
        ? Math.max(0, Date.now() - startedAtRef.current)
        : 0;

      pushDataLayer({
        event: "form_abandon",
        form_id: formId,
        form_name: formName,
        service_name: serviceRef.current,
        abandon_reason: reason,
        last_field: lastFieldRef.current || "unknown",
        fields_filled_count: filledFieldsRef.current.size,
        fields_filled: Array.from(filledFieldsRef.current).join(","),
        time_spent_msec: timeSpent,
        page_path: pagePath,
        ...(schemeName ? { scheme_name: schemeName } : {}),
      });
    },
    [formId, formName]
  );

  const trackFieldInteraction = useCallback(
    (fieldName, value) => {
      const hasValue =
        typeof value === "boolean"
          ? value
          : String(value ?? "").trim().length > 0;

      if (fieldName) {
        lastFieldRef.current = fieldName;
        if (hasValue) {
          filledFieldsRef.current.add(fieldName);
        }
      }

      if (!startedRef.current) {
        startedRef.current = true;
        submittedRef.current = false;
        abandonedRef.current = false;
        startedAtRef.current = Date.now();
        pathRef.current =
          typeof window !== "undefined" ? window.location.pathname : "";

        const schemeName = getSchemeNameForPath(pathRef.current);
        pushDataLayer({
          event: "form_start",
          form_id: formId,
          form_name: formName,
          service_name: serviceRef.current,
          first_field: fieldName || "unknown",
          page_path: pathRef.current,
          ...(schemeName ? { scheme_name: schemeName } : {}),
        });
      }
    },
    [formId, formName]
  );

  const trackFormSubmit = useCallback(
    (overrideServiceName) => {
      submittedRef.current = true;
      abandonedRef.current = false;
      const pagePath =
        typeof window !== "undefined"
          ? window.location.pathname
          : pathRef.current;
      const schemeName = getSchemeNameForPath(pagePath);
      const finalService = overrideServiceName || serviceRef.current;

      pushDataLayer({
        event: "generate_lead",
        form_id: formId,
        form_name: formName,
        service_name: finalService,
        currency: "INR",
        fields_filled_count: filledFieldsRef.current.size,
        page_path: pagePath,
        ...(schemeName ? { scheme_name: schemeName } : {}),
      });
    },
    [formId, formName]
  );

  const resetFormTracking = useCallback(() => {
    startedRef.current = false;
    submittedRef.current = false;
    abandonedRef.current = false;
    startedAtRef.current = 0;
    lastFieldRef.current = "";
    filledFieldsRef.current = new Set();
  }, []);

  // Track abandonment when modal closes (`isActive` flips false)
  useEffect(() => {
    if (!isActive && startedRef.current && !submittedRef.current) {
      fireAbandon("modal_closed");
      resetFormTracking();
    }
  }, [isActive, fireAbandon, resetFormTracking]);

  // Track abandonment on tab hide, page exit, or SPA route unmount
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handlePageHide = () => fireAbandon("page_exit");
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        fireAbandon("tab_hidden");
      }
    };

    window.addEventListener("pagehide", handlePageHide);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("pagehide", handlePageHide);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      fireAbandon("route_leave");
    };
  }, [fireAbandon]);

  return {
    trackFieldInteraction,
    trackFormSubmit,
    resetFormTracking,
    fireAbandon,
  };
}
