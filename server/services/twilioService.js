let twilioClient = null;
let twilioSdkMissing = false;

if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  try {
    twilioClient = require('twilio')(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    console.log('✅  Twilio Lookup client initialized for mobile verification.');
  } catch (err) {
    twilioSdkMissing = true;
    console.log('ℹ️  Twilio SDK unavailable locally, using Twilio REST Lookup API:', err.message);
  }
} else {
  console.warn('⚠️  TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN not set — mobile verification disabled.');
}

function normalizeIndianMobile(raw) {
  if (!raw) return null;
  const digits = String(raw).replace(/\D/g, '');
  let tenDigits = '';
  if (digits.length === 10) {
    tenDigits = digits;
  } else if (digits.length === 12 && digits.startsWith('91')) {
    tenDigits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    tenDigits = digits.slice(1);
  } else {
    return null;
  }
  if (!/^[6-9]\d{9}$/.test(tenDigits)) {
    return null;
  }
  return `+91${tenDigits}`;
}

async function fetchLineStatusViaRest(normalizedMobile, sid, authToken) {
  const endpoint = `https://lookups.twilio.com/v2/PhoneNumbers/${encodeURIComponent(
    normalizedMobile
  )}?Fields=line_status`;
  const basicAuth = Buffer.from(`${sid}:${authToken}`).toString('base64');
  const response = await fetch(endpoint, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${basicAuth}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Twilio REST lookup failed with status ${response.status}`);
  }
  const payload = await response.json();
  return payload?.line_status?.status ?? payload?.lineStatus?.status ?? null;
}

/**
 * Verifies an Indian mobile number format and (when Twilio creds are configured)
 * checks reachability via Twilio Lookup v2 line_status.
 * Degrades gracefully when Twilio credentials are absent or Lookup errors transiently.
 */
async function verifyMobileReachability(rawMobile) {
  const checkedAt = new Date().toISOString();
  const normalized = normalizeIndianMobile(rawMobile);
  if (!normalized) {
    return {
      ok: false,
      validFormat: false,
      reachable: false,
      lookupStatus: 'invalid_format',
      lineStatus: null,
      checkedAt,
      statusCode: 400,
      message: 'Invalid mobile number format. Please enter a valid 10-digit Indian mobile number.',
    };
  }

  const sid = (process.env.TWILIO_ACCOUNT_SID || '').trim();
  const authToken = (process.env.TWILIO_AUTH_TOKEN || '').trim();

  if (!sid || !authToken) {
    return {
      ok: true,
      validFormat: true,
      verified: true,
      reachable: true,
      lookupStatus: 'unavailable',
      lineStatus: null,
      checkedAt,
      mobileNumber: normalized,
      message: 'Mobile verification is currently unavailable. Number accepted.',
    };
  }

  try {
    let lineStatus = null;
    if (twilioClient && !twilioSdkMissing) {
      const lookup = await twilioClient.lookups.v2
        .phoneNumbers(normalized)
        .fetch({ fields: 'line_status' });
      lineStatus = lookup?.lineStatus?.status ?? null;
    } else {
      lineStatus = await fetchLineStatusViaRest(normalized, sid, authToken);
    }

    // Only reject when Twilio explicitly confirms the number is unreachable.
    // 'unknown' and null mean Twilio has no carrier data — treat as accepted.
    const isExplicitlyUnreachable = lineStatus === 'unreachable';
    if (isExplicitlyUnreachable) {
      return {
        ok: false,
        validFormat: true,
        reachable: false,
        lookupStatus: 'unreachable',
        lineStatus,
        checkedAt,
        statusCode: 400,
        mobileNumber: normalized,
        message: 'This number appears to be unreachable. Please use an active Indian mobile number.',
      };
    }

    return {
      ok: true,
      validFormat: true,
      reachable: lineStatus === 'reachable' ? true : null,
      lookupStatus: lineStatus === 'reachable' ? 'valid_reachable' : 'valid_unconfirmed',
      lineStatus,
      checkedAt,
      mobileNumber: normalized,
      message: lineStatus === 'reachable'
        ? undefined
        : 'Number format verified. Reachability status unavailable.',
    };
  } catch (err) {
    console.error('Twilio Lookup error:', err.message);
    return {
      ok: true,
      validFormat: true,
      reachable: null,
      lookupStatus: 'unavailable',
      lineStatus: null,
      checkedAt,
      mobileNumber: normalized,
      message: 'Verification service temporarily unavailable. Number accepted.',
    };
  }
}

module.exports = {
  normalizeIndianMobile,
  verifyMobileReachability,
};
