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

export function trackPageView({ path, title, location } = {}) {
  if (typeof window === "undefined") return;
  const pagePath = path || `${window.location.pathname}${window.location.search}`;
  const schemeName = getSchemeNameForPath(window.location.pathname);

  pushDataLayer({
    event: "page_view",
    page_path: pagePath,
    page_location: location || window.location.href,
    page_title: title || document.title,
    ...(schemeName ? { scheme_name: schemeName } : {}),
  });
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
