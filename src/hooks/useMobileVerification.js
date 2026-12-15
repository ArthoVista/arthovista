import { useCallback, useRef, useState } from "react";

export function isValidIndianMobile(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith("91")) return /^[6-9]\d{9}$/.test(digits.slice(2));
  if (digits.length === 11 && digits.startsWith("0")) return /^[6-9]\d{9}$/.test(digits.slice(1));
  return false;
}

/**
 * Shared mobile reachability check matching EligibilityResults Twilio verification flow.
 * Status cycles: "idle" -> "checking" -> "verified" | "failed".
 */
export function useMobileVerification() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const lastCheckedRef = useRef("");

  const resetVerification = useCallback(() => {
    setStatus("idle");
    setMessage("");
    lastCheckedRef.current = "";
  }, []);

  const verifyMobile = useCallback(
    async (rawMobile) => {
      const raw = String(rawMobile || "").trim();
      if (!raw || !isValidIndianMobile(raw)) {
        if (status !== "idle" || message) {
          resetVerification();
        }
        return { skipped: true, ok: true };
      }

      if (raw === lastCheckedRef.current && status !== "idle") {
        return {
          ok: status !== "failed",
          status,
          message,
        };
      }

      lastCheckedRef.current = raw;
      setStatus("checking");
      setMessage("");

      try {
        const res = await fetch("/api/eligibility/verify-mobile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mobileNumber: raw }),
        });
        const data = await res.json();
        if (data?.success && data?.reachable !== false) {
          setStatus("verified");
          setMessage("Number verified — reachable");
          return { ok: true, status: "verified", message: "Number verified — reachable" };
        }
        const failMsg =
          data?.message ||
          "This number is not reachable. Please use an active Indian mobile number.";
        setStatus("failed");
        setMessage(failMsg);
        return { ok: false, status: "failed", message: failMsg };
      } catch {
        setStatus("verified");
        setMessage("Verification unavailable — number accepted.");
        return {
          ok: true,
          status: "verified",
          message: "Verification unavailable — number accepted.",
        };
      }
    },
    [status, message, resetVerification]
  );

  return {
    verifyStatus: status,
    verifyMessage: message,
    verifyMobile,
    resetVerification,
  };
}
