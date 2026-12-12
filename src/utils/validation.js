/**
 * Shared validation helpers for scheme enquiry forms.
 */

export function isValidIndianMobile(value) {
  const compactNumber = String(value || "").trim().replace(/[\s()-]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(compactNumber);
}

export function getSchemeContactFieldError(field, value) {
  if (field === "name" && !value.trim()) {
    return "Enter your full name.";
  }
  if (field === "phone" && !isValidIndianMobile(value)) {
    return "Enter a valid 10-digit Indian mobile number.";
  }
  if (
    field === "email" &&
    value.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  ) {
    return "Enter a valid email address.";
  }
  return "";
}
