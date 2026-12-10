const mongoose = require('mongoose');

const CareerApplicationSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 150,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      maxlength: 200,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    position: {
      type: String,
      required: [true, 'Position is required'],
      trim: true,
      maxlength: 150,
    },
    experienceLevel: {
      type: String,
      required: [true, 'Experience level is required'],
      trim: true,
      maxlength: 80,
    },
    currentLocation: {
      type: String,
      required: [true, 'Current location is required'],
      trim: true,
      maxlength: 150,
    },
    coverLetter: {
      type: String,
      default: '',
      trim: true,
      maxlength: 5000,
    },
    resumeDriveFileId: {
      type: String,
      default: '',
      trim: true,
    },
    resumeUrl: {
      type: String,
      default: '',
      trim: true,
    },
    resumeFileName: {
      type: String,
      default: '',
      trim: true,
    },
    resumeMimeType: {
      type: String,
      default: '',
      trim: true,
    },
    resumeSize: {
      type: Number,
      default: 0,
    },
    resumeStored: {
      type: Boolean,
      default: false,
    },
    resumeStorageStatus: {
      type: String,
      enum: ['stored_in_drive', 'disabled', 'not_configured'],
      default: 'disabled',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CareerApplication', CareerApplicationSchema, 'Career_Applications');
