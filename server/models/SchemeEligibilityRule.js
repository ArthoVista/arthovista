const mongoose = require('mongoose');

const ConditionSchema = new mongoose.Schema({
  field: { type: String, required: true },
  op: {
    type: String,
    required: true,
    enum: ['eq', 'neq', 'in', 'not_in', 'gte', 'lte', 'gt', 'lt', 'exists', 'contains_any'],
  },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
  label: { type: String, required: true },
  verifiableIfMissing: { type: Boolean, default: true },
}, { _id: false });

const LogicGroupSchema = new mongoose.Schema({
  operator: {
    type: String,
    enum: ['AND', 'OR'],
    default: 'AND',
  },
  label: { type: String, default: '' },
  conditions: {
    type: [ConditionSchema],
    default: [],
  },
}, { _id: false });

const ExclusionSchema = new mongoose.Schema({
  field: { type: String, required: true },
  op: {
    type: String,
    required: true,
    enum: ['eq', 'neq', 'in', 'not_in', 'gte', 'lte', 'gt', 'lt'],
  },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
  reason: { type: String, required: true },
}, { _id: false });

const SchemeEligibilityRuleSchema = new mongoose.Schema({
  schemeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scheme',
    required: true,
  },
  version: {
    type: Number,
    required: true,
    default: 1,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  sectors: {
    type: [String],
    default: ['all'],
  },
  businessTypes: {
    type: [String],
    default: ['all'],
  },
  states: {
    type: [String],
    default: ['all'],
  },
  ruralUrban: {
    type: [String],
    default: ['rural', 'urban'],
  },
  businessStages: {
    type: [String],
    default: ['all'],
  },
  supportTypes: {
    type: [String],
    default: [],
  },
  requirements: {
    udyamRegistration: {
      type: String,
      enum: ['required', 'preferred', 'not_required'],
      default: 'not_required',
    },
    dpiitRecognition: {
      type: String,
      enum: ['required', 'preferred', 'not_required'],
      default: 'not_required',
    },
    gstRegistration: {
      type: String,
      enum: ['required', 'preferred', 'not_required'],
      default: 'not_required',
    },
    minimumProjectCost: { type: Number, default: null },
    maximumProjectCost: { type: Number, default: null },
    minimumFundingRequired: { type: Number, default: null },
    maximumFundingRequired: { type: Number, default: null },
    minimumPlantMachinery: { type: Number, default: null },
    maximumPlantMachinery: { type: Number, default: null },
    allowedTurnovers: { type: [String], default: [] },
    minimumVintageYears: { type: Number, default: null },
    maximumVintageYears: { type: Number, default: null },
    newUnitOnly: { type: Boolean, default: false },
    existingUnitOnly: { type: Boolean, default: false },
    specialCategories: { type: [String], default: [] },
  },
  logicGroups: {
    type: [LogicGroupSchema],
    default: [],
  },
  exclusions: {
    type: [ExclusionSchema],
    default: [],
  },
  verificationChecklist: {
    type: [String],
    default: [],
  },
  notes: {
    type: String,
    default: '',
  },
}, { timestamps: true });

SchemeEligibilityRuleSchema.index({ schemeId: 1, version: -1 });

module.exports = mongoose.model('SchemeEligibilityRule', SchemeEligibilityRuleSchema);
