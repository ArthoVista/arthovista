const { Resend } = require('resend');

function getResendConfig() {
  return {
    apiKey: (process.env.RESEND_API_KEY || '').trim(),
    fromEmail: (process.env.RESEND_FROM_EMAIL || '').trim(),
    segmentId: (process.env.RESEND_SEGMENT_ID || '').trim(),
    webhookSecret: (process.env.RESEND_WEBHOOK_SECRET || '').trim(),
    appBaseUrl: (process.env.APP_BASE_URL || '').trim().replace(/\/+$/, ''),
  };
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isTransientResendError(err) {
  if (!err) return false;
  const code = err.statusCode || err.status;
  if (code === 429 || (typeof code === 'number' && code >= 500)) return true;
  const netCode = err.code || err.cause?.code;
  return ['ECONNRESET', 'ETIMEDOUT', 'EAI_AGAIN', 'UND_ERR_CONNECT_TIMEOUT'].includes(netCode);
}

function createServiceError(message, statusCode = 502) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

async function callResendWithRetry(fn, maxAttempts = 2) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const result = await fn();
      if (result && result.error) {
        if (isTransientResendError(result.error) && attempt < maxAttempts) {
          lastError = result.error;
          await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
          continue;
        }
        throw createServiceError(
          result.error.message || 'Resend API request failed',
          result.error.statusCode || 502
        );
      }
      return result?.data ?? result;
    } catch (err) {
      if (isTransientResendError(err) && attempt < maxAttempts) {
        lastError = err;
        await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
        continue;
      }
      throw err;
    }
  }
  throw lastError || createServiceError('Resend API request failed', 502);
}

function createResendClient() {
  const { apiKey } = getResendConfig();
  if (!apiKey) {
    throw createServiceError('Newsletter email service is not configured.', 503);
  }
  return new Resend(apiKey);
}

async function sendConfirmationEmail({ name, email, confirmUrl, idempotencyKey }) {
  const { fromEmail } = getResendConfig();
  if (!fromEmail) {
    throw createServiceError('Newsletter sender email is not configured.', 503);
  }
  const resend = createResendClient();
  const safeName = escapeHtml(name || 'there');
  const safeUrl = escapeHtml(confirmUrl);

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #101E36; background: #ffffff;">
      <h2 style="margin: 0 0 12px; font-size: 20px; color: #101E36;">Confirm your ArthoVista Gazette subscription</h2>
      <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #334155;">
        Hi ${safeName}, thank you for subscribing to the ArthoVista Gazette for MSME funding, government schemes, and compliance insights.
      </p>
      <p style="margin: 0 0 24px; font-size: 14px; line-height: 1.6; color: #334155;">
        Please confirm your email address by clicking the button below:
      </p>
      <p style="margin: 0 0 24px;">
        <a href="${safeUrl}" style="display: inline-block; padding: 12px 24px; background: #087F32; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
          Confirm Subscription
        </a>
      </p>
      <p style="margin: 0 0 8px; font-size: 12px; color: #64748b;">
        This confirmation link expires in 24 hours. If you did not request this, you can safely ignore this email.
      </p>
    </div>
  `.trim();

  return callResendWithRetry(() =>
    resend.emails.send(
      {
        from: fromEmail,
        to: email,
        subject: 'Confirm your ArthoVista Gazette subscription',
        html,
      },
      idempotencyKey ? { idempotencyKey } : undefined
    )
  );
}

function isConflictError(err) {
  const code = err?.statusCode || err?.status;
  const msg = String(err?.message || '').toLowerCase();
  return code === 409 || msg.includes('already exists') || msg.includes('already in segment');
}

async function upsertConfirmedContact({ email, name, segmentId, idempotencyKey }) {
  const resend = createResendClient();
  const targetSegmentId = (segmentId || getResendConfig().segmentId || '').trim();
  let contactId = null;

  try {
    const created = await callResendWithRetry(() =>
      resend.contacts.create(
        {
          email,
          firstName: name || undefined,
          unsubscribed: false,
        },
        idempotencyKey ? { idempotencyKey: `${idempotencyKey}-contact` } : undefined
      )
    );
    contactId = created?.id || null;
  } catch (err) {
    if (!isConflictError(err)) {
      throw err;
    }
    const updated = await callResendWithRetry(() =>
      resend.contacts.update({
        email,
        firstName: name || undefined,
        unsubscribed: false,
      })
    );
    contactId = updated?.id || null;
  }

  if (targetSegmentId) {
    try {
      await callResendWithRetry(() =>
        resend.contacts.segments.add({
          email,
          segmentId: targetSegmentId,
        })
      );
    } catch (err) {
      if (!isConflictError(err)) {
        throw err;
      }
    }
  }

  return { contactId };
}

async function unsubscribeContactInResend(email) {
  const resend = createResendClient();
  try {
    await callResendWithRetry(() =>
      resend.contacts.update({
        email,
        unsubscribed: true,
      })
    );
    return { updated: true };
  } catch (err) {
    if (err?.statusCode === 404) {
      return { updated: false, notFound: true };
    }
    throw err;
  }
}

function verifyWebhookSignature({ rawBody, headers, webhookSecret }) {
  const secret = (webhookSecret || getResendConfig().webhookSecret || '').trim();
  if (!secret) {
    throw createServiceError('Webhook secret is not configured.', 503);
  }
  // Webhook verification does not require an API call, but the SDK method is on an instance.
  const resend = new Resend(getResendConfig().apiKey || 're_webhook_verify_only');
  return resend.webhooks.verify({
    payload: rawBody,
    headers: {
      id: headers['svix-id'],
      timestamp: headers['svix-timestamp'],
      signature: headers['svix-signature'],
    },
    webhookSecret: secret,
  });
}

async function sendTestEmail({ to, subject, html, idempotencyKey }) {
  const { fromEmail } = getResendConfig();
  if (!fromEmail) {
    throw createServiceError('Newsletter sender email is not configured.', 503);
  }
  const resend = createResendClient();
  return callResendWithRetry(() =>
    resend.emails.send(
      {
        from: fromEmail,
        to,
        subject: `[TEST] ${subject}`,
        html,
      },
      idempotencyKey ? { idempotencyKey } : undefined
    )
  );
}

async function sendBroadcastCampaign({ segmentId, name, subject, html, idempotencyKey }) {
  const cfg = getResendConfig();
  const targetSegmentId = (segmentId || cfg.segmentId || '').trim();
  if (!cfg.fromEmail) {
    throw createServiceError('Newsletter sender email is not configured.', 503);
  }
  if (!targetSegmentId) {
    throw createServiceError('RESEND_SEGMENT_ID is not configured.', 503);
  }
  const resend = createResendClient();
  return callResendWithRetry(() =>
    resend.broadcasts.create(
      {
        segmentId: targetSegmentId,
        from: cfg.fromEmail,
        name: name || subject,
        subject,
        html,
        send: true,
      },
      idempotencyKey ? { idempotencyKey } : undefined
    )
  );
}

module.exports = {
  getResendConfig,
  escapeHtml,
  sendConfirmationEmail,
  upsertConfirmedContact,
  unsubscribeContactInResend,
  verifyWebhookSignature,
  sendTestEmail,
  sendBroadcastCampaign,
};
