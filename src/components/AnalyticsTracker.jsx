import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  initGa4IfConfigured,
  trackClick,
  trackPageView,
  trackScrollDepth,
  trackUserEngagement,
} from "../utils/analytics";

const SCROLL_MILESTONES = [25, 50, 75, 90];

export default function AnalyticsTracker() {
  const { pathname, search } = useLocation();
  const isInitialMountRef = useRef(true);
  const fullPath = `${pathname}${search}`;

  // 0. Initialize optional direct GA4 gtag.js if VITE_GA_MEASUREMENT_ID is configured
  useEffect(() => {
    initGa4IfConfigured();
  }, []);

  // 1. Track SPA page_view on route changes (after useDocumentMetadata updates title)
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return undefined;
    }

    const timer = window.setTimeout(() => {
      trackPageView({ path: fullPath });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [fullPath]);

  // 2. Track scroll milestones (25%, 50%, 75%, 90%) per route
  useEffect(() => {
    const firedMilestones = new Set();
    let frameId = null;

    const checkScrollDepth = () => {
      frameId = null;
      const docEl = document.documentElement;
      const scrollHeight = docEl.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;

      const percent = Math.min(
        100,
        Math.round((window.scrollY / scrollHeight) * 100)
      );

      for (const milestone of SCROLL_MILESTONES) {
        if (percent >= milestone && !firedMilestones.has(milestone)) {
          firedMilestones.add(milestone);
          trackScrollDepth(milestone, pathname);
        }
      }
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(checkScrollDepth);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [pathname]);

  // 3. Track active user_engagement time per route (10s milestone + exit/route-leave)
  useEffect(() => {
    let activeStart =
      document.visibilityState === "visible" ? Date.now() : null;
    let accumulatedMs = 0;

    const flushEngagement = () => {
      if (activeStart !== null) {
        accumulatedMs += Date.now() - activeStart;
        activeStart =
          document.visibilityState === "visible" ? Date.now() : null;
      }
      if (accumulatedMs >= 1000) {
        trackUserEngagement(accumulatedMs, pathname);
        accumulatedMs = 0;
      }
    };

    const milestoneTimer = window.setTimeout(flushEngagement, 10000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushEngagement();
        activeStart = null;
      } else if (activeStart === null) {
        activeStart = Date.now();
      }
    };

    const handlePageHide = () => {
      flushEngagement();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      window.clearTimeout(milestoneTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
      flushEngagement();
    };
  }, [pathname]);

  // 4. Track meaningful link & CTA button clicks
  useEffect(() => {
    const handleClick = (event) => {
      const target = event.target?.closest?.("a, button");
      if (!target) return;

      // Ignore form submit buttons (covered by generate_lead)
      if (target.tagName === "BUTTON" && target.type === "submit") return;

      const text = (
        target.getAttribute("aria-label") ||
        target.textContent ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim();

      if (target.tagName === "A") {
        const href = target.getAttribute("href") || "";
        let clickType = "internal_link";
        let outbound = false;

        if (href.startsWith("tel:")) {
          clickType = "phone_call";
          outbound = true;
        } else if (href.includes("wa.me")) {
          clickType = "whatsapp_chat";
          outbound = true;
        } else if (href.startsWith("mailto:")) {
          clickType = "email_link";
          outbound = true;
        } else if (
          /^https?:\/\//i.test(href) &&
          !href.startsWith("https://www.arthovista.com")
        ) {
          clickType = "outbound_link";
          outbound = true;
        } else if (href.startsWith("#")) {
          clickType = "anchor_cta";
        }

        trackClick({
          linkUrl: href,
          linkText: text,
          outbound,
          clickType,
          pagePath: pathname,
        });
        return;
      }

      if (text) {
        trackClick({
          linkUrl: pathname,
          linkText: text,
          outbound: false,
          clickType: "button_cta",
          pagePath: pathname,
        });
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
}
