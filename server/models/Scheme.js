const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true,
  },
  schemeName: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      'business_loans',
      'government_grants',
      'equity_funding',
      'subsidies_tax',
      'other_support',
    ],
  },
  department: {
    type: String,
    required: true,
    trim: true,
  },
  shortDescription: {
    type: String,
    required: true,
    trim: true,
  },
  benefitType: {
    type: String,
    required: true,
    enum: [
      'collateral_free_loan',
      'term_loan',
      'credit_guarantee',
      'grant_in_aid',
      'equity_investment',
      'fund_of_funds',
      'capital_subsidy',
      'interest_subsidy',
      'margin_money_subsidy',
      'tax_benefit',
      'certification_support',
      'infrastructure_support',
      'export_incentive',
    ],
  },
  benefitDescription: {
    type: String,
    required: true,
    trim: true,
  },
  maxBenefitDisplay: {
    type: String,
    default: 'As per applicable scheme guidelines',
    trim: true,
  },
  benefitFormula: {
    type: mongoose.Schema.Types.Mixed,
    default: null,
  },
  isIndirectFundOfFunds: {
    type: Boolean,
    default: false,
  },
  fundOfFundsNote: {
    type: String,
    default: '',
  },
  applicationProcess: {
    type: String,
    default: 'Applications are submitted through the official scheme portal or designated nodal agencies/lenders subject to current guidelines.',
  },
  requiredDocuments: {
    type: [String],
    default: [],
  },
  sourceUrl: {
    type: String,
    default: '',
    trim: true,
  },
  effectiveFrom: {
    type: Date,
    default: null,
  },
  effectiveTo: {
    type: Date,
    default: null,
  },
  lastVerifiedAt: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'archived', 'verification_required'],
    default: 'active',
  },
  applicationWindowStatus: {
    type: String,
    enum: ['open', 'call_based', 'periodic', 'verification_required', 'closed'],
    default: 'open',
  },
  ruleVersion: {
    type: Number,
    default: 1,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
}, { timestamps: true });

SchemeSchema.index({ category: 1, status: 1 });

module.exports = mongoose.model('Scheme', SchemeSchema);
