const express = require('express');
const crypto = require('crypto');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const router = express.Router();

const Scheme = require('../models/Scheme');
const SchemeEligibilityRule = require('../models/SchemeEligibilityRule');
const BusinessProfile = require('../models/BusinessProfile');
const EligibilityAssessment = require('../models/EligibilityAssessment');
const AssessmentResult = require('../models/AssessmentResult');
const Lead = require('../models/Lead');
const GeneratedReport = require('../models/GeneratedReport');
const { evaluateAllSchemes } = require('../utils/eligibilityEngine');
const { generateEligibilityReportPDF } = require('../utils/pdfReportGenerator');
const { SEED_SCHEMES } = require('../utils/seedEligibility');
const { syncEligibilityLeadToCrm } = require('../services/crmSyncService');

const memoryStore = {
  assessments: new Map(),
  leads: new Map(),
  reports: new Map(),
};

function isDbConnected() {
  return mongoose.connection && mongoose.connection.readyState === 1;
}

const assessLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many eligibility assessments. Please try again in a few minutes.' },
});

const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many submissions. Please try again shortly.' },
});

function sanitizeText(val, maxLen = 200) {
  if (val === null || val === undefined) return '';
  return String(val)
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function sanitizeNumber(val) {
  if (val === null || val === undefined || val === '') return null;
  const num = Number(val);
  if (Number.isNaN(num) || num < 0) return null;
  return Math.round(num);
}

function normalizeIndianMobile(raw) {
  if (!raw) return null;
  const digits = String(raw).replace(/\D/g, '');
  let tenDigits = '';
  if (digits.length === 10) {
    tenDigits = digits;
  } else if (digits.length === 12 && digits.startsWith('91')) {
    tenDigits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    tenDigits = digits.slice(1);
  } else {
    return null;
  }
  if (!/^[6-9]\d{9}$/.test(tenDigits)) {
    return null;
  }
  return `+91${tenDigits}`;
}

function generateId(prefix) {
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  const yr = new Date().getFullYear();
  return `${prefix}-${yr}-${rand}`;
}

// ── Twilio Line Status Check (Lookup v2) ──
let twilioClient = null;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  try {
    twilioClient = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    console.log('✅  Twilio Lookup client initialized for mobile verification.');
  } catch (err) {
    console.warn('⚠️  Twilio SDK failed to initialize:', err.message);
  }
} else {
  console.warn('⚠️  TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN not set — mobile verification disabled.');
}

// POST /api/eligibility/verify-mobile
// Verifies an Indian mobile number is reachable via Twilio Lookup v2 line_status field
const verifyMobileLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 min
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many verification attempts. Please try again in a few minutes.' },
});

router.post('/verify-mobile', verifyMobileLimiter, async (req, res) => {
  try {
    const { mobileNumber } = req.body || {};

    // Normalize to +91XXXXXXXXXX
    const normalized = normalizeIndianMobile(mobileNumber);
    if (!normalized) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mobile number format. Please enter a valid 10-digit Indian mobile number.',
      });
    }

    // Check if Twilio is available
    if (!twilioClient) {
      // Graceful degradation — allow any normalized number if Twilio not configured
      return res.json({
        success: true,
        verified: true,
        reachable: true,
        message: 'Mobile verification is currently unavailable. Number accepted.',
        mobileNumber: normalized,
      });
    }

    // Call Twilio Lookup v2 with line_status field
    const lookup = await twilioClient.lookups.v2
      .phoneNumbers(normalized)
      .fetch({ fields: 'line_status' });

    const lineStatus = lookup.lineStatus?.status;

    // Accept only 'reachable'. Reject: 'unreachable', 'disconnected', 'unknown', null
    const isReachable = lineStatus === 'reachable';

    if (!isReachable) {
      return res.status(400).json({
        success: false,
        reachable: false,
        lineStatus,
        message: `This number is not currently reachable (status: ${lineStatus || 'unknown'}). Please use an active Indian mobile number.`,
        mobileNumber: normalized,
      });
    }

    return res.json({
      success: true,
      reachable: true,
      lineStatus,
      mobileNumber: normalized,
    });
  } catch (err) {
    console.error('Twilio Lookup error:', err.message);
    // Degrade gracefully on Twilio errors — don't block the user
    const normalized = normalizeIndianMobile(req.body?.mobileNumber);
    if (normalized) {
      return res.json({
        success: true,
        reachable: null,
        message: 'Verification service temporarily unavailable. Number accepted.',
        mobileNumber: normalized,
      });
    }
    return res.status(500).json({ success: false, message: 'Unable to verify mobile number. Please try again.' });
  }
});

// GET /api/eligibility/categories
router.get('/categories', async (req, res) => {
  try {
    const schemes = await Scheme.find({ status: { $ne: 'archived' } })
      .select('code schemeName category department status applicationWindowStatus lastVerifiedAt')
      .lean();

    const grouped = {};
    for (const s of schemes) {
      if (!grouped[s.category]) grouped[s.category] = [];
      grouped[s.category].push({
        code: s.code,
        schemeName: s.schemeName,
        status: s.status,
        applicationWindowStatus: s.applicationWindowStatus,
        lastVerifiedAt: s.lastVerifiedAt,
      });
    }

    res.json({ success: true, categories: grouped });
  } catch (err) {
    console.error('Error fetching categories:', err);
    res.status(500).json({ success: false, message: 'Failed to load funding categories.' });
  }
});

// POST /api/eligibility/assess
router.post('/assess', assessLimiter, async (req, res) => {
  try {
    const body = req.body || {};

    // Basic required validation
    const businessName = sanitizeText(body.businessName, 160);
    const applicantType = sanitizeText(body.applicantType, 60);
    const sector = sanitizeText(body.sector, 60);
    const state = sanitizeText(body.state, 80);
    const ruralUrban = sanitizeText(body.ruralUrban, 30);
    const businessStage = sanitizeText(body.businessStage, 60);

    if (!businessName || !applicantType || !sector || !state || !ruralUrban || !businessStage) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all required business profile fields.',
      });
    }

    const profileData = {
      businessName,
      applicantType,
      sector,
      state,
      district: sanitizeText(body.district, 80),
      ruralUrban: ['rural', 'urban', 'semi_urban'].includes(ruralUrban) ? ruralUrban : 'urban',
      businessStage,
      establishmentYear: body.establishmentYear ? Number(body.establishmentYear) : null,
      udyamRegistration: ['yes', 'no', 'applied'].includes(body.udyamRegistration) ? body.udyamRegistration : 'no',
      dpiitRecognition: ['yes', 'no', 'applied', 'not_applicable'].includes(body.dpiitRecognition)
        ? body.dpiitRecognition
        : 'not_applicable',
      gstRegistration: ['yes', 'no', 'not_applicable'].includes(body.gstRegistration)
        ? body.gstRegistration
        : 'no',
      annualTurnover: sanitizeText(body.annualTurnover || 'no_revenue', 60),
      totalProjectCost: sanitizeNumber(body.totalProjectCost),
      existingInvestment: sanitizeNumber(body.existingInvestment),
      plantMachineryInvestment: sanitizeNumber(body.plantMachineryInvestment),
      fundingRequired: sanitizeNumber(body.fundingRequired),
      ownContribution: sanitizeNumber(body.ownContribution),
      hasExistingLoan: ['yes', 'no', 'not_applicable'].includes(body.hasExistingLoan) ? body.hasExistingLoan : 'no',
      outstandingLoanAmount: sanitizeNumber(body.outstandingLoanAmount),
      fundingPurpose: ['new_project', 'expansion', 'working_capital', 'both', 'not_applicable'].includes(body.fundingPurpose)
        ? body.fundingPurpose
        : 'new_project',
      supportTypes: Array.isArray(body.supportTypes)
        ? body.supportTypes.map((s) => sanitizeText(s, 40)).filter(Boolean)
        : ['not_sure'],
      preselectedCategory: sanitizeText(body.preselectedCategory, 40),
      specialCategory: sanitizeText(body.specialCategory || 'general', 30),
      isWomenOwned: Boolean(body.isWomenOwned),
      // Sanitize sectorDetails (never store Aadhaar, PAN, bank account)
      sectorDetails: typeof body.sectorDetails === 'object' && body.sectorDetails !== null
        ? Object.fromEntries(
            Object.entries(body.sectorDetails)
              .filter(([k]) => !/aadhaar|pan|bank|account|ifsc/i.test(k))
              .map(([k, v]) => [sanitizeText(k, 40), typeof v === 'boolean' ? v : sanitizeText(v, 160)])
          )
        : {},
    };

    let schemesWithRules = [];
    if (isDbConnected()) {
      // Load active/verifiable schemes and their active rules from MongoDB
      const schemes = await Scheme.find({ status: { $ne: 'archived' } }).lean();
      const schemeIds = schemes.map((s) => s._id);
      const rules = await SchemeEligibilityRule.find({
        schemeId: { $in: schemeIds },
        isActive: true,
      }).lean();

      const ruleMap = new Map();
      for (const r of rules) {
        ruleMap.set(String(r.schemeId), r);
      }

      schemesWithRules = schemes.map((scheme) => ({
        scheme,
        rule: ruleMap.get(String(scheme._id)) || null,
      }));
    } else {
      // Fallback to verified seed schemes when DB is not configured
      schemesWithRules = SEED_SCHEMES.map((item, idx) => ({
        scheme: { _id: `seed-${idx}`, ruleVersion: 1, ...item.scheme },
        rule: item.rule,
      }));
    }

    const { results, summaryCounts } = evaluateAllSchemes(profileData, schemesWithRules);

    const assessmentCode = generateId('AV-ELIG');
    const selectedCategories = Array.from(new Set(results.map((r) => r.scheme.category)));

    const ipRaw = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '';
    const ipHash = crypto.createHash('sha256').update(String(ipRaw)).digest('hex').slice(0, 16);

    const resultDocs = results.map(({ scheme, rule, evaluation }) => ({
      schemeId: scheme._id,
      ruleId: rule ? rule._id : null,
      ruleVersionUsed: scheme.ruleVersion || 1,
      schemeSnapshot: {
        code: scheme.code,
        schemeName: scheme.schemeName,
        slug: scheme.slug,
        category: scheme.category,
        department: scheme.department,
        shortDescription: scheme.shortDescription,
        benefitType: scheme.benefitType,
        benefitDescription: scheme.benefitDescription,
        maxBenefitDisplay: scheme.maxBenefitDisplay,
        isIndirectFundOfFunds: scheme.isIndirectFundOfFunds,
        fundOfFundsNote: scheme.fundOfFundsNote,
        applicationProcess: scheme.applicationProcess,
        sourceUrl: scheme.sourceUrl,
        lastVerifiedAt: scheme.lastVerifiedAt,
        applicationWindowStatus: scheme.applicationWindowStatus,
      },
      ...evaluation,
    }));

    if (isDbConnected()) {
      const savedProfile = await BusinessProfile.create(profileData);
      const savedAssessment = await EligibilityAssessment.create({
        assessmentId: assessmentCode,
        businessProfileId: savedProfile._id,
        profileSnapshot: profileData,
        selectedCategories,
        selectedSupportTypes: profileData.supportTypes,
        status: 'completed',
        summaryCounts,
        ipHash,
      });

      if (resultDocs.length > 0) {
        await AssessmentResult.insertMany(
          resultDocs.map((d) => ({ ...d, assessmentId: savedAssessment._id }))
        );
      }
    } else {
      memoryStore.assessments.set(assessmentCode, {
        assessmentId: assessmentCode,
        profileSnapshot: profileData,
        selectedCategories,
        selectedSupportTypes: profileData.supportTypes,
        summaryCounts,
        results: resultDocs,
        createdAt: new Date(),
      });
    }

    res.status(201).json({
      success: true,
      assessmentId: assessmentCode,
      summaryCounts,
      results: resultDocs.map((r) => ({
        schemeCode: r.schemeSnapshot.code,
        schemeName: r.schemeSnapshot.schemeName,
        category: r.schemeSnapshot.category,
        department: r.schemeSnapshot.department,
        shortDescription: r.schemeSnapshot.shortDescription,
        benefitDescription: r.schemeSnapshot.benefitDescription,
        maxBenefitDisplay: r.schemeSnapshot.maxBenefitDisplay,
        isIndirectFundOfFunds: r.schemeSnapshot.isIndirectFundOfFunds,
        fundOfFundsNote: r.schemeSnapshot.fundOfFundsNote,
        sourceUrl: r.schemeSnapshot.sourceUrl,
        lastVerifiedAt: r.schemeSnapshot.lastVerifiedAt,
        applicationWindowStatus: r.schemeSnapshot.applicationWindowStatus,
        status: r.status,
        matchScore: r.matchScore,
        reasonsForMatching: r.reasonsForMatching,
        criteriaSatisfied: r.criteriaSatisfied,
        criteriaNeedingVerification: r.criteriaNeedingVerification,
        missingRequirements: r.missingRequirements,
        failureReasons: r.failureReasons,
        requiredDocuments: r.requiredDocuments,
        nextSteps: r.nextSteps,
        indicativeBenefitNote: r.indicativeBenefitNote,
      })),
    });
  } catch (err) {
    console.error('Error evaluating eligibility:', err);
    res.status(500).json({ success: false, message: 'Unable to complete eligibility evaluation. Please try again.' });
  }
});

// POST /api/eligibility/lead-submit
router.post('/lead-submit', leadLimiter, async (req, res) => {
  try {
    const { assessmentId, fullName, mobileNumber, email, consentGiven, requestConsultation } = req.body || {};

    const cleanName = sanitizeText(fullName, 120);
    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({ success: false, message: 'Please enter your full name.' });
    }

    const normalizedMobile = normalizeIndianMobile(mobileNumber);
    if (!normalizedMobile) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 10-digit Indian mobile number (with or without +91).',
      });
    }

    const cleanEmail = sanitizeText(email, 160).toLowerCase();
    if (cleanEmail && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    if (consentGiven !== true) {
      return res.status(400).json({
        success: false,
        message: 'Please accept the consent checkbox to proceed with report download.',
      });
    }

    const cleanAssessmentId = sanitizeText(assessmentId, 50);
    const consentText =
      'I agree to be contacted by Artho Vista regarding my eligibility assessment and related consultancy services. I have read the Privacy Policy.';

    if (!isDbConnected()) {
      const memAssessment = memoryStore.assessments.get(cleanAssessmentId);
      if (!memAssessment) {
        return res.status(404).json({ success: false, message: 'Assessment record not found.' });
      }
      const memLead = {
        fullName: cleanName,
        mobileNumber: normalizedMobile,
        email: cleanEmail,
        consentGiven: true,
        consentTimestamp: new Date(),
        consentText,
        assessmentId: cleanAssessmentId,
        consultationRequested: Boolean(requestConsultation),
      };
      memoryStore.leads.set(normalizedMobile, memLead);

      const reportId = generateId('AV-RPT');
      const downloadToken = crypto.randomBytes(24).toString('hex');
      const filename = `ArthoVista_Eligibility_Report_${reportId}.pdf`;
      const memReport = {
        reportId,
        assessmentId: cleanAssessmentId,
        leadMobile: normalizedMobile,
        downloadToken,
        filename,
        downloadCount: 0,
        generatedAt: new Date(),
      };
      memoryStore.reports.set(reportId, memReport);

      await syncEligibilityLeadToCrm({
        lead: memLead,
        assessment: memAssessment,
        report: memReport,
        results: memAssessment.results || [],
        eventType: 'lead_submitted',
      });

      return res.status(200).json({
        success: true,
        reportId,
        filename,
        downloadUrl: `/api/eligibility/report/${reportId}/download?token=${downloadToken}`,
        message: 'Your Eligibility Report Is Ready!',
      });
    }

    const assessment = await EligibilityAssessment.findOne({ assessmentId: cleanAssessmentId });
    if (!assessment) {
      return res.status(404).json({ success: false, message: 'Assessment record not found.' });
    }

    const profile = assessment.profileSnapshot || {};

    // Deduplicate lead by normalized mobile number while retaining assessment history
    let lead = await Lead.findOne({ mobileNumber: normalizedMobile });
    if (lead) {
      lead.fullName = cleanName;
      if (cleanEmail) lead.email = cleanEmail;
      lead.consentGiven = true;
      lead.consentTimestamp = new Date();
      lead.consentText = consentText;
      lead.assessmentId = assessment._id;
      if (!lead.assessmentHistory.some((id) => String(id) === String(assessment._id))) {
        lead.assessmentHistory.push(assessment._id);
      }
      lead.businessName = profile.businessName || lead.businessName;
      lead.businessSector = profile.sector || lead.businessSector;
      lead.state = profile.state || lead.state;
      lead.fundingCategories = assessment.selectedCategories || lead.fundingCategories;
      if (requestConsultation) {
        lead.consultationRequested = true;
        lead.consultationRequestedAt = new Date();
      }
      await lead.save();
    } else {
      lead = await Lead.create({
        fullName: cleanName,
        mobileNumber: normalizedMobile,
        email: cleanEmail,
        consentGiven: true,
        consentTimestamp: new Date(),
        consentText,
        assessmentId: assessment._id,
        assessmentHistory: [assessment._id],
        businessName: profile.businessName || '',
        businessSector: profile.sector || '',
        state: profile.state || '',
        fundingCategories: assessment.selectedCategories || [],
        consultationRequested: Boolean(requestConsultation),
        consultationRequestedAt: requestConsultation ? new Date() : null,
      });
    }

    assessment.leadId = lead._id;
    if (requestConsultation) {
      assessment.consultationRequested = true;
    }
    await assessment.save();

    // Check if report already exists for this assessment
    let report = await GeneratedReport.findOne({ assessmentId: assessment._id });
    if (!report) {
      const reportId = generateId('AV-RPT');
      const downloadToken = crypto.randomBytes(24).toString('hex');
      const filename = `ArthoVista_Eligibility_Report_${reportId}.pdf`;

      report = await GeneratedReport.create({
        reportId,
        assessmentId: assessment._id,
        leadId: lead._id,
        downloadToken,
        filename,
        generatedAt: new Date(),
      });
    }

    const assessmentResults = await AssessmentResult.find({ assessmentId: assessment._id })
      .sort({ matchScore: -1 })
      .lean();

    await syncEligibilityLeadToCrm({
      lead,
      assessment,
      report,
      results: assessmentResults,
      eventType: 'lead_submitted',
    });

    res.status(200).json({
      success: true,
      reportId: report.reportId,
      filename: report.filename,
      downloadUrl: `/api/eligibility/report/${report.reportId}/download?token=${report.downloadToken}`,
      message: 'Your Eligibility Report Is Ready!',
    });
  } catch (err) {
    console.error('Error submitting lead:', err);
    res.status(500).json({ success: false, message: 'Failed to submit details. Please try again.' });
  }
});

// POST /api/eligibility/consultation-request
router.post('/consultation-request', leadLimiter, async (req, res) => {
  try {
    const { assessmentId } = req.body || {};
    const cleanAssessmentId = sanitizeText(assessmentId, 50);
    if (!isDbConnected()) {
      const memAssessment = memoryStore.assessments.get(cleanAssessmentId);
      if (!memAssessment) {
        return res.status(404).json({ success: false, message: 'Assessment not found.' });
      }
      memAssessment.consultationRequested = true;
      return res.json({ success: true, message: 'Consultation request recorded. Our funding advisor will connect with you shortly.' });
    }

    const assessment = await EligibilityAssessment.findOne({ assessmentId: cleanAssessmentId });
    if (!assessment) {
      return res.status(404).json({ success: false, message: 'Assessment not found.' });
    }
    assessment.consultationRequested = true;
    await assessment.save();

    if (assessment.leadId) {
      const [updatedLead, report, assessmentResults] = await Promise.all([
        Lead.findByIdAndUpdate(
          assessment.leadId,
          {
            consultationRequested: true,
            consultationRequestedAt: new Date(),
          },
          { new: true }
        ).lean(),
        GeneratedReport.findOne({ assessmentId: assessment._id }).lean(),
        AssessmentResult.find({ assessmentId: assessment._id }).sort({ matchScore: -1 }).lean(),
      ]);

      if (updatedLead) {
        await syncEligibilityLeadToCrm({
          lead: updatedLead,
          assessment,
          report,
          results: assessmentResults,
          eventType: 'consultation_requested',
        });
      }
    }

    res.json({ success: true, message: 'Consultation request recorded. Our funding advisor will connect with you shortly.' });
  } catch (err) {
    console.error('Consultation request error:', err);
    res.status(500).json({ success: false, message: 'Failed to record consultation request.' });
  }
});

// GET /api/eligibility/report/:reportId/download
router.get('/report/:reportId/download', async (req, res) => {
  try {
    const { reportId } = req.params;
    const token = req.query.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authorization token required to download this eligibility report.',
      });
    }

    if (!isDbConnected()) {
      const memReport = memoryStore.reports.get(sanitizeText(reportId, 50));
      if (!memReport) {
        return res.status(404).json({ success: false, message: 'Report not found.' });
      }
      const tokenBuf = Buffer.from(String(token));
      const expectedBuf = Buffer.from(String(memReport.downloadToken));
      if (tokenBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(tokenBuf, expectedBuf)) {
        return res.status(403).json({ success: false, message: 'Invalid or unauthorized download token.' });
      }
      const memAssessment = memoryStore.assessments.get(memReport.assessmentId);
      const memLead = memoryStore.leads.get(memReport.leadMobile);
      if (!memAssessment || !memLead) {
        return res.status(404).json({ success: false, message: 'Associated assessment or lead record missing.' });
      }
      const pdfBuffer = await generateEligibilityReportPDF({
        report: memReport,
        assessment: memAssessment,
        lead: memLead,
        results: memAssessment.results || [],
      });
      memReport.downloadCount += 1;
      memReport.lastDownloadedAt = new Date();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${memReport.filename}"`);
      res.setHeader('Cache-Control', 'private, no-store');
      return res.send(pdfBuffer);
    }

    const report = await GeneratedReport.findOne({ reportId: sanitizeText(reportId, 50) });
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found.' });
    }

    // Constant-time comparison for download token
    const tokenBuf = Buffer.from(String(token));
    const expectedBuf = Buffer.from(String(report.downloadToken));
    if (tokenBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(tokenBuf, expectedBuf)) {
      return res.status(403).json({ success: false, message: 'Invalid or unauthorized download token.' });
    }

    const assessment = await EligibilityAssessment.findById(report.assessmentId).lean();
    const lead = await Lead.findById(report.leadId).lean();
    const results = await AssessmentResult.find({ assessmentId: report.assessmentId })
      .sort({ matchScore: -1 })
      .lean();

    if (!assessment || !lead) {
      return res.status(404).json({ success: false, message: 'Associated assessment or lead record missing.' });
    }

    const pdfBuffer = await generateEligibilityReportPDF({ report, assessment, lead, results });

    report.downloadCount = (report.downloadCount || 0) + 1;
    report.lastDownloadedAt = new Date();
    await report.save();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${report.filename}"`);
    res.setHeader('Cache-Control', 'private, no-store');
    res.send(pdfBuffer);
  } catch (err) {
    console.error('Error generating PDF report:', err);
    res.status(500).json({ success: false, message: 'Failed to generate PDF report.' });
  }
});

module.exports = router;
