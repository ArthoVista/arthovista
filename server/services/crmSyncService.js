/**
 * Syncs Website Eligibility Checker leads and consultation updates to Sales CRM.
 * Uses non-blocking HTTP webhook push with shared secret verification.
 */

function getCrmWebhookConfig() {
  const url = (process.env.CRM_WEBHOOK_URL || '').trim();
  const secret = (process.env.CRM_WEBHOOK_SECRET || '').trim();
  const organizationId = (process.env.CRM_ORGANIZATION_ID || '').trim();
  return { url, secret, organizationId };
}

function formatMatchedSchemes(results) {
  if (!Array.isArray(results)) return [];
  return results.map((r) => ({
    schemeCode: r?.schemeSnapshot?.code || r?.schemeCode || '',
    schemeName: r?.schemeSnapshot?.schemeName || r?.schemeName || '',
    category: r?.schemeSnapshot?.category || r?.category || '',
    department: r?.schemeSnapshot?.department || r?.department || '',
    maxBenefitDisplay: r?.schemeSnapshot?.maxBenefitDisplay || r?.maxBenefitDisplay || '',
    ruleVersionUsed: r?.ruleVersionUsed || 1,
    status: r?.status || '',
    matchScore: typeof r?.matchScore === 'number' ? r.matchScore : 0,
    reasonsForMatching: Array.isArray(r?.reasonsForMatching) ? r.reasonsForMatching : [],
    missingRequirements: Array.isArray(r?.missingRequirements) ? r.missingRequirements : [],
    criteriaNeedingVerification: Array.isArray(r?.criteriaNeedingVerification) ? r.criteriaNeedingVerification : [],
    requiredDocuments: Array.isArray(r?.requiredDocuments) ? r.requiredDocuments : [],
  }));
}

function buildEligibilityWebhookPayload({ lead, assessment, report, results, eventType = 'lead_submitted', eventIdOverride = '' }) {
  const profile = (assessment && assessment.profileSnapshot) || {};
  const websiteLeadId = lead && lead._id ? String(lead._id) : '';
  const assessmentCode =
    (assessment && assessment.assessmentId) ||
    (typeof lead?.assessmentId === 'string' ? lead.assessmentId : '') ||
    '';

  const fundingCategories = Array.isArray(lead?.fundingCategories) && lead.fundingCategories.length > 0
    ? lead.fundingCategories
    : Array.isArray(assessment?.selectedCategories)
      ? assessment.selectedCategories
      : [];

  const eventId =
    eventIdOverride ||
    `elig:${websiteLeadId || assessmentCode || lead?.mobileNumber || Date.now()}:${eventType}:${assessmentCode || 'na'}`;

  return {
    eventId,
    eventType,
    websiteLeadId,
    assessmentId: assessmentCode,
    fullName: lead?.fullName || '',
    mobileNumber: lead?.mobileNumber || '',
    email: lead?.email || '',
    businessName: lead?.businessName || profile.businessName || '',
    businessSector: lead?.businessSector || profile.sector || '',
    state: lead?.state || profile.state || '',
    city: profile.city || '',
    fundingCategories,
    summaryCounts: assessment?.summaryCounts || null,
    consultationRequested: Boolean(lead?.consultationRequested || assessment?.consultationRequested),
    reportId: report?.reportId || '',
    matchedSchemes: formatMatchedSchemes(results),
    submittedAt: lead?.createdAt || new Date().toISOString(),
  };
}

async function pushEligibilityLeadToCrm({ lead, assessment, report, results, eventType = 'lead_submitted', eventIdOverride = '', timeoutMs = 5000 }) {
  const { url, secret, organizationId } = getCrmWebhookConfig();
  if (!url) {
    return { skipped: true, reason: 'CRM_WEBHOOK_URL not configured' };
  }

  const payload = buildEligibilityWebhookPayload({ lead, assessment, report, results, eventType, eventIdOverride });
  const headers = {
    'Content-Type': 'application/json',
  };
  if (secret) {
    headers['x-webhook-secret'] = secret;
  }
  if (organizationId) {
    headers['x-organization-id'] = organizationId;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const bodyText = await response.text();
    let parsed = null;
    try {
      parsed = bodyText ? JSON.parse(bodyText) : null;
    } catch {
      parsed = { raw: bodyText };
    }

    if (!response.ok) {
      throw new Error(`CRM webhook returned HTTP ${response.status}: ${parsed?.message || bodyText}`);
    }

    return { ok: true, status: response.status, data: parsed };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Non-fatal wrapper that returns a resolved promise so serverless handlers can await
 * completion before returning the HTTP response without ever failing the user request.
 */
function syncEligibilityLeadToCrm(params) {
  return pushEligibilityLeadToCrm(params).catch((err) => {
    console.warn('⚠️  CRM eligibility sync failed (non-fatal):', err.message);
    return { ok: false, error: err.message };
  });
}

function getEmiCrmWebhookConfig() {
  const explicitUrl = (process.env.CRM_EMI_WEBHOOK_URL || '').trim();
  const baseWebhookUrl = (process.env.CRM_WEBHOOK_URL || '').trim();
  const url =
    explicitUrl ||
    (baseWebhookUrl ? baseWebhookUrl.replace(/\/website-eligibility\/?$/i, '/emi-calculator') : '');
  const secret = (process.env.CRM_EMI_WEBHOOK_SECRET || process.env.CRM_WEBHOOK_SECRET || '').trim();
  const organizationId = (process.env.CRM_ORGANIZATION_ID || '').trim();
  return { url, secret, organizationId };
}

function buildEmiWebhookPayload(data) {
  const submittedAt = data.submittedAt || new Date().toISOString();
  return {
    eventId: data.eventId,
    externalLeadId: data.externalLeadId,
    name: data.fullName,
    phone: data.mobileNumber,
    email: data.email || '',
    businessName: data.businessName || '',
    company: data.businessName || '',
    location: data.location || '',
    consent: Boolean(data.consent),
    preferredScheme: data.preferredScheme || '',
    requestedLoanAmount: Number(data.requestedLoanAmount),
    interestRate: Number(data.interestRate),
    loanTenure: Number(data.loanTenure),
    tenureUnit: data.tenureUnit || 'years',
    monthlyEmi: Number(data.monthlyEmi),
    totalInterestPayable: Number(data.totalInterestPayable),
    totalRepaymentAmount: Number(data.totalRepaymentAmount),
    businessCategory: data.businessCategory || '',
    businessStage: data.businessStage || '',
    applicantCategory: data.applicantCategory || '',
    recommendedSchemes: Array.isArray(data.recommendedSchemes) ? data.recommendedSchemes : [],
    // Twilio Lookup v2 validation metadata (not OTP / identity verification)
    phoneValidationStatus: data.phoneValidationStatus || 'unavailable',
    phoneLineStatus: data.phoneLineStatus || null,
    phoneLineType: data.phoneLineType || null,
    phoneLookupAt: data.phoneLookupAt || null,
    submittedAt,
  };
}

/**
 * Strict, retry-safe push for EMI Calculator leads.
 * Throws or returns ok: false unless CRM explicitly confirms database persistence.
 */
async function pushEmiLeadToCrm(data, { timeoutMs = 8000 } = {}) {
  const { url, secret, organizationId } = getEmiCrmWebhookConfig();
  if (!url) {
    return {
      ok: false,
      persisted: false,
      statusCode: 503,
      retryable: true,
      error: 'CRM_EMI_WEBHOOK_URL or CRM_WEBHOOK_URL is not configured.',
    };
  }

  const payload = buildEmiWebhookPayload(data);
  const headers = { 'Content-Type': 'application/json' };
  if (secret) headers['x-webhook-secret'] = secret;
  if (organizationId) headers['x-organization-id'] = organizationId;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const bodyText = await response.text();
    let parsed = null;
    try {
      parsed = bodyText ? JSON.parse(bodyText) : null;
    } catch {
      parsed = { raw: bodyText };
    }

    if (!response.ok || !parsed?.success || parsed?.persisted === false) {
      return {
        ok: false,
        persisted: false,
        statusCode: response.status >= 500 ? 502 : response.status || 502,
        retryable: response.status >= 500 || response.status === 429,
        error: parsed?.message || `CRM webhook returned HTTP ${response.status}`,
      };
    }

    return {
      ok: true,
      persisted: true,
      status: response.status,
      data: parsed,
    };
  } catch (err) {
    return {
      ok: false,
      persisted: false,
      statusCode: 503,
      retryable: true,
      error: err.name === 'AbortError' ? 'CRM request timed out.' : err.message,
    };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = {
  buildEligibilityWebhookPayload,
  pushEligibilityLeadToCrm,
  syncEligibilityLeadToCrm,
  getEmiCrmWebhookConfig,
  buildEmiWebhookPayload,
  pushEmiLeadToCrm,
};
