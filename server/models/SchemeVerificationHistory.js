const mongoose = require('mongoose');

const SchemeVerificationHistorySchema = new mongoose.Schema({
  schemeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scheme',
    required: true,
  },
  ruleVersion: {
    type: Number,
    required: true,
    default: 1,
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  verifiedByName: {
    type: String,
    default: 'System Seed',
    trim: true,
  },
  verifiedAt: {
    type: Date,
    default: Date.now,
  },
  sourceUrl: {
    type: String,
    default: '',
    trim: true,
  },
  notes: {
    type: String,
    default: '',
  },
  changesSummary: {
    type: String,
    default: '',
  },
}, { timestamps: true });

SchemeVerificationHistorySchema.index({ schemeId: 1, verifiedAt: -1 });

module.exports = mongoose.model('SchemeVerificationHistory', SchemeVerificationHistorySchema);
