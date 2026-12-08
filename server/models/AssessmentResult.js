const mongoose = require('mongoose');

const AssessmentResultSchema = new mongoose.Schema({
  assessmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EligibilityAssessment',
    required: true,
  },
  schemeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scheme',
    required: true,
  },
  ruleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SchemeEligibilityRule',
    default: null,
  },
  ruleVersionUsed: {
    type: Number,
    required: true,
    default: 1,
  },
  schemeSnapshot: {
    code: String,
    schemeName: String,
    slug: String,
    category: String,
    department: String,
    shortDescription: String,
    benefitType: String,
    benefitDescription: String,
    maxBenefitDisplay: String,
    isIndirectFundOfFunds: Boolean,
    fundOfFundsNote: String,
    applicationProcess: String,
    sourceUrl: String,
    lastVerifiedAt: Date,
    applicationWindowStatus: String,
  },
  status: {
    type: String,
    required: true,
    enum: [
      'LIKELY_ELIGIBLE',
      'POTENTIALLY_ELIGIBLE',
      'NOT_CURRENTLY_ELIGIBLE',
      'VERIFICATION_REQUIRED',
    ],
  },
  matchScore: {
    type: Number,
    default: 0,
  },
  reasonsForMatching: { type: [String], default: [] },
  criteriaSatisfied: { type: [String], default: [] },
  criteriaNeedingVerification: { type: [String], default: [] },
  missingRequirements: { type: [String], default: [] },
  failureReasons: { type: [String], default: [] },
  requiredDocuments: { type: [String], default: [] },
  nextSteps: { type: [String], default: [] },
  indicativeBenefitNote: { type: String, default: '' },
}, { timestamps: true });

AssessmentResultSchema.index({ assessmentId: 1, status: 1 });

module.exports = mongoose.model('AssessmentResult', AssessmentResultSchema);
