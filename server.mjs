import http from "http";
import { createReadStream, existsSync, readFileSync } from "fs";
import { stat } from "fs/promises";
import { createBrotliCompress, createGzip } from "zlib";
import { resolve, relative, isAbsolute, dirname, extname, join } from "path";
import { fileURLToPath } from "url";
import handler from "./api/contact.js";
import attendanceApp from "./server/server.js";
import security from "./server/config/security.js";

const { isOriginAllowed } = security;

const expressApp = typeof attendanceApp === "function" ? attendanceApp : attendanceApp.default;

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.NODE_ENV === "production"
  ? (process.env.PORT || 10000)
  : (process.env.PORT && process.env.PORT !== "5000" ? process.env.PORT : 10000);

// Load .env manually for local development if available
try {
  const envPath = resolve(__dirname, ".env");
  if (existsSync(envPath)) {
    const envContent = readFileSync(envPath, "utf-8");
    for (const line of envContent.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const [key, ...rest] = trimmed.split("=");
      if (key && rest.length) process.env[key.trim()] = rest.join("=").trim();
    }
    console.log("✅ Loaded .env");
  }
} catch {
  // Ignore in production
}

// Content types map for static files
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const distPath = resolve(__dirname, "dist");

const knownAppRoutes = [
  /^\/$/,
  /^\/(?:services|scheme|check-eligibility|emi-calculator|loans|blogs|newsletter|resources|about|careers|contact|community|privacy-policy|terms-of-service|login|forgot-password|verify-otp|reset-password|admin)\/?$/,
  /^\/scheme\/(?:cgtmse|pmegp|mudra|stand-up|startup-india|pm-fme|ahidf|birac|rkvy-raftaar|naiff|cgss)\/?$/,
  /^\/resources\/(?:blogs|newsletter)\/?$/,
  /^\/blog\/[^/]+\/?$/,
  /^\/admin\/(?:blogs|newsletters|profile|eligibility)\/?$/,
];


function isKnownAppRoute(pathname) {
  return knownAppRoutes.some((route) => route.test(pathname));
}

async function findStaticFile(pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return { invalid: true };
  }

  const filePath = resolve(distPath, `.${decodedPath}`);
  const relativePath = relative(distPath, filePath);
  if (relativePath.startsWith("..") || isAbsolute(relativePath)) {
    return null;
  }

  try {
    let fileStat = await stat(filePath);
    if (fileStat.isDirectory()) {
      const directoryIndex = join(filePath, "index.html");
      fileStat = await stat(directoryIndex);
      return fileStat.isFile()
        ? { filePath: directoryIndex, fileStat }
        : null;
    }

    return fileStat.isFile() ? { filePath, fileStat } : null;
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return null;
    throw error;
  }
}

function cacheControlFor(filePath, contentType) {
  if (contentType.startsWith("text/html")) {
    return "public, max-age=0, must-revalidate";
  }
  if (filePath.includes(`${join("dist", "assets")}`) && /-[A-Za-z0-9_-]{8,}\./.test(filePath)) {
    return "public, max-age=31536000, immutable";
  }
  if (extname(filePath).toLowerCase() === ".webp") {
    return "public, max-age=2592000, stale-while-revalidate=86400";
  }
  return "public, max-age=86400";
}

function sendFile(req, res, filePath, fileStat, statusCode = 200) {
  const extension = extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[extension] || "application/octet-stream";
  const isCompressible =
    contentType.startsWith("text/") ||
    /(?:javascript|json|xml|svg)/.test(contentType);
  const acceptedEncodings = req.headers["accept-encoding"] || "";
  const useBrotli = isCompressible && /\bbr\b/.test(acceptedEncodings);
  const useGzip = isCompressible && !useBrotli && /\bgzip\b/.test(acceptedEncodings);
  const headers = {
    "Content-Type": contentType,
    "Cache-Control": cacheControlFor(filePath, contentType),
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };

  if (isCompressible) headers.Vary = "Accept-Encoding";
  if (useBrotli) headers["Content-Encoding"] = "br";
  else if (useGzip) headers["Content-Encoding"] = "gzip";
  else headers["Content-Length"] = fileStat.size;

  res.writeHead(statusCode, headers);
  if (req.method === "HEAD") {
    res.end();
    return;
  }

  const source = createReadStream(filePath);
  source.on("error", (error) => {
    console.error("Static file read failed:", error);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
    } else {
      res.destroy(error);
    }
  });

  if (useBrotli) {
    source.pipe(createBrotliCompress()).pipe(res);
  } else if (useGzip) {
    source.pipe(createGzip()).pipe(res);
  } else {
    source.pipe(res);
  }
}

// Shims for request and response matching Vercel Serverless environment
function createReq(req, body) {
  return Object.assign(req, {
    body,
    headers: req.headers,
    method: req.method,
  });
}

function createRes(res) {
  const headers = {};
  return {
    statusCode: 200,
    _res: res,
    setHeader(k, v) { headers[k] = v; return this; },
    status(code) { this.statusCode = code; return this; },
    json(data) {
      res.writeHead(this.statusCode, { "Content-Type": "application/json", ...headers });
      res.end(JSON.stringify(data));
    },
    end() {
      res.writeHead(this.statusCode, headers);
      res.end();
    },
  };
}

const server = http.createServer(async (req, res) => {
  // Express handles its own strict CORS allowlist (including preflight & credentials) for /api/* (except /api/contact) and /uploads
  if ((req.url.startsWith("/api/") && !req.url.startsWith("/api/contact")) || req.url.startsWith("/uploads")) {
    return expressApp(req, res);
  }

  // Enforce allowlist on /api/contact and static requests when an Origin header is supplied
  const origin = req.headers.origin;
  if (origin) {
    if (!isOriginAllowed(origin)) {
      res.writeHead(403, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ success: false, message: "Origin not allowed by CORS." }));
      return;
    }
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // 1. API Route mapping for contact form
  if (req.url.startsWith("/api/contact")) {
    let body = {};
    if (req.method === "POST") {
      const raw = await new Promise((resolve) => {
        let data = "";
        req.on("data", (chunk) => {
          data += chunk;
          if (data.length > 50000) { // 50KB payload guard against Slowloris / OOM attacks
            res.writeHead(413, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, message: "Payload too large." }));
            req.destroy();
            resolve(null);
          }
        });
        req.on("end", () => { resolve(data); });
        req.on("error", () => { resolve(null); });
      });
      if (raw === null) return;
      try {
        body = JSON.parse(raw);
      } catch {
        body = {};
      }
    }
    await handler(createReq(req, body), createRes(res));
    return;
  }

  // 3. Static assets and client-side application routes
  const reqUrl = new URL(req.url, "http://localhost");
  const pathname = reqUrl.pathname;
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  // Canonical trailing-slash normalization and legacy 301 redirects
  if (pathname !== "/" && pathname.endsWith("/")) {
    const cleanPath = pathname.replace(/\/+$/, "") || "/";
    res.writeHead(301, { Location: `${cleanPath}${reqUrl.search}` });
    res.end();
    return;
  }

  if (pathname === "/government-schemes") {
    res.writeHead(301, { Location: `/scheme${reqUrl.search}` });
    res.end();
    return;
  }
  const legacySchemeMatch = pathname.match(/^\/government-schemes\/([^/]+)$/);
  if (legacySchemeMatch) {
    res.writeHead(301, { Location: `/scheme/${legacySchemeMatch[1]}${reqUrl.search}` });
    res.end();
    return;
  }
  if (pathname === "/resources" || pathname === "/resources/blogs") {
    res.writeHead(301, { Location: `/blogs${reqUrl.search}` });
    res.end();
    return;
  }
  if (pathname === "/resources/newsletter") {
    res.writeHead(301, { Location: `/newsletter${reqUrl.search}` });
    res.end();
    return;
  }

  if (pathname === "/") {
    const index = await findStaticFile("/index.html");
    if (index) {
      sendFile(req, res, index.filePath, index.fileStat);
      return;
    }
  } else {
    const asset = await findStaticFile(pathname);
    if (asset?.invalid) {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Invalid URL");
      return;
    }
    if (asset) {
      sendFile(req, res, asset.filePath, asset.fileStat);
      return;
    }
  }

  if (extname(pathname)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("File Not Found");
    return;
  }

  if (isKnownAppRoute(pathname)) {
    const index = await findStaticFile("/index.html");
    if (index) {
      sendFile(req, res, index.filePath, index.fileStat);
      return;
    }
  }

  const notFound = await findStaticFile("/404.html");
  if (notFound) {
    sendFile(req, res, notFound.filePath, notFound.fileStat, 404);
  } else {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    });
    res.end("Page Not Found");
  }
});

if (process.env.NODE_ENV !== "test") {
  server.listen(PORT, () => {
    console.log(`🚀 Production server running on http://localhost:${PORT}`);
  });
}

export { server };
