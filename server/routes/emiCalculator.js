const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  normalizeIndianMobile,
  verifyMobileReachability,
} = require('../services/twilioService');
const { pushEmiLeadToCrm } = require('../services/crmSyncService');

const router = express.Router();

const submitLeadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many enquiry submissions. Please try again shortly.' },
});

function sanitizeText(val, maxLen = 200) {
  if (val === null || val === undefined) return '';
  return String(val).replace(/[<>]/g, '').trim().slice(0, maxLen);
}

// POST /api/emi-calculator/submit-lead
// Validates the mobile number using the existing Twilio Lookup v2 integration
// (no OTP / Twilio Verify) and persists the lead into the existing ArthoVista CRM.
router.post('/submit-lead', submitLeadLimiter, async (req, res) => {
  const body = req.body || {};
  const fullName = sanitizeText(body.fullName, 160);
  const mobileNumber = normalizeIndianMobile(body.mobileNumber);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const businessName = sanitizeText(body.businessName, 180);
  const preferredScheme = sanitizeText(body.preferredScheme, 180);
  const consent = Boolean(body.consent);

  if (!fullName) {
    return res.status(400).json({ success: false, message: 'Full name is required.' });
  }
  if (!mobileNumber) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid 10-digit Indian mobile number.',
    });
  }
  if (!consent) {
    return res.status(400).json({
      success: false,
      message: 'Please provide consent to be contacted by ArthoVista.',
    });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  const requestedLoanAmount = Number(body.requestedLoanAmount);
  const interestRate = Number(body.interestRate);
  const loanTenure = Number(body.loanTenure);
  const tenureUnit = body.tenureUnit === 'months' ? 'months' : 'years';
  const monthlyEmi = Number(body.monthlyEmi);
  const totalInterestPayable = Number(body.totalInterestPayable);
  const totalRepaymentAmount = Number(body.totalRepaymentAmount);

  if (
    !Number.isFinite(requestedLoanAmount) ||
    requestedLoanAmount < 50000 ||
    !Number.isFinite(interestRate) ||
    interestRate < 0 ||
    !Number.isFinite(loanTenure) ||
    loanTenure <= 0 ||
    !Number.isFinite(monthlyEmi) ||
    !Number.isFinite(totalInterestPayable) ||
    !Number.isFinite(totalRepaymentAmount)
  ) {
    return res.status(400).json({
      success: false,
      message: 'Valid EMI calculation values are required.',
    });
  }

  // Reuse existing Twilio Lookup v2 integration once per submit.
  // Rejects only invalid format or explicitly unreachable numbers;
  // degrades gracefully if Twilio Lookup is temporarily unavailable.
  const lookupResult = await verifyMobileReachability(mobileNumber);
  if (!lookupResult.ok) {
    return res.status(lookupResult.statusCode || 400).json({
      success: false,
      phoneValidationStatus: lookupResult.lookupStatus || 'unreachable',
      phoneLineStatus: lookupResult.lineStatus || null,
      message: lookupResult.message,
    });
  }

  const cleanPhone = mobileNumber.replace(/\D/g, '').slice(-10);
  const externalLeadId =
    sanitizeText(body.externalLeadId, 160) ||
    `EMI_${cleanPhone}_${Math.round(requestedLoanAmount)}_${interestRate}_${loanTenure}${tenureUnit[0]}`;
  const eventId =
    sanitizeText(body.eventId, 200) ||
    `emi_calc:${externalLeadId}`;

  const recommendedSchemes = Array.isArray(body.recommendedSchemes)
    ? body.recommendedSchemes
        .filter((s) => s && s.schemeName)
        .slice(0, 12)
        .map((s) => ({
          schemeCode: sanitizeText(s.schemeCode, 80),
          schemeName: sanitizeText(s.schemeName, 180),
          category: sanitizeText(s.assistanceType || s.category, 100),
          maxBenefitDisplay: sanitizeText(s.maxBenefitDisplay, 160),
          matchScore: typeof s.matchScore === 'number' ? s.matchScore : undefined,
        }))
    : [];

  const crmResult = await pushEmiLeadToCrm({
    eventId,
    externalLeadId,
    fullName,
    mobileNumber,
    email,
    businessName,
    preferredScheme,
    consent: true,
    requestedLoanAmount,
    interestRate,
    loanTenure,
    tenureUnit,
    monthlyEmi,
    totalInterestPayable,
    totalRepaymentAmount,
    businessCategory: sanitizeText(body.businessCategory, 120),
    businessStage: sanitizeText(body.businessStage, 120),
    applicantCategory: sanitizeText(body.applicantCategory, 120),
    recommendedSchemes,
    phoneValidationStatus: lookupResult.lookupStatus || 'unavailable',
    phoneLineStatus: lookupResult.lineStatus || null,
    phoneLineType: lookupResult.lineType || null,
    phoneLookupAt: lookupResult.checkedAt || new Date().toISOString(),
    submittedAt: new Date().toISOString(),
  });

  if (!crmResult.ok || !crmResult.persisted) {
    return res.status(crmResult.statusCode || 503).json({
      success: false,
      persisted: false,
      retryable: crmResult.retryable !== false,
      message:
        'We could not save your enquiry right now due to a temporary issue. Please click Retry.',
      error: crmResult.error,
    });
  }

  return res.status(crmResult.status === 200 ? 200 : 201).json({
    success: true,
    persisted: true,
    leadId: crmResult.data?.leadId || null,
    id: crmResult.data?.id || null,
    source: 'EMI_CALCULATOR',
    phoneValidationStatus: lookupResult.lookupStatus || 'unavailable',
    phoneLineStatus: lookupResult.lineStatus || null,
    message: 'Your enquiry has been saved. Our advisory team will contact you shortly.',
  });
});

module.exports = router;
