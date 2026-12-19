const crypto = require('crypto');
const express = require('express');
const rateLimit = require('express-rate-limit');
const Subscriber = require('../models/Subscriber');
const {
  getResendConfig,
  escapeHtml,
  sendConfirmationEmail,
  upsertConfirmedContact,
  verifyWebhookSignature,
} = require('../services/resendService');

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

const subscribeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many attempts. Please try again later.' },
});

function hashToken(rawToken) {
  return crypto.createHash('sha256').update(String(rawToken)).digest('hex');
}

function buildBaseUrl(req) {
  const { appBaseUrl } = getResendConfig();
  if (appBaseUrl) return appBaseUrl;
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.get('host');
  return host ? `${proto}://${host}` : '';
}

function renderConfirmationPage({ title, heading, message, success, homeUrl }) {
  const badgeColor = success ? '#087F32' : '#F65408';
  const badgeText = success ? 'Confirmed' : 'Action Needed';
  const safeHome = escapeHtml(homeUrl || '/');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} | ArthoVista</title>
</head>
<body style="margin:0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#F5F3EB; color:#101E36; display:flex; align-items:center; justify-content:center; min-height:100vh; padding:24px;">
  <main style="max-width:480px; width:100%; background:#ffffff; border:1px solid #E8EDF4; border-radius:16px; padding:32px; box-shadow:0 10px 30px rgba(16,30,54,0.08); text-align:center;">
    <span style="display:inline-block; padding:6px 14px; border-radius:999px; background:${badgeColor}18; color:${badgeColor}; font-size:12px; font-weight:700; letter-spacing:0.05em; text-transform:uppercase; margin-bottom:16px;">
      ${badgeText}
    </span>
    <h1 style="margin:0 0 12px; font-size:24px; line-height:1.25; color:#101E36;">${escapeHtml(heading)}</h1>
    <p style="margin:0 0 24px; font-size:15px; line-height:1.6; color:#52647A;">${escapeHtml(message)}</p>
    <a href="${safeHome}" style="display:inline-block; padding:12px 24px; background:#087F32; color:#ffffff; text-decoration:none; border-radius:10px; font-weight:600; font-size:14px;">
      Return to ArthoVista
    </a>
  </main>
</body>
</html>`;
}

// POST /api/newsletter/subscribe
router.post('/subscribe', subscribeLimiter, async (req, res) => {
  const rawName = typeof req.body?.name === 'string' ? req.body.name : '';
  const rawEmail = typeof req.body?.email === 'string' ? req.body.email : '';
  const name = rawName.trim();
  const email = rawEmail.trim().toLowerCase();

  if (!name || name.length > 120) {
    return res.status(400).json({ ok: false, error: 'Please enter your name.' });
  }
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }

  const { apiKey, fromEmail } = getResendConfig();
  if (!apiKey || !fromEmail) {
    return res.status(503).json({ ok: false, error: 'Newsletter service is not configured.' });
  }

  try {
    const existing = await Subscriber.findOne({ email });
    if (existing && (existing.status === 'confirmed' || existing.status === 'Active')) {
      return res.status(200).json({
        ok: true,
        alreadyConfirmed: true,
        message: 'You are already subscribed to the ArthoVista Gazette.',
      });
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = hashToken(rawToken);
    const expiresAt = new Date(Date.now() + TOKEN_TTL_MS);
    const now = new Date();

    if (existing) {
      existing.name = name;
      existing.status = 'pending';
      existing.consentAt = now;
      existing.unsubscribedAt = null;
      existing.source = existing.source || 'Homepage Newsletter';
      existing.confirmationTokenHash = tokenHash;
      existing.confirmationTokenExpiresAt = expiresAt;
      await existing.save();
    } else {
      await Subscriber.create({
        name,
        email,
        status: 'pending',
        source: 'Homepage Newsletter',
        consentAt: now,
        confirmationTokenHash: tokenHash,
        confirmationTokenExpiresAt: expiresAt,
      });
    }

    const baseUrl = buildBaseUrl(req);
    const confirmUrl = `${baseUrl}/api/newsletter/confirm?token=${encodeURIComponent(rawToken)}`;

    await sendConfirmationEmail({
      name,
      email,
      confirmUrl,
      idempotencyKey: `confirm-email-${tokenHash.slice(0, 24)}`,
    });

    return res.status(200).json({
      ok: true,
      pending: true,
      message: 'Please check your email inbox to confirm your subscription.',
    });
  } catch (err) {
    console.error('Newsletter subscribe error:', err?.message || 'Unknown error');
    const status = err?.statusCode === 503 ? 503 : 502;
    return res.status(status).json({
      ok: false,
      error:
        status === 503
          ? 'Newsletter service is not configured.'
          : 'Unable to send confirmation email right now. Please try again later.',
    });
  }
});

// GET /api/newsletter/confirm?token=...
router.get('/confirm', async (req, res) => {
  const rawToken = typeof req.query?.token === 'string' ? req.query.token.trim() : '';
  const { appBaseUrl, segmentId } = getResendConfig();
  const homeUrl = appBaseUrl || '/';

  if (!rawToken || !/^[a-f0-9]{64}$/i.test(rawToken)) {
    return res.status(400).send(
      renderConfirmationPage({
        title: 'Invalid Link',
        heading: 'Invalid Confirmation Link',
        message: 'This confirmation link is invalid or has already been used.',
        success: false,
        homeUrl,
      })
    );
  }

  try {
    const tokenHash = hashToken(rawToken);
    const subscriber = await Subscriber.findOne({ confirmationTokenHash: tokenHash });

    if (!subscriber) {
      return res.status(400).send(
        renderConfirmationPage({
          title: 'Invalid Link',
          heading: 'Invalid or Expired Link',
          message: 'This confirmation link is invalid or has already been used.',
          success: false,
          homeUrl,
        })
      );
    }

    if (subscriber.status === 'confirmed' || subscriber.status === 'Active') {
      return res.status(200).send(
        renderConfirmationPage({
          title: 'Already Confirmed',
          heading: 'Subscription Already Confirmed',
          message: 'Your email address is already confirmed for the ArthoVista Gazette.',
          success: true,
          homeUrl,
        })
      );
    }

    if (
      !subscriber.confirmationTokenExpiresAt ||
      subscriber.confirmationTokenExpiresAt.getTime() < Date.now()
    ) {
      return res.status(410).send(
        renderConfirmationPage({
          title: 'Link Expired',
          heading: 'Confirmation Link Expired',
          message: 'This link has expired. Please submit your email again on our homepage to receive a fresh link.',
          success: false,
          homeUrl,
        })
      );
    }

    const { contactId } = await upsertConfirmedContact({
      email: subscriber.email,
      name: subscriber.name,
      segmentId,
      idempotencyKey: `confirm-sub-${subscriber._id}`,
    });

    subscriber.status = 'confirmed';
    subscriber.confirmedAt = new Date();
    subscriber.unsubscribedAt = null;
    subscriber.confirmationTokenHash = null;
    subscriber.confirmationTokenExpiresAt = null;
    if (contactId) {
      subscriber.resendContactId = contactId;
    }
    await subscriber.save();

    return res.status(200).send(
      renderConfirmationPage({
        title: 'Subscription Confirmed',
        heading: 'You Are Subscribed!',
        message: 'Thank you for confirming your email. You will now receive the ArthoVista Gazette.',
        success: true,
        homeUrl,
      })
    );
  } catch (err) {
    console.error('Newsletter confirmation error:', err?.message || 'Unknown error');
    return res.status(502).send(
      renderConfirmationPage({
        title: 'Verification Error',
        heading: 'Unable to Confirm Right Now',
        message: 'We encountered a temporary issue confirming your subscription. Please try the link again shortly.',
        success: false,
        homeUrl,
      })
    );
  }
});

// Phase 2: Raw-body Webhook handler (mounted in server.js BEFORE express.json())
async function handleNewsletterWebhook(req, res) {
  const rawBody = Buffer.isBuffer(req.body)
    ? req.body.toString('utf8')
    : typeof req.body === 'string'
      ? req.body
      : '';

  if (!rawBody) {
    return res.status(400).json({ ok: false, error: 'Missing raw request body.' });
  }

  let event;
  try {
    event = verifyWebhookSignature({ rawBody, headers: req.headers });
  } catch (err) {
    const status = err?.statusCode === 503 ? 503 : 400;
    console.error('Newsletter webhook signature verification failed:', err?.message || 'Invalid signature');
    return res.status(status).json({ ok: false, error: 'Webhook verification failed.' });
  }

  const eventType = event?.type;
  const data = event?.data || {};
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';

  try {
    if (eventType === 'contact.updated' && email) {
      const subscriber = await Subscriber.findOne({ email });
      if (subscriber) {
        const eventTimestamp = new Date(data.updated_at || event.created_at || Date.now());
        if (data.unsubscribed === true) {
          // Guard against stale out-of-order events if subscriber re-confirmed more recently
          if (!subscriber.confirmedAt || eventTimestamp >= subscriber.confirmedAt) {
            subscriber.status = 'unsubscribed';
            subscriber.unsubscribedAt = eventTimestamp;
            await subscriber.save();
          }
        } else if (data.unsubscribed === false) {
          if (!subscriber.unsubscribedAt || eventTimestamp > subscriber.unsubscribedAt) {
            if (subscriber.status === 'unsubscribed' || subscriber.status === 'Unsubscribed') {
              subscriber.status = 'confirmed';
              subscriber.confirmedAt = subscriber.confirmedAt || eventTimestamp;
              subscriber.unsubscribedAt = null;
              await subscriber.save();
            }
          }
        }
      }
    } else if (eventType === 'contact.deleted' && email) {
      const subscriber = await Subscriber.findOne({ email });
      if (subscriber) {
        subscriber.status = 'unsubscribed';
        subscriber.unsubscribedAt = new Date();
        subscriber.resendContactId = null;
        await subscriber.save();
      }
    }

    return res.status(200).json({ received: true });
  } catch (err) {
    console.error('Newsletter webhook processing error:', err?.message || 'Unknown error');
    return res.status(500).json({ ok: false, error: 'Webhook processing failed.' });
  }
}

router.handleNewsletterWebhook = handleNewsletterWebhook;

module.exports = router;
