export const EMI_LIMITS = {
  MIN_PRINCIPAL: 50000, // ₹50,000
  MAX_PRINCIPAL: 100000000, // ₹10 Crore
  DEFAULT_PRINCIPAL: 1000000, // ₹10 Lakh
  MIN_RATE: 0,
  SLIDER_MIN_RATE: 1,
  MAX_RATE: 30,
  DEFAULT_RATE: 10.5,
  MIN_MONTHS: 6,
  MAX_MONTHS: 240, // 20 years
  DEFAULT_TENURE_YEARS: 5,
};

export function formatINR(amount, { decimals = 0 } = {}) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(decimals === 0 ? Math.round(num) : num);
}

export function formatCompactINR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return "₹0";
  if (num >= 10000000) {
    const cr = num / 10000000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2)} Cr`;
  }
  if (num >= 100000) {
    const l = num / 100000;
    return `₹${Number.isInteger(l) ? l : l.toFixed(2)} L`;
  }
  return formatINR(num);
}

export function toTotalMonths(tenure, tenureUnit = "years") {
  const t = Number(tenure);
  if (!Number.isFinite(t)) return NaN;
  return tenureUnit === "years" ? Math.round(t * 12) : Math.round(t);
}

export function validateEmiInputs({ principal, annualRate, tenure, tenureUnit = "years" }) {
  const errors = {};
  const p = Number(principal);
  const r = Number(annualRate);
  const months = toTotalMonths(tenure, tenureUnit);

  if (!Number.isFinite(p) || p < EMI_LIMITS.MIN_PRINCIPAL) {
    errors.principal = `Minimum loan amount is ${formatINR(EMI_LIMITS.MIN_PRINCIPAL)}.`;
  } else if (p > EMI_LIMITS.MAX_PRINCIPAL) {
    errors.principal = `Maximum loan amount is ${formatINR(EMI_LIMITS.MAX_PRINCIPAL)} (₹10 Crore).`;
  }

  if (!Number.isFinite(r) || r < EMI_LIMITS.MIN_RATE) {
    errors.annualRate = "Interest rate cannot be negative.";
  } else if (r > EMI_LIMITS.MAX_RATE) {
    errors.annualRate = `Interest rate cannot exceed ${EMI_LIMITS.MAX_RATE}% p.a.`;
  }

  if (!Number.isFinite(months) || months < EMI_LIMITS.MIN_MONTHS) {
    errors.tenure = "Minimum loan tenure is 6 months.";
  } else if (months > EMI_LIMITS.MAX_MONTHS) {
    errors.tenure = "Maximum loan tenure is 20 years (240 months).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    totalMonths: months,
  };
}

/**
 * Standard reducing-balance EMI calculation:
 *   EMI = P * R * (1 + R)^N / ((1 + R)^N - 1)
 * Zero-interest loans are handled separately: EMI = P / N.
 */
export function calculateEmi({ principal, annualRate, tenure, tenureUnit = "years" }) {
  const validation = validateEmiInputs({ principal, annualRate, tenure, tenureUnit });
  if (!validation.valid) {
    return null;
  }

  const P = Math.round(Number(principal));
  const annualPct = Number(annualRate);
  const N = validation.totalMonths;

  let monthlyEmiRaw;
  if (annualPct === 0) {
    monthlyEmiRaw = P / N;
  } else {
    const R = annualPct / 12 / 100;
    const factor = Math.pow(1 + R, N);
    monthlyEmiRaw = (P * R * factor) / (factor - 1);
  }

  const monthlyEmi = Math.round(monthlyEmiRaw);
  const totalRepayment = Math.round(monthlyEmiRaw * N);
  const totalInterest = Math.max(0, totalRepayment - P);
  const principalSharePct = totalRepayment > 0 ? Math.round((P / totalRepayment) * 1000) / 10 : 100;
  const interestSharePct = Math.max(0, Math.round((100 - principalSharePct) * 10) / 10);

  return {
    principal: P,
    annualRate: annualPct,
    tenure: Number(tenure),
    tenureUnit,
    totalMonths: N,
    monthlyEmi,
    totalInterest,
    totalRepayment,
    principalSharePct,
    interestSharePct,
  };
}
