const mongoose = require('mongoose');

const AdminUserSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  role: {
    type: String,
    enum: ['Admin', 'Manager'],
    default: 'Admin',
  },
  permissions: {
    manageSchemes: { type: Boolean, default: true },
    manageLeads: { type: Boolean, default: true },
    viewAnalytics: { type: Boolean, default: true },
  },
  active: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('AdminUser', AdminUserSchema);
