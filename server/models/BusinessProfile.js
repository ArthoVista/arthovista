const mongoose = require('mongoose');

const BusinessProfileSchema = new mongoose.Schema({
  businessName: { type: String, required: true, trim: true },
  applicantType: { type: String, required: true, trim: true },
  sector: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true },
  district: { type: String, default: '', trim: true },
  ruralUrban: { type: String, enum: ['rural', 'urban', 'semi_urban'], required: true },
  businessStage: { type: String, required: true, trim: true },
  establishmentYear: { type: Number, default: null },
  udyamRegistration: { type: String, enum: ['yes', 'no', 'applied'], required: true },
  dpiitRecognition: { type: String, enum: ['yes', 'no', 'applied', 'not_applicable'], required: true },
  gstRegistration: { type: String, enum: ['yes', 'no', 'not_applicable'], required: true },
  annualTurnover: { type: String, required: true, trim: true },

  // Financial details (optional/skippable where not applicable)
  totalProjectCost: { type: Number, default: null },
  existingInvestment: { type: Number, default: null },
  plantMachineryInvestment: { type: Number, default: null },
  fundingRequired: { type: Number, default: null },
  ownContribution: { type: Number, default: null },
  hasExistingLoan: { type: String, enum: ['yes', 'no', 'not_applicable'], default: 'no' },
  outstandingLoanAmount: { type: Number, default: null },
  fundingPurpose: { type: String, enum: ['new_project', 'expansion', 'working_capital', 'both', 'not_applicable'], default: 'new_project' },

  // Funding requirements
  supportTypes: { type: [String], default: [] },
  preselectedCategory: { type: String, default: '' },

  // Conditional sector / applicant details (no Aadhaar, PAN, or bank account numbers)
  sectorDetails: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  specialCategory: {
    type: String,
    default: 'general',
    trim: true,
  },
  isWomenOwned: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('BusinessProfile', BusinessProfileSchema);
