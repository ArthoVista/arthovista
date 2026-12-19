const SCHEME_NAMES = {
  "/scheme/pmegp": "PMEGP Scheme",
  "/scheme/cgtmse": "CGTMSE Scheme",
  "/scheme/ahidf": "AHIDF Scheme",
  "/scheme/mudra": "Mudra Loan (PMMY)",
  "/scheme/startup-india": "Startup India Seed Fund (SISFS)",
  "/scheme/stand-up": "Stand-Up India Scheme",
  "/scheme/pm-fme": "PM-FME Scheme",
  "/scheme/birac": "BIRAC BIG Grant",
  "/scheme/naiff": "NAIFF / Agri Infra Fund",
  "/scheme/cgss": "CGSS Scheme",
  "/scheme/rkvy-raftaar": "RKVY-RAFTAAR Scheme",
};

export function getSchemeNameForPath(pathname) {
  if (!pathname) return "";
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return SCHEME_NAMES[normalized] || "";
}

export function pushDataLayer(payload) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

// Google Ads conversion label for a successfully saved CGTMSE landing page enquiry.
export const CGTMSE_CONVERSION_SEND_TO = "AW-18626862539/sxk9COXTlswdEMu7_bFF";

// Same Ads conversion label, used for a lead successfully raised through the
// eligibility checker's lead-submit step (unlock & download flow).
export const ELIGIBILITY_LEAD_CONVERSION_SEND_TO = CGTMSE_CONVERSION_SEND_TO;

/**
 * Fires a Google Ads conversion exactly like the gtag_report_conversion
 * snippet supplied by Google Ads. Prefers window.gtag (real gtag.js or the
 * index.html shim) and falls back to a plain dataLayer push so GTM listeners
 * still receive a `conversion` event. No navigation callback is used because
 * the caller keeps the user on the page after a successful submission.
 */
export function trackGoogleAdsConversion({ sendTo, value = 1.0, currency = "INR" } = {}) {
  if (typeof window === "undefined" || !sendTo) return;
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: sendTo,
      value,
      currency,
    });
    return;
  }
  pushDataLayer({
    event: "conversion",
    send_to: sendTo,
    value,
    currency,
  });
}

const GA_MEASUREMENT_ID =
  typeof import.meta !== "undefined" && import.meta.env
    ? String(import.meta.env.VITE_GA_MEASUREMENT_ID || "").trim()
    : "";

let ga4Initialized = false;
let lastTrackedPagePath = null;

/**
 * Optionally initializes direct GA4 gtag.js when VITE_GA_MEASUREMENT_ID is set.
 * Safe no-op when unset so existing GTM (`GTM-TKCLTRNL`) & Google Ads conversions
 * continue working untouched with zero duplicate page_view events.
 */
export function initGa4IfConfigured() {
  if (typeof window === "undefined" || ga4Initialized) return false;
  if (!GA_MEASUREMENT_ID || !/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)) return false;

  ga4Initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };

  if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"]`)) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(s);
  }

  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  return true;
}

export function trackPageView({ path, title, location } = {}) {
  if (typeof window === "undefined") return;
  const pagePath = path || `${window.location.pathname}${window.location.search}`;
  if (lastTrackedPagePath === pagePath) return;
  lastTrackedPagePath = pagePath;

  const schemeName = getSchemeNameForPath(window.location.pathname);

  pushDataLayer({
    event: "page_view",
    page_path: pagePath,
    page_location: location || window.location.href,
    page_title: title || document.title,
    ...(schemeName ? { scheme_name: schemeName } : {}),
  });

  if (ga4Initialized && typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_location: location || window.location.href,
      page_title: title || document.title,
    });
  }
}

export function trackScrollDepth(percentScrolled, pagePath) {
  if (typeof window === "undefined") return;
  const path = pagePath || window.location.pathname;
  const schemeName = getSchemeNameForPath(path);

  pushDataLayer({
    event: "scroll",
    percent_scrolled: percentScrolled,
    page_path: path,
    page_title: document.title,
    ...(schemeName ? { scheme_name: schemeName } : {}),
  });
}

export function trackUserEngagement(engagementTimeMsec, pagePath) {
  if (typeof window === "undefined" || engagementTimeMsec <= 0) return;
  const path = pagePath || window.location.pathname;
  const schemeName = getSchemeNameForPath(path);

  pushDataLayer({
    event: "user_engagement",
    engagement_time_msec: Math.round(engagementTimeMsec),
    page_path: path,
    page_title: document.title,
    ...(schemeName ? { scheme_name: schemeName } : {}),
  });
}

export function trackClick({
  linkUrl = "",
  linkText = "",
  outbound = false,
  clickType = "ui_click",
  pagePath,
} = {}) {
  if (typeof window === "undefined") return;
  const path = pagePath || window.location.pathname;
  const schemeName = getSchemeNameForPath(path);

  pushDataLayer({
    event: "click",
    click_type: clickType,
    link_url: linkUrl,
    link_text: linkText.slice(0, 120),
    outbound,
    page_path: path,
    ...(schemeName ? { scheme_name: schemeName } : {}),
  });
}

/**
 * Tracks non-PII EMI Calculator & scheme funnel events through the existing dataLayer.
 * Never pass name, phone, email, or business name into metadata.
 */
export function trackEmiEvent(eventName, metadata = {}) {
  if (typeof window === "undefined" || !eventName) return;
  const ALLOWED = new Set([
    "emi_calculated",
    "scheme_recommended",
    "scheme_clicked",
    "check_eligibility_clicked",
    "emi_enquiry_started",
    "phone_lookup_checked",
    "emi_lead_submitted",
  ]);
  if (!ALLOWED.has(eventName)) return;

  pushDataLayer({
    event: eventName,
    page_path: window.location.pathname,
    ...metadata,
  });
}
