import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { Duplex } from 'node:stream';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

process.env.NODE_ENV = 'test';

function dispatchRequest(server, { method = 'GET', url = '/', headers = {}, body = null }) {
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
      const headerEndIndex = rawOutput.indexOf('\r\n\r\n');
      const headerPart = headerEndIndex !== -1 ? rawOutput.slice(0, headerEndIndex) : '';
      const bodyPart = headerEndIndex !== -1 ? rawOutput.slice(headerEndIndex + 4) : rawOutput;

      const [statusLine, ...headerLines] = headerPart.split('\r\n');
      const statusCode = Number(statusLine.split(' ')[1]) || res.statusCode;

      const parsedHeaders = {};
      for (const line of headerLines) {
        const [k, ...v] = line.split(': ');
        if (k) parsedHeaders[k.toLowerCase()] = v.join(': ');
      }

      resolve({
        statusCode,
        headers: parsedHeaders,
        body: bodyPart,
      });
    });

    server.emit('request', req, res);

    if (body) {
      req.emit('data', Buffer.from(typeof body === 'object' ? JSON.stringify(body) : body));
    }
    req.emit('end');
  });
}

describe('Server & Routing Integration Tests', () => {
  let server;

  before(async () => {
    process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_only_access_secret_key_12345';
    process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'test_only_refresh_secret_key_67890';
    const serverModule = await import('../../server.mjs');
    server = serverModule.server;
  });

  after(async () => {
    try {
      const mongoose = (await import('mongoose')).default;
      await mongoose.disconnect();
    } catch {}
  });

  test('Vite production build dist directory exists', () => {
    const indexPath = join(process.cwd(), 'dist', 'index.html');
    assert.ok(existsSync(indexPath), 'dist/index.html should exist');
  });

  test('GET / returns 200 OK and serves index.html with ArthoVista title', async () => {
    const res = await dispatchRequest(server, { method: 'GET', url: '/' });
    assert.equal(res.statusCode, 200);
    assert.ok(res.body.includes('ArthoVista'), 'Response should include ArthoVista');
  });

  test('GET /about falls back to index.html for Single Page Application routing', async () => {
    const res = await dispatchRequest(server, { method: 'GET', url: '/about' });
    assert.equal(res.statusCode, 200);
    assert.ok(res.body.includes('id="root"'), 'SPA fallback should render root div');
  });

  test('OPTIONS /api/contact responds with CORS headers', async () => {
    const res = await dispatchRequest(server, { method: 'OPTIONS', url: '/api/contact' });
    assert.equal(res.statusCode, 204);
    assert.equal(res.headers['access-control-allow-origin'], '*');
    assert.equal(res.headers['access-control-allow-credentials'], undefined);
  });

  test('OPTIONS /api/contact allows allowlisted origin without credentials and rejects unknown origin', async () => {
    const allowedRes = await dispatchRequest(server, {
      method: 'OPTIONS',
      url: '/api/contact',
      headers: { origin: 'https://www.arthovista.com' },
    });
    assert.equal(allowedRes.statusCode, 204);
    assert.equal(allowedRes.headers['access-control-allow-origin'], 'https://www.arthovista.com');
    assert.equal(allowedRes.headers['access-control-allow-credentials'], undefined);

    const blockedRes = await dispatchRequest(server, {
      method: 'OPTIONS',
      url: '/api/contact',
      headers: { origin: 'https://evil.example.com' },
    });
    assert.equal(blockedRes.statusCode, 403);
    assert.equal(blockedRes.headers['access-control-allow-origin'], undefined);
    assert.equal(blockedRes.headers['access-control-allow-credentials'], undefined);
  });

  test('OPTIONS /api/blogs enforces Express CORS allowlist rather than reflecting arbitrary origins', async () => {
    const allowedRes = await dispatchRequest(server, {
      method: 'OPTIONS',
      url: '/api/blogs',
      headers: { origin: 'https://www.arthovista.com' },
    });
    assert.equal(allowedRes.statusCode, 204);
    assert.equal(allowedRes.headers['access-control-allow-origin'], 'https://www.arthovista.com');
    assert.equal(allowedRes.headers['access-control-allow-credentials'], 'true');

    const blockedRes = await dispatchRequest(server, {
      method: 'OPTIONS',
      url: '/api/blogs',
      headers: { origin: 'https://evil.example.com' },
    });
    assert.equal(blockedRes.statusCode, 403);
    assert.equal(blockedRes.headers['access-control-allow-origin'], undefined);
    assert.equal(blockedRes.headers['access-control-allow-credentials'], undefined);
  });

  test('GET nonexistent static file with extension returns 404 File Not Found', async () => {
    const res = await dispatchRequest(server, { method: 'GET', url: '/missing-asset-image.png' });
    assert.equal(res.statusCode, 404);
  });
});
