const mongoose = require('mongoose');

const ConsultantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    default: '',
    trim: true,
  },
  designation: {
    type: String,
    default: 'MSME Funding Consultant',
    trim: true,
  },
  specializations: {
    type: [String],
    default: [],
  },
  states: {
    type: [String],
    default: ['All India'],
  },
  active: {
    type: Boolean,
    default: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
}, { timestamps: true });

module.exports = mongoose.model('Consultant', ConsultantSchema);
