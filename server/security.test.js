// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import http from 'node:http';
import { Duplex } from 'node:stream';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const {
  getJwtSecret,
  getJwtRefreshSecret,
  validateJwtConfig,
  isOriginAllowed,
} = require('./config/security');
const { escapeRegex, buildSafeSearchRegex } = require('./utils/regex');
const { protect, authorize } = require('./middleware/auth');

function dispatchApp(app, { method = 'GET', url = '/', headers = {}, body = null }) {
  return new Promise((resolve) => {
    let rawOutput = '';
    const socket = new Duplex({
      read() {},
      write(chunk, enc, cb) {
        rawOutput += chunk.toString();
        cb();
      },
    });
    socket.cork = () => {};
    socket.uncork = () => {};
    socket.destroy = () => {};

    const req = new http.IncomingMessage(socket);
    req.method = method;
    req.url = url;
    req.headers = { host: 'localhost', ...headers };

    const res = new http.ServerResponse(req);
    res.assignSocket(socket);

    res.on('finish', () => {
      const sep = rawOutput.indexOf('\r\n\r\n');
      const headerPart = sep !== -1 ? rawOutput.slice(0, sep) : '';
      const bodyPart = sep !== -1 ? rawOutput.slice(sep + 4) : rawOutput;
      const [statusLine, ...headerLines] = headerPart.split('\r\n');
      const statusCode = Number(statusLine.split(' ')[1]) || res.statusCode;

      const parsedHeaders = {};
      for (const line of headerLines) {
        const idx = line.indexOf(':');
        if (idx !== -1) {
          parsedHeaders[line.slice(0, idx).trim().toLowerCase()] = line.slice(idx + 1).trim();
        }
      }

      let json = null;
      try {
        json = JSON.parse(bodyPart);
      } catch {
        // non-JSON response
      }

      resolve({ statusCode, headers: parsedHeaders, body: bodyPart, json });
    });

    app(req, res);

    if (body) {
      req.emit('data', Buffer.from(typeof body === 'object' ? JSON.stringify(body) : body));
    }
    req.emit('end');
  });
}

describe('Phase 3 Security Hardening Tests', () => {
  const originalJwtSecret = process.env.JWT_SECRET;
  const originalRefreshSecret = process.env.JWT_REFRESH_SECRET;
  const originalAllowedOrigins = process.env.ALLOWED_ORIGINS;
  const originalInitialAdminPw = process.env.INITIAL_ADMIN_PASSWORD;

  beforeEach(() => {
    process.env.JWT_SECRET = 'test_access_secret_key_for_security_suite_12345';
    process.env.JWT_REFRESH_SECRET = 'test_refresh_secret_key_for_security_suite_67890';
  });

  afterEach(() => {
    process.env.JWT_SECRET = originalJwtSecret;
    process.env.JWT_REFRESH_SECRET = originalRefreshSecret;
    if (originalAllowedOrigins === undefined) delete process.env.ALLOWED_ORIGINS;
    else process.env.ALLOWED_ORIGINS = originalAllowedOrigins;
    if (originalInitialAdminPw === undefined) delete process.env.INITIAL_ADMIN_PASSWORD;
    else process.env.INITIAL_ADMIN_PASSWORD = originalInitialAdminPw;
    vi.restoreAllMocks();
  });

  describe('1. JWT Secret Validation & Fail-Safe Startup', () => {
    it('throws when JWT_SECRET or JWT_REFRESH_SECRET is missing', () => {
      expect(() => getJwtSecret({})).toThrow(/Missing required security environment variable: JWT_SECRET/);
      expect(() => getJwtRefreshSecret({ JWT_SECRET: 'valid_secret_value_123456' })).toThrow(
        /Missing required security environment variable: JWT_REFRESH_SECRET/
      );
      expect(() => validateJwtConfig({})).toThrow(/JWT_SECRET/);
    });

    it('rejects short, placeholder, or identical JWT secrets', () => {
      expect(() =>
        validateJwtConfig({ JWT_SECRET: 'too_short', JWT_REFRESH_SECRET: 'different_valid_secret_1234' })
      ).toThrow(/at least 16 characters/);

      expect(() =>
        validateJwtConfig({
          JWT_SECRET: 'arthovista_secure_jwt_secret_key_2026',
          JWT_REFRESH_SECRET: 'different_valid_secret_1234',
        })
      ).toThrow(/placeholder or default secret/);

      expect(() =>
        validateJwtConfig({
          JWT_SECRET: 'same_secret_used_twice_123456',
          JWT_REFRESH_SECRET: 'same_secret_used_twice_123456',
        })
      ).toThrow(/must be distinct/);
    });

    it('accepts valid distinct secrets without exposing them', () => {
      const cfg = validateJwtConfig({
        JWT_SECRET: 'valid_access_secret_value_987654',
        JWT_REFRESH_SECRET: 'valid_refresh_secret_value_123456',
      });
      expect(cfg.accessSecret).toBe('valid_access_secret_value_987654');
      expect(cfg.refreshSecret).toBe('valid_refresh_secret_value_123456');
    });

    it('never creates an admin user with a hardcoded password when INITIAL_ADMIN_PASSWORD is unset', async () => {
      delete process.env.INITIAL_ADMIN_PASSWORD;
      const User = require('./models/User');
      const createSpy = vi.spyOn(User, 'create').mockResolvedValue({});
      vi.spyOn(User, 'findOne').mockImplementation((query) => {
        if (query && query.employeeId) {
          return Promise.resolve(null);
        }
        return {
          select: vi.fn().mockResolvedValue(null),
        };
      });
      vi.spyOn(User, 'updateMany').mockResolvedValue({ modifiedCount: 0 });
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

      const app = require('./server');
      await app.seedAdmin();

      expect(createSpy).not.toHaveBeenCalled();
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('INITIAL_ADMIN_PASSWORD'));
    });
  });

  describe('2. CORS Origin Enforcement', () => {
    it('allows explicit development, production, and env-configured staging origins', () => {
      expect(isOriginAllowed('http://localhost:5173', { NODE_ENV: 'development' })).toBe(true);
      expect(isOriginAllowed('https://arthovista.com', { NODE_ENV: 'production' })).toBe(true);
      expect(isOriginAllowed('https://www.arthovista.com', { NODE_ENV: 'production' })).toBe(true);
      expect(
        isOriginAllowed('https://staging.example.com', {
          NODE_ENV: 'production',
          ALLOWED_ORIGINS: 'https://staging.example.com',
        })
      ).toBe(true);
    });

    it('rejects unknown, insecure subdomain, and lookalike origins', () => {
      expect(isOriginAllowed('https://evil.example.com', { NODE_ENV: 'production' })).toBe(false);
      expect(isOriginAllowed('http://sub.arthovista.com', { NODE_ENV: 'production' })).toBe(false);
      expect(isOriginAllowed('https://arthovista.com.evil.com', { NODE_ENV: 'production' })).toBe(false);
      expect(isOriginAllowed('http://localhost:5173', { NODE_ENV: 'production' })).toBe(false);
    });

    it('enforces CORS headers on allowed origins and rejects unknown origins with 403 over HTTP', async () => {
      const app = require('./server');

      const allowedRes = await dispatchApp(app, {
        method: 'GET',
        url: '/',
        headers: { origin: 'https://arthovista.com' },
      });
      expect(allowedRes.statusCode).toBe(200);
      expect(allowedRes.headers['access-control-allow-origin']).toBe('https://arthovista.com');
      expect(allowedRes.headers['access-control-allow-credentials']).toBe('true');

      const rejectedRes = await dispatchApp(app, {
        method: 'GET',
        url: '/',
        headers: { origin: 'https://attacker.example.com' },
      });
      expect(rejectedRes.statusCode).toBe(403);
      expect(rejectedRes.headers['access-control-allow-origin']).toBeUndefined();
      expect(rejectedRes.headers['access-control-allow-credentials']).toBeUndefined();
    });
  });

  describe('3. Authentication & Authorization Guards', () => {
    it('rejects unauthenticated and invalid-token requests to protected admin routes', async () => {
      const app = require('./server');

      const noAuthRes = await dispatchApp(app, {
        method: 'GET',
        url: '/api/admin/eligibility/leads',
      });
      expect(noAuthRes.statusCode).toBe(401);

      const badTokenRes = await dispatchApp(app, {
        method: 'GET',
        url: '/api/admin/eligibility/leads',
        headers: { authorization: 'Bearer invalid.jwt.token' },
      });
      expect(badTokenRes.statusCode).toBe(401);
    });

    it('rejects missing or invalid refresh tokens safely without crashing', async () => {
      const app = require('./server');

      const missingRes = await dispatchApp(app, {
        method: 'POST',
        url: '/api/auth/refresh',
        headers: { 'content-type': 'application/json' },
        body: {},
      });
      expect(missingRes.statusCode).toBe(401);

      const badRes = await dispatchApp(app, {
        method: 'POST',
        url: '/api/auth/refresh',
        headers: { 'content-type': 'application/json' },
        body: { refreshToken: 'not-a-valid-token' },
      });
      expect(badRes.statusCode).toBe(401);
    });

    it('allows Admin users through protect + authorize and rejects unauthorized roles with 403', async () => {
      const jwt = require('jsonwebtoken');
      const User = require('./models/User');
      const token = jwt.sign({ id: '507f1f77bcf86cd799439011' }, process.env.JWT_SECRET, {
        expiresIn: '5m',
      });

      vi.spyOn(User, 'findById').mockImplementation(() => ({
        select: () => ({
          lean: async () => ({
            _id: '507f1f77bcf86cd799439011',
            email: 'admin@example.com',
            role: 'Admin',
            status: 'Active',
          }),
        }),
      }));

      const req = { headers: { authorization: `Bearer ${token}` } };
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      };
      const next = vi.fn();

      await protect(req, res, next);
      expect(next).toHaveBeenCalledTimes(1);
      expect(req.user.role).toBe('Admin');

      const roleGuard = authorize('Admin', 'Manager');
      const nextAdmin = vi.fn();
      roleGuard(req, res, nextAdmin);
      expect(nextAdmin).toHaveBeenCalledTimes(1);

      const nonAdminReq = { user: { role: 'Employee' } };
      const forbiddenRes = { status: vi.fn().mockReturnThis(), json: vi.fn() };
      const nextBlocked = vi.fn();
      roleGuard(nonAdminReq, forbiddenRes, nextBlocked);
      expect(nextBlocked).not.toHaveBeenCalled();
      expect(forbiddenRes.status).toHaveBeenCalledWith(403);
    });
  });

  describe('4. Safe Blog Search Regex & Input Bounds', () => {
    it('escapes regex metacharacters and rejects oversized search queries', () => {
      expect(escapeRegex('(a+)+$[test].*?')).toBe('\\(a\\+\\)\\+\\$\\[test\\]\\.\\*\\?');

      const safe = buildSafeSearchRegex('C++ & (MSME) [2026]');
      expect(safe.error).toBeUndefined();
      expect(safe.regex.test('Guide to C++ & (MSME) [2026] grants')).toBe(true);

      const tooLong = buildSafeSearchRegex('a'.repeat(101));
      expect(tooLong.statusCode).toBe(400);
      expect(tooLong.error).toMatch(/100/);
    });

    it('rejects oversized blog search queries with 400 and safely handles special characters via HTTP', async () => {
      const app = require('./server');
      const Blog = require('./models/Blog');

      const tooLongRes = await dispatchApp(app, {
        method: 'GET',
        url: `/api/blogs?search=${'x'.repeat(105)}`,
      });
      expect(tooLongRes.statusCode).toBe(400);
      expect(tooLongRes.json?.success).toBe(false);

      const findSpy = vi.spyOn(Blog, 'find').mockImplementation(() => ({
        sort: () => ({
          populate: async () => [],
        }),
      }));

      const specialRes = await dispatchApp(app, {
        method: 'GET',
        url: `/api/blogs?search=${encodeURIComponent('(a+)+$[msme].*')}`,
      });
      expect(specialRes.statusCode).toBe(200);
      expect(findSpy).toHaveBeenCalledTimes(1);
      const passedQuery = findSpy.mock.calls[0][0];
      expect(passedQuery.$or[0].title).toBeInstanceOf(RegExp);
      expect(passedQuery.$or[0].title.source).toBe('\\(a\\+\\)\\+\\$\\[msme\\]\\.\\*');
    });
  });

  describe('5. Contact API CORS Allowlist (api/contact.js)', () => {
    function createMockRes() {
      const headers = {};
      const res = {
        statusCode: 200,
        body: null,
        setHeader(k, v) {
          headers[k.toLowerCase()] = v;
          return res;
        },
        status(code) {
          res.statusCode = code;
          return res;
        },
        json(data) {
          res.body = data;
          return res;
        },
        end() {
          return res;
        },
      };
      return { res, headers };
    }

    it('allows allowlisted origins without setting Access-Control-Allow-Credentials and blocks untrusted origins', async () => {
      const { default: contactHandler } = await import('../api/contact.js');

      const allowed = createMockRes();
      await contactHandler(
        { method: 'OPTIONS', headers: { origin: 'https://www.arthovista.com' } },
        allowed.res
      );
      expect(allowed.res.statusCode).toBe(200);
      expect(allowed.headers['access-control-allow-origin']).toBe('https://www.arthovista.com');
      expect(allowed.headers['access-control-allow-credentials']).toBeUndefined();

      const blocked = createMockRes();
      await contactHandler(
        { method: 'POST', headers: { origin: 'https://evil.example.com' }, body: { name: 'Test', phone: '9999999999' } },
        blocked.res
      );
      expect(blocked.res.statusCode).toBe(403);
      expect(blocked.headers['access-control-allow-origin']).toBeUndefined();
      expect(blocked.headers['access-control-allow-credentials']).toBeUndefined();

      const noOrigin = createMockRes();
      await contactHandler({ method: 'GET', headers: {} }, noOrigin.res);
      expect(noOrigin.res.statusCode).toBe(200);
      expect(noOrigin.headers['access-control-allow-origin']).toBe('*');
      expect(noOrigin.headers['access-control-allow-credentials']).toBeUndefined();
    });
  });

  describe('6. Startup Fails Safely Without Secrets (Subprocess Check)', () => {
    it('exits non-zero when server/server.js is started without JWT_SECRET', () => {
      const { spawnSync } = require('node:child_process');
      const serverPath = path.resolve(process.cwd(), 'server/server.js');
      const result = spawnSync(
        process.execPath,
        ['-e', `process.env.JWT_SECRET=''; process.env.JWT_REFRESH_SECRET=''; require(${JSON.stringify(serverPath)})`],
        {
          env: { PATH: process.env.PATH, NODE_ENV: 'test' },
          encoding: 'utf8',
        }
      );
      expect(result.status).not.toBe(0);
      expect(result.stderr).toMatch(/JWT_SECRET/);
    });
  });
});
