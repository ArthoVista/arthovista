const mongoose = require('mongoose');

const NewsletterSchema = new mongoose.Schema({
  kind: {
    type: String,
    enum: ['gazette', 'campaign'],
    default: 'gazette'
  },
  edition: {
    type: String,
    default: 'Campaign',
    trim: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  subject: {
    type: String,
    default: '',
    trim: true
  },
  html: {
    type: String,
    default: ''
  },
  date: {
    type: String,
    default: () => new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  },
  desc: {
    type: String,
    default: '',
    trim: true
  },
  highlights: [{
    type: String,
    trim: true
  }],
  readTime: {
    type: String,
    default: '4 min read'
  },
  tag: {
    type: String,
    default: 'Govt. Subsidies'
  },
  content: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Published', 'Draft', 'Archived'],
    default: 'Published'
  },
  pdfUrl: {
    type: String,
    default: ''
  },
  author: {
    type: String,
    default: 'ArthoVista Editorial Board'
  },
  sentToCount: {
    type: Number,
    default: 0
  },
  campaignStatus: {
    type: String,
    enum: ['draft', 'sending', 'sent', 'failed'],
    default: 'draft'
  },
  resendBroadcastId: {
    type: String,
    default: null
  },
  sentAt: {
    type: Date,
    default: null
  },
  sentError: {
    type: String,
    default: ''
  },
  sendIdempotencyKey: {
    type: String,
    default: null
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

NewsletterSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Newsletter', NewsletterSchema, 'MSME_Newsletters');
