const mongoose = require('mongoose');

const EligibilityAssessmentSchema = new mongoose.Schema({
  assessmentId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  businessProfileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BusinessProfile',
    required: true,
  },
  profileSnapshot: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  selectedCategories: {
    type: [String],
    default: [],
  },
  selectedSupportTypes: {
    type: [String],
    default: [],
  },
  status: {
    type: String,
    enum: ['in_progress', 'completed'],
    default: 'completed',
  },
  summaryCounts: {
    totalEvaluated: { type: Number, default: 0 },
    likelyEligible: { type: Number, default: 0 },
    potentiallyEligible: { type: Number, default: 0 },
    notCurrentlyEligible: { type: Number, default: 0 },
    verificationRequired: { type: Number, default: 0 },
  },
  leadId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    default: null,
  },
  consultationRequested: {
    type: Boolean,
    default: false,
  },
  ipHash: {
    type: String,
    default: '',
  },
}, { timestamps: true });

EligibilityAssessmentSchema.index({ createdAt: -1 });
EligibilityAssessmentSchema.index({ leadId: 1 });

module.exports = mongoose.model('EligibilityAssessment', EligibilityAssessmentSchema);
