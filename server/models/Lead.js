const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
  },
  mobileNumber: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    default: '',
    trim: true,
    lowercase: true,
  },
  consentGiven: {
    type: Boolean,
    required: true,
  },
  consentTimestamp: {
    type: Date,
    required: true,
  },
  consentText: {
    type: String,
    required: true,
  },
  assessmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EligibilityAssessment',
    required: true,
  },
  assessmentHistory: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EligibilityAssessment',
  }],
  businessName: { type: String, default: '', trim: true },
  businessSector: { type: String, default: '', trim: true },
  state: { type: String, default: '', trim: true },
  fundingCategories: { type: [String], default: [] },
  status: {
    type: String,
    enum: [
      'New',
      'Contacted',
      'Documents Requested',
      'Under Verification',
      'Qualified',
      'Converted',
      'Closed',
    ],
    default: 'New',
  },
  assignedConsultant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Consultant',
    default: null,
  },
  consultationRequested: {
    type: Boolean,
    default: false,
  },
  consultationRequestedAt: {
    type: Date,
    default: null,
  },
  notes: {
    type: String,
    default: '',
  },
  source: {
    type: String,
    default: 'eligibility_checker',
  },
}, { timestamps: true });

LeadSchema.index({ mobileNumber: 1 });
LeadSchema.index({ status: 1, createdAt: -1 });
LeadSchema.index({ businessSector: 1, state: 1 });

module.exports = mongoose.model('Lead', LeadSchema);
