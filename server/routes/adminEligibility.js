const express = require('express');
const router = express.Router();

const { protect, authorize } = require('../middleware/auth');
const Scheme = require('../models/Scheme');
const SchemeEligibilityRule = require('../models/SchemeEligibilityRule');
const SchemeVerificationHistory = require('../models/SchemeVerificationHistory');
const EligibilityAssessment = require('../models/EligibilityAssessment');
const AssessmentResult = require('../models/AssessmentResult');
const Lead = require('../models/Lead');
const GeneratedReport = require('../models/GeneratedReport');
const Consultant = require('../models/Consultant');
const { generateEligibilityReportPDF } = require('../utils/pdfReportGenerator');

// All routes require authenticated Admin or Manager
router.use(protect, authorize('Admin', 'Manager'));

// GET /api/admin/eligibility/analytics
router.get('/analytics', async (req, res) => {
  try {
    const [totalAssessments, totalLeads, consultationRequests] = await Promise.all([
      EligibilityAssessment.countDocuments(),
      Lead.countDocuments(),
      Lead.countDocuments({ consultationRequested: true }),
    ]);

    const assessmentsWithLeads = await EligibilityAssessment.countDocuments({ leadId: { $ne: null } });
    const completionRate = totalAssessments > 0
      ? Math.round((assessmentsWithLeads / totalAssessments) * 100)
      : 0;

    const categoryAgg = await EligibilityAssessment.aggregate([
      { $unwind: '$selectedSupportTypes' },
      { $group: { _id: '$selectedSupportTypes', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
    ]);

    const schemeMatchAgg = await AssessmentResult.aggregate([
      { $match: { status: { $in: ['LIKELY_ELIGIBLE', 'POTENTIALLY_ELIGIBLE'] } } },
      { $group: { _id: '$schemeSnapshot.schemeName', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
    ]);

    const leadsByStateAgg = await Lead.aggregate([
      { $match: { state: { $ne: '' } } },
      { $group: { _id: '$state', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    res.json({
      success: true,
      analytics: {
        totalAssessments,
        totalLeads,
        assessmentsWithLeads,
        completionRate,
        consultationRequests,
        popularCategories: categoryAgg.map((c) => ({ category: c._id, count: c.count })),
        mostMatchedSchemes: schemeMatchAgg.map((s) => ({ schemeName: s._id, count: s.count })),
        leadsByState: leadsByStateAgg.map((s) => ({ state: s._id, count: s.count })),
      },
    });
  } catch (err) {
    console.error('Admin analytics error:', err);
    res.status(500).json({ success: false, message: 'Failed to load analytics.' });
  }
});

// GET /api/admin/eligibility/schemes
router.get('/schemes', async (req, res) => {
  try {
    const schemes = await Scheme.find().sort({ updatedAt: -1 }).lean();
    const schemeIds = schemes.map((s) => s._id);

    const [rules, history] = await Promise.all([
      SchemeEligibilityRule.find({ schemeId: { $in: schemeIds }, isActive: true }).lean(),
      SchemeVerificationHistory.find({ schemeId: { $in: schemeIds } }).sort({ verifiedAt: -1 }).lean(),
    ]);

    const ruleMap = new Map(rules.map((r) => [String(r.schemeId), r]));
    const historyMap = new Map();
    for (const h of history) {
      const k = String(h.schemeId);
      if (!historyMap.has(k)) historyMap.set(k, []);
      historyMap.get(k).push(h);
    }

    const enriched = schemes.map((s) => ({
      ...s,
      activeRule: ruleMap.get(String(s._id)) || null,
      verificationHistory: (historyMap.get(String(s._id)) || []).slice(0, 5),
    }));

    res.json({ success: true, schemes: enriched });
  } catch (err) {
    console.error('Admin get schemes error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch schemes.' });
  }
});

// POST /api/admin/eligibility/schemes
router.post('/schemes', async (req, res) => {
  try {
    const { scheme: schemeData, rule: ruleData, verificationNotes } = req.body || {};
    if (!schemeData?.schemeName || !schemeData?.code || !schemeData?.category || !schemeData?.department) {
      return res.status(400).json({ success: false, message: 'Scheme name, code, category, and department are required.' });
    }

    const slug = (schemeData.slug || schemeData.schemeName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const createdScheme = await Scheme.create({
      ...schemeData,
      slug,
      ruleVersion: 1,
      lastVerifiedAt: schemeData.lastVerifiedAt || new Date(),
      createdBy: req.user._id,
      updatedBy: req.user._id,
    });

    const createdRule = await SchemeEligibilityRule.create({
      schemeId: createdScheme._id,
      version: 1,
      isActive: true,
      ...(ruleData || {}),
    });

    await SchemeVerificationHistory.create({
      schemeId: createdScheme._id,
      ruleVersion: 1,
      verifiedBy: req.user._id,
      verifiedByName: req.user.fullName,
      verifiedAt: new Date(),
      sourceUrl: createdScheme.sourceUrl,
      notes: verificationNotes || 'Created via Admin Scheme Manager.',
      changesSummary: 'Initial creation v1',
    });

    res.status(201).json({ success: true, scheme: createdScheme, rule: createdRule });
  } catch (err) {
    console.error('Admin create scheme error:', err);
    res.status(400).json({ success: false, message: err.message || 'Failed to create scheme.' });
  }
});

// PUT /api/admin/eligibility/schemes/:id
router.put('/schemes/:id', async (req, res) => {
  try {
    const { scheme: schemeData, rule: ruleData, verificationNotes } = req.body || {};
    const existing = await Scheme.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }

    const nextVersion = (existing.ruleVersion || 1) + 1;

    Object.assign(existing, {
      ...schemeData,
      ruleVersion: nextVersion,
      lastVerifiedAt: schemeData?.lastVerifiedAt || new Date(),
      updatedBy: req.user._id,
    });
    await existing.save();

    if (ruleData) {
      // Deactivate previous versions (keep them for historical assessment integrity)
      await SchemeEligibilityRule.updateMany(
        { schemeId: existing._id, isActive: true },
        { $set: { isActive: false } }
      );

      await SchemeEligibilityRule.create({
        schemeId: existing._id,
        version: nextVersion,
        isActive: true,
        ...ruleData,
      });
    }

    await SchemeVerificationHistory.create({
      schemeId: existing._id,
      ruleVersion: nextVersion,
      verifiedBy: req.user._id,
      verifiedByName: req.user.fullName,
      verifiedAt: new Date(),
      sourceUrl: existing.sourceUrl,
      notes: verificationNotes || 'Updated via Admin Scheme Manager.',
      changesSummary: `Updated to rule v${nextVersion}`,
    });

    res.json({ success: true, scheme: existing });
  } catch (err) {
    console.error('Admin update scheme error:', err);
    res.status(400).json({ success: false, message: err.message || 'Failed to update scheme.' });
  }
});

// DELETE /api/admin/eligibility/schemes/:id (archives scheme)
router.delete('/schemes/:id', async (req, res) => {
  try {
    const existing = await Scheme.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }
    existing.status = 'archived';
    existing.updatedBy = req.user._id;
    await existing.save();
    res.json({ success: true, message: 'Scheme archived successfully.' });
  } catch (err) {
    console.error('Admin archive scheme error:', err);
    res.status(500).json({ success: false, message: 'Failed to archive scheme.' });
  }
});

// GET /api/admin/eligibility/leads
router.get('/leads', async (req, res) => {
  try {
    const { search, sector, category, state, status } = req.query;
    const filter = {};

    if (search) {
      const regex = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { fullName: regex },
        { mobileNumber: regex },
        { businessName: regex },
      ];
    }
    if (sector && sector !== 'all') filter.businessSector = sector;
    if (category && category !== 'all') filter.fundingCategories = category;
    if (state && state !== 'all') filter.state = state;
    if (status && status !== 'all') filter.status = status;

    const leads = await Lead.find(filter)
      .populate('assignedConsultant', 'name email designation')
      .populate('assessmentId', 'assessmentId summaryCounts createdAt')
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    const assessmentIds = leads.map((l) => l.assessmentId?._id).filter(Boolean);
    const reports = await GeneratedReport.find({ assessmentId: { $in: assessmentIds } }).lean();
    const reportMap = new Map(reports.map((r) => [String(r.assessmentId), r]));

    const enriched = leads.map((l) => {
      const rep = l.assessmentId ? reportMap.get(String(l.assessmentId._id)) : null;
      return {
        ...l,
        report: rep
          ? {
              reportId: rep.reportId,
              filename: rep.filename,
              downloadCount: rep.downloadCount,
              generatedAt: rep.generatedAt,
            }
          : null,
      };
    });

    res.json({ success: true, leads: enriched });
  } catch (err) {
    console.error('Admin get leads error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch leads.' });
  }
});

// GET /api/admin/eligibility/leads/:id
router.get('/leads/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('assignedConsultant', 'name email designation')
      .populate('assessmentId')
      .lean();

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    const [results, report] = await Promise.all([
      lead.assessmentId
        ? AssessmentResult.find({ assessmentId: lead.assessmentId._id }).sort({ matchScore: -1 }).lean()
        : [],
      lead.assessmentId
        ? GeneratedReport.findOne({ assessmentId: lead.assessmentId._id }).lean()
        : null,
    ]);

    res.json({ success: true, lead, results, report });
  } catch (err) {
    console.error('Admin lead detail error:', err);
    res.status(500).json({ success: false, message: 'Failed to load lead details.' });
  }
});

// PATCH /api/admin/eligibility/leads/:id
router.patch('/leads/:id', async (req, res) => {
  try {
    const { status, assignedConsultant, notes } = req.body || {};
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    if (status) lead.status = status;
    if (assignedConsultant !== undefined) lead.assignedConsultant = assignedConsultant || null;
    if (notes !== undefined) lead.notes = String(notes);

    await lead.save();
    const updated = await Lead.findById(lead._id)
      .populate('assignedConsultant', 'name email designation')
      .lean();

    res.json({ success: true, lead: updated });
  } catch (err) {
    console.error('Admin update lead error:', err);
    res.status(400).json({ success: false, message: err.message || 'Failed to update lead.' });
  }
});

// DELETE /api/admin/eligibility/leads/:id
// Removes the lead and all connected data: EligibilityAssessment, AssessmentResult,
// BusinessProfile, and GeneratedReport for that lead.
router.delete('/leads/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).lean();
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    // Collect all assessment IDs linked to this lead (current + history)
    const allAssessmentIds = [
      ...(lead.assessmentId ? [lead.assessmentId] : []),
      ...(lead.assessmentHistory || []),
    ].filter(Boolean);

    let profileIds = [];
    if (allAssessmentIds.length > 0) {
      // Grab businessProfileIds before deleting assessments
      const assessments = await EligibilityAssessment.find(
        { _id: { $in: allAssessmentIds } },
        'businessProfileId',
      ).lean();
      profileIds = assessments.map((a) => a.businessProfileId).filter(Boolean);
    }

    const BusinessProfile = require('../models/BusinessProfile');

    await Promise.all([
      Lead.findByIdAndDelete(req.params.id),
      allAssessmentIds.length > 0
        ? EligibilityAssessment.deleteMany({ _id: { $in: allAssessmentIds } })
        : Promise.resolve(),
      allAssessmentIds.length > 0
        ? AssessmentResult.deleteMany({ assessmentId: { $in: allAssessmentIds } })
        : Promise.resolve(),
      allAssessmentIds.length > 0
        ? GeneratedReport.deleteMany({ assessmentId: { $in: allAssessmentIds } })
        : Promise.resolve(),
      profileIds.length > 0
        ? BusinessProfile.deleteMany({ _id: { $in: profileIds } })
        : Promise.resolve(),
    ]);

    res.json({ success: true, message: 'Lead and all connected assessment data deleted.' });
  } catch (err) {
    console.error('Admin delete lead error:', err);
    res.status(500).json({ success: false, message: 'Failed to delete lead.' });
  }
});

// GET /api/admin/eligibility/reports/:reportId/download
router.get('/reports/:reportId/download', async (req, res) => {
  try {
    const report = await GeneratedReport.findOne({ reportId: req.params.reportId });
    if (!report) return res.status(404).json({ success: false, message: 'Report not found.' });

    const assessment = await EligibilityAssessment.findById(report.assessmentId).lean();
    const lead = await Lead.findById(report.leadId).lean();
    const results = await AssessmentResult.find({ assessmentId: report.assessmentId }).sort({ matchScore: -1 }).lean();

    const pdfBuffer = await generateEligibilityReportPDF({ report, assessment, lead, results });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${report.filename}"`);
    res.send(pdfBuffer);
  } catch (err) {
    console.error('Admin download report error:', err);
    res.status(500).json({ success: false, message: 'Failed to generate PDF report.' });
  }
});

// GET /api/admin/eligibility/consultants
router.get('/consultants', async (req, res) => {
  try {
    const consultants = await Consultant.find({ active: true }).sort({ name: 1 }).lean();
    res.json({ success: true, consultants });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to load consultants.' });
  }
});

module.exports = router;
