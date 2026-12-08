const mongoose = require('mongoose');

const GeneratedReportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  assessmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EligibilityAssessment',
    required: true,
  },
  leadId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
  },
  downloadToken: {
    type: String,
    required: true,
    unique: true,
  },
  filename: {
    type: String,
    required: true,
  },
  downloadCount: {
    type: Number,
    default: 0,
  },
  lastDownloadedAt: {
    type: Date,
    default: null,
  },
  generatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

GeneratedReportSchema.index({ assessmentId: 1 });
GeneratedReportSchema.index({ leadId: 1 });

module.exports = mongoose.model('GeneratedReport', GeneratedReportSchema);
