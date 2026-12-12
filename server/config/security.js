const DISALLOWED_SECRETS = new Set([
  'arthovista_secure_jwt_secret_key_2026',
  'arthovista_secure_jwt_refresh_secret_key_2026',
  'your_jwt_secret',
  'your_jwt_refresh_secret',
  'replace_with_secure_random_secret',
  'changeme',
  'secret',
]);

const MIN_SECRET_LENGTH = 16;

function readValidatedSecret(env, key) {
  const value = typeof env[key] === 'string' ? env[key].trim() : '';
  if (!value) {
    throw new Error(`Missing required security environment variable: ${key}`);
  }
  if (value.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `Invalid security configuration: ${key} must be at least ${MIN_SECRET_LENGTH} characters.`
    );
  }
  if (DISALLOWED_SECRETS.has(value)) {
    throw new Error(
      `Invalid security configuration: ${key} cannot use a known placeholder or default secret.`
    );
  }
  return value;
}

function getJwtSecret(env = process.env) {
  return readValidatedSecret(env, 'JWT_SECRET');
}

function getJwtRefreshSecret(env = process.env) {
  return readValidatedSecret(env, 'JWT_REFRESH_SECRET');
}

function validateJwtConfig(env = process.env) {
  const accessSecret = getJwtSecret(env);
  const refreshSecret = getJwtRefreshSecret(env);
  if (accessSecret === refreshSecret) {
    throw new Error(
      'Invalid security configuration: JWT_SECRET and JWT_REFRESH_SECRET must be distinct.'
    );
  }
  return { accessSecret, refreshSecret };
}

function parseOriginsList(raw) {
  if (!raw || typeof raw !== 'string') return [];
  return raw
    .split(',')
    .map((entry) => entry.trim().replace(/\/$/, ''))
    .filter((entry) => entry && entry !== '*');
}

function buildAllowedOrigins(env = process.env) {
  const origins = new Set([
    'https://arthovista.com',
    'https://www.arthovista.com',
  ]);

  if (env.NODE_ENV !== 'production') {
    [
      'http://localhost:5173',
      'http://localhost:3000',
      'http://localhost:5000',
      'http://localhost:5001',
      'http://127.0.0.1:5173',
      'http://127.0.0.1:3000',
    ].forEach((o) => origins.add(o));
  }

  for (const key of [
    'ALLOWED_ORIGINS',
    'CORS_ALLOWED_ORIGINS',
    'CLIENT_URL',
    'FRONTEND_URL',
    'STAGING_URL',
  ]) {
    for (const entry of parseOriginsList(env[key])) {
      try {
        const parsed = new URL(entry);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
          origins.add(parsed.origin);
        }
      } catch {
        // Ignore malformed entries
      }
    }
  }

  return origins;
}

function isOriginAllowed(origin, env = process.env) {
  if (!origin) return true;

  let parsed;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return false;
  }

  const normalizedOrigin = parsed.origin;
  const allowedOrigins = buildAllowedOrigins(env);
  if (allowedOrigins.has(normalizedOrigin)) {
    return true;
  }

  if (
    parsed.protocol === 'https:' &&
    (parsed.hostname === 'arthovista.com' || parsed.hostname.endsWith('.arthovista.com'))
  ) {
    return true;
  }

  return false;
}

function createCorsOptions(env = process.env) {
  return {
    origin(origin, callback) {
      if (isOriginAllowed(origin, env)) {
        return callback(null, true);
      }
      const err = new Error('Origin not allowed by CORS');
      err.statusCode = 403;
      return callback(err);
    },
    credentials: true,
  };
}

module.exports = {
  MIN_SECRET_LENGTH,
  getJwtSecret,
  getJwtRefreshSecret,
  validateJwtConfig,
  buildAllowedOrigins,
  isOriginAllowed,
  createCorsOptions,
};
