const express = require('express');
const Newsletter = require('../models/Newsletter');
const Subscriber = require('../models/Subscriber');
const { protect, authorize } = require('../middleware/auth');
const {
  getResendConfig,
  unsubscribeContactInResend,
  sendTestEmail,
  sendBroadcastCampaign,
} = require('../services/resendService');

const router = express.Router();

// Protect all admin newsletter endpoints with existing JWT + role auth
router.use(protect, authorize('Admin', 'Manager'));

const UNSUBSCRIBE_PLACEHOLDER = '{{{RESEND_UNSUBSCRIBE_URL}}}';

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeStatusFilter(status) {
  if (status === 'pending') return { status: 'pending' };
  if (status === 'confirmed') return { status: { $in: ['confirmed', 'Active'] } };
  if (status === 'unsubscribed') return { status: { $in: ['unsubscribed', 'Unsubscribed'] } };
  return {};
}

// GET /api/admin/newsletter/subscribers
router.get('/subscribers', async (req, res) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : 'all';

    const query = { ...normalizeStatusFilter(status) };
    if (search) {
      const rx = new RegExp(escapeRegex(search), 'i');
      query.$or = [{ name: rx }, { email: rx }];
    }

    const [subscribers, pendingCount, confirmedCount, unsubscribedCount] = await Promise.all([
      Subscriber.find(query)
        .select('name email status source consentAt confirmedAt unsubscribedAt createdAt')
        .sort({ createdAt: -1 })
        .limit(500)
        .lean(),
      Subscriber.countDocuments({ status: 'pending' }),
      Subscriber.countDocuments({ status: { $in: ['confirmed', 'Active'] } }),
      Subscriber.countDocuments({ status: { $in: ['unsubscribed', 'Unsubscribed'] } }),
    ]);

    return res.json({
      ok: true,
      subscribers,
      counts: {
        pending: pendingCount,
        confirmed: confirmedCount,
        unsubscribed: unsubscribedCount,
        total: pendingCount + confirmedCount + unsubscribedCount,
      },
    });
  } catch (err) {
    console.error('Admin subscribers fetch error:', err?.message || 'Unknown error');
    return res.status(500).json({ ok: false, error: 'Failed to load subscribers.' });
  }
});

// POST /api/admin/newsletter/subscribers/:id/unsubscribe
router.post('/subscribers/:id/unsubscribe', async (req, res) => {
  try {
    const subscriber = await Subscriber.findById(req.params.id);
    if (!subscriber) {
      return res.status(404).json({ ok: false, error: 'Subscriber not found.' });
    }

    const { apiKey } = getResendConfig();
    if (!apiKey) {
      return res.status(503).json({ ok: false, error: 'Resend API key is not configured.' });
    }

    await unsubscribeContactInResend(subscriber.email);

    subscriber.status = 'unsubscribed';
    subscriber.unsubscribedAt = new Date();
    subscriber.confirmationTokenHash = null;
    subscriber.confirmationTokenExpiresAt = null;
    await subscriber.save();

    return res.json({ ok: true, subscriber });
  } catch (err) {
    console.error('Admin unsubscribe error:', err?.message || 'Unknown error');
    return res.status(502).json({ ok: false, error: 'Failed to unsubscribe contact in Resend and database.' });
  }
});

// DELETE /api/admin/newsletter/subscribers/:id
router.delete('/subscribers/:id', async (req, res) => {
  try {
    const subscriber = await Subscriber.findById(req.params.id);
    if (!subscriber) {
      return res.status(404).json({ ok: false, error: 'Subscriber not found.' });
    }

    const { apiKey } = getResendConfig();
    if (!apiKey) {
      return res.status(503).json({ ok: false, error: 'Resend API key is not configured.' });
    }

    await unsubscribeContactInResend(subscriber.email);
    await Subscriber.deleteOne({ _id: subscriber._id });

    return res.json({ ok: true });
  } catch (err) {
    console.error('Admin delete subscriber error:', err?.message || 'Unknown error');
    return res.status(502).json({ ok: false, error: 'Failed to remove subscriber.' });
  }
});

// GET /api/admin/newsletter/drafts
router.get('/drafts', async (req, res) => {
  try {
    const [drafts, confirmedRecipientCount] = await Promise.all([
      Newsletter.find({ kind: 'campaign' }).sort({ updatedAt: -1 }).lean(),
      Subscriber.countDocuments({ status: 'confirmed' }),
    ]);
    return res.json({ ok: true, drafts, confirmedRecipientCount });
  } catch (err) {
    console.error('Admin drafts fetch error:', err?.message || 'Unknown error');
    return res.status(500).json({ ok: false, error: 'Failed to load newsletter drafts.' });
  }
});

// POST /api/admin/newsletter/drafts
router.post('/drafts', async (req, res) => {
  try {
    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const html = typeof req.body?.html === 'string' ? req.body.html : '';

    if (!title || !subject) {
      return res.status(400).json({ ok: false, error: 'Title and email subject are required.' });
    }

    const draft = await Newsletter.create({
      kind: 'campaign',
      edition: 'Campaign',
      title,
      subject,
      desc: subject,
      html,
      status: 'Draft',
      campaignStatus: 'draft',
      createdBy: req.user._id,
    });

    return res.status(201).json({ ok: true, draft });
  } catch (err) {
    console.error('Admin create draft error:', err?.message || 'Unknown error');
    return res.status(400).json({ ok: false, error: err?.message || 'Failed to create draft.' });
  }
});

// PUT /api/admin/newsletter/drafts/:id
router.put('/drafts/:id', async (req, res) => {
  try {
    const draft = await Newsletter.findOne({ _id: req.params.id, kind: 'campaign' });
    if (!draft) {
      return res.status(404).json({ ok: false, error: 'Draft not found.' });
    }
    if (draft.campaignStatus === 'sending' || draft.campaignStatus === 'sent') {
      return res.status(409).json({
        ok: false,
        error: 'Cannot edit a newsletter that is currently sending or already sent.',
      });
    }

    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : draft.title;
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : draft.subject;
    const html = typeof req.body?.html === 'string' ? req.body.html : draft.html;

    if (!title || !subject) {
      return res.status(400).json({ ok: false, error: 'Title and email subject are required.' });
    }

    draft.title = title;
    draft.subject = subject;
    draft.desc = subject;
    draft.html = html;
    if (draft.campaignStatus === 'failed') {
      draft.campaignStatus = 'draft';
      draft.sentError = '';
    }
    await draft.save();

    return res.json({ ok: true, draft });
  } catch (err) {
    console.error('Admin update draft error:', err?.message || 'Unknown error');
    return res.status(400).json({ ok: false, error: err?.message || 'Failed to update draft.' });
  }
});

// POST /api/admin/newsletter/drafts/:id/test
router.post('/drafts/:id/test', async (req, res) => {
  try {
    const draft = await Newsletter.findOne({ _id: req.params.id, kind: 'campaign' });
    if (!draft) {
      return res.status(404).json({ ok: false, error: 'Draft not found.' });
    }
    if (!draft.subject || !draft.html) {
      return res.status(400).json({ ok: false, error: 'Draft must have a subject and HTML body.' });
    }

    const adminEmail = req.user?.email;
    if (!adminEmail) {
      return res.status(400).json({ ok: false, error: 'Logged-in admin email is missing.' });
    }

    await sendTestEmail({
      to: adminEmail,
      subject: draft.subject,
      html: draft.html,
      idempotencyKey: `test-${draft._id}-${Date.now()}`,
    });

    return res.json({ ok: true, sentTo: adminEmail });
  } catch (err) {
    console.error('Admin test email error:', err?.message || 'Unknown error');
    const status = err?.statusCode === 503 ? 503 : 502;
    return res.status(status).json({
      ok: false,
      error: status === 503 ? err.message : 'Failed to send test email.',
    });
  }
});

// POST /api/admin/newsletter/drafts/:id/send
router.post('/drafts/:id/send', async (req, res) => {
  try {
    const existing = await Newsletter.findOne({ _id: req.params.id, kind: 'campaign' });
    if (!existing) {
      return res.status(404).json({ ok: false, error: 'Draft not found.' });
    }

    if (existing.campaignStatus === 'sending' || existing.campaignStatus === 'sent') {
      return res.status(409).json({
        ok: false,
        error: 'This newsletter is already sending or has already been sent.',
      });
    }

    if (!existing.subject || !existing.html) {
      return res.status(400).json({ ok: false, error: 'Subject and HTML body are required before sending.' });
    }

    if (!existing.html.includes(UNSUBSCRIBE_PLACEHOLDER)) {
      return res.status(400).json({
        ok: false,
        error: `Draft HTML must include the ${UNSUBSCRIBE_PLACEHOLDER} placeholder before sending.`,
      });
    }

    const cfg = getResendConfig();
    if (!cfg.apiKey || !cfg.fromEmail || !cfg.segmentId) {
      return res.status(503).json({
        ok: false,
        error: 'RESEND_API_KEY, RESEND_FROM_EMAIL, and RESEND_SEGMENT_ID must be configured.',
      });
    }

    // Never send to pending or unsubscribed contacts
    const confirmedCount = await Subscriber.countDocuments({ status: 'confirmed' });
    if (confirmedCount === 0) {
      return res.status(400).json({
        ok: false,
        error: 'There are no confirmed subscribers to send this campaign to.',
      });
    }

    const idempotencyKey = existing.sendIdempotencyKey || `broadcast-${existing._id}`;

    // Atomic state transition: set 'sending' BEFORE calling Resend so duplicate requests are blocked
    const lockedDraft = await Newsletter.findOneAndUpdate(
      {
        _id: existing._id,
        kind: 'campaign',
        campaignStatus: { $in: ['draft', 'failed'] },
      },
      {
        $set: {
          campaignStatus: 'sending',
          sendIdempotencyKey: idempotencyKey,
          sentError: '',
        },
      },
      { new: true }
    );

    if (!lockedDraft) {
      return res.status(409).json({
        ok: false,
        error: 'This newsletter is already sending or has already been sent.',
      });
    }

    try {
      const broadcast = await sendBroadcastCampaign({
        segmentId: cfg.segmentId,
        name: lockedDraft.title || lockedDraft.subject,
        subject: lockedDraft.subject,
        html: lockedDraft.html,
        idempotencyKey,
      });

      lockedDraft.campaignStatus = 'sent';
      lockedDraft.status = 'Published';
      lockedDraft.resendBroadcastId = broadcast?.id || null;
      lockedDraft.sentAt = new Date();
      lockedDraft.sentToCount = confirmedCount;
      await lockedDraft.save();

      return res.json({ ok: true, draft: lockedDraft, recipientCount: confirmedCount });
    } catch (sendErr) {
      lockedDraft.campaignStatus = 'failed';
      lockedDraft.sentError = sendErr?.message || 'Broadcast failed';
      await lockedDraft.save();
      console.error('Admin broadcast send error:', sendErr?.message || 'Unknown error');
      return res.status(502).json({
        ok: false,
        error: 'Failed to send broadcast via Resend. You may retry safely.',
      });
    }
  } catch (err) {
    console.error('Admin send route error:', err?.message || 'Unknown error');
    return res.status(500).json({ ok: false, error: 'Failed to process send request.' });
  }
});

module.exports = router;
