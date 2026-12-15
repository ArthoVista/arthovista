export function setEnquirySuccessParam() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.get("enquiry") === "success") return;
    url.searchParams.set("enquiry", "success");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
  } catch {
    // Ignore history API failures in restricted environments
  }
}

export function clearEnquirySuccessParam() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("enquiry")) return;
    url.searchParams.delete("enquiry");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
  } catch {
    // Ignore history API failures in restricted environments
  }
}
