import { readFile, access } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { blogSummaries } from "../src/data/blogSummaries.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

const targetSchemes = [
  { slug: "pmegp", h1Token: "PMEGP" },
  { slug: "cgtmse", h1Token: "CGTMSE" },
  { slug: "ahidf", h1Token: "AHIDF" },
  { slug: "mudra", h1Token: "MUDRA" },
  { slug: "startup-india", h1Token: "Startup India" },
  { slug: "stand-up", h1Token: "Stand-Up India" },
  { slug: "pm-fme", h1Token: "PM-FME" },
  { slug: "birac", h1Token: "BIRAC BIG" },
  { slug: "naiff", h1Token: "NAIFF" },
  { slug: "cgss", h1Token: "CGSS" },
  { slug: "rkvy-raftaar", h1Token: "RKVY-RAFTAAR" },
];

const corePublicRoutes = [
  "/",
  "/about",
  "/community",
  "/services",
  "/loans",
  "/check-eligibility",
  "/blogs",
  "/newsletter",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
];

const blogRoutes = blogSummaries.map((b) => `/blog/${b.slug}`);

const allPrerenderedRoutes = [
  ...corePublicRoutes,
  "/scheme",
  ...targetSchemes.map((s) => `/scheme/${s.slug}`),
  ...blogRoutes,
];

const validRoutes = new Set([
  ...allPrerenderedRoutes,
  "/community",
  "/employee",
  "/resources",
  "/resources/blogs",
  "/resources/newsletter",
]);

function extractSingle(html, regex) {
  const match = html.match(regex);
  return match ? match[1] : null;
}

function extractAllMeta(html, attr, key) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(
    `<meta\\b(?=[^>]*\\b${attr}\\s*=\\s*(?:"${escaped}"|'${escaped}'))[^>]*\\bcontent\\s*=\\s*(?:"([^"]*)"|'([^']*)')[^>]*>`,
    "gi"
  );
  return [...html.matchAll(re)].map((m) => m[1] ?? m[2] ?? "");
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

async function fileExists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const errors = [];
const warnings = [];
const seenTitles = new Map();
const seenDescriptions = new Map();
const seenCanonicals = new Map();
const summary = [];

// 1. Validate all prerendered public routes (core, scheme hub + 11 schemes, and 30 blog posts)
for (const route of allPrerenderedRoutes) {
  const htmlPath =
    route === "/"
      ? resolve(dist, "index.html")
      : resolve(dist, `.${route}`, "index.html");
  if (!(await fileExists(htmlPath))) {
    errors.push(`Missing prerendered file: ${htmlPath}`);
    continue;
  }
  const html = await readFile(htmlPath, "utf8");
  const title = extractSingle(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const descriptions = extractAllMeta(html, "name", "description");
  const robots = extractAllMeta(html, "name", "robots");
  const canonicals = [
    ...html.matchAll(
      /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*\bhref\s*=\s*["']([^"']*)["'][^>]*>/gi
    ),
  ].map((m) => m[1]);

  if (!title) errors.push(`${route}: Missing <title>`);
  if (descriptions.length !== 1) {
    errors.push(`${route}: Expected 1 meta description, got ${descriptions.length}`);
  }
  if (canonicals.length !== 1) {
    errors.push(`${route}: Expected 1 canonical link, got ${canonicals.length}`);
  }
  if (robots.length !== 1 || !robots[0].includes("index, follow")) {
    errors.push(`${route}: Invalid robots meta: ${robots}`);
  }

  const description = descriptions[0] || "";
  const canonical = canonicals[0] || "";
  const expectedCanonical =
    route === "/" ? "https://www.arthovista.com/" : `https://www.arthovista.com${route}`;
  if (canonical !== expectedCanonical) {
    errors.push(`${route}: Canonical mismatch: got "${canonical}", expected "${expectedCanonical}"`);
  }

  if (description.length > 165) {
    warnings.push(`${route}: Meta description length is ${description.length} chars (>165)`);
  }

  if (seenTitles.has(title)) {
    errors.push(`${route}: Duplicate title with ${seenTitles.get(title)}: "${title}"`);
  }
  seenTitles.set(title, route);

  if (seenDescriptions.has(description)) {
    errors.push(`${route}: Duplicate description with ${seenDescriptions.get(description)}`);
  }
  seenDescriptions.set(description, route);

  if (seenCanonicals.has(canonical)) {
    errors.push(`${route}: Duplicate canonical with ${seenCanonicals.get(canonical)}`);
  }
  seenCanonicals.set(canonical, route);

  // OG & Twitter checks
  for (const prop of [
    "og:title",
    "og:description",
    "og:url",
    "og:type",
    "og:locale",
    "og:site_name",
    "og:image",
    "og:image:alt",
  ]) {
    const vals = extractAllMeta(html, "property", prop);
    if (vals.length !== 1 || !vals[0]) {
      errors.push(`${route}: Missing or duplicate ${prop}`);
    }
  }
  for (const name of [
    "twitter:card",
    "twitter:title",
    "twitter:description",
    "twitter:image",
    "twitter:image:alt",
  ]) {
    const vals = extractAllMeta(html, "name", name);
    if (vals.length !== 1 || !vals[0]) {
      errors.push(`${route}: Missing or duplicate ${name}`);
    }
  }

  const ogImage = extractAllMeta(html, "property", "og:image")[0] || "";
  if (ogImage.startsWith("https://www.arthovista.com/")) {
    const localAsset = resolve(dist, ogImage.replace("https://www.arthovista.com/", ""));
    if (!(await fileExists(localAsset))) {
      errors.push(`${route}: og:image asset does not exist in dist/: ${ogImage}`);
    }
  }

  // Check preload image on scheme detail pages and home
  const schemeMeta = targetSchemes.find((s) => `/scheme/${s.slug}` === route);
  if (schemeMeta || route === "/") {
    const preloadHref = extractSingle(
      html,
      /<link\b(?=[^>]*\brel\s*=\s*["']preload["'])(?=[^>]*\bas\s*=\s*["']image["'])[^>]*\bhref\s*=\s*["']([^"']*)["'][^>]*>/i
    );
    if (!preloadHref) {
      errors.push(`${route}: Missing hero image preload link`);
    } else if (!(await fileExists(resolve(dist, preloadHref.replace(/^\//, ""))))) {
      errors.push(`${route}: Preloaded hero image missing in dist/: ${preloadHref}`);
    }
  }

  // JSON-LD validation
  const ldMatches = [
    ...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  ];
  if (ldMatches.length < 2) {
    errors.push(`${route}: Expected base + page JSON-LD scripts, found ${ldMatches.length}`);
  }
  let faqCount = 0;
  const schemaTypes = [];
  for (const m of ldMatches) {
    let parsed;
    try {
      parsed = JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${route}: Invalid JSON-LD syntax: ${e.message}`);
      continue;
    }
    const items = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
    for (const item of items) {
      if (Array.isArray(parsed["@graph"]) && item["@context"]) {
        errors.push(`${route}: Redundant @context inside @graph item (${item["@type"]})`);
      }
      const types = Array.isArray(item["@type"]) ? item["@type"] : [item["@type"]];
      schemaTypes.push(...types);
      if (types.includes("FAQPage")) {
        faqCount = Array.isArray(item.mainEntity) ? item.mainEntity.length : 0;
      }
      if (types.includes("WebPage") && schemeMeta) {
        const bc = item.breadcrumb?.itemListElement || [];
        if (bc.length !== 3) {
          errors.push(
            `${route}: BreadcrumbList should have 3 levels (Home -> Government Schemes -> Scheme), got ${bc.length}`
          );
        }
      }
    }
  }

  if (schemeMeta && (faqCount < 5 || faqCount > 8)) {
    errors.push(`${route}: Expected 5-8 FAQs in FAQPage schema, got ${faqCount}`);
  }
  if (route.startsWith("/blog/") && !schemaTypes.includes("BlogPosting")) {
    errors.push(`${route}: Missing BlogPosting JSON-LD schema`);
  }

  // Ensure SSR body rendered inside #root
  const mainMatches = [...html.matchAll(/<main\b[^>]*>/gi)];
  if (mainMatches.length !== 1) {
    errors.push(`${route}: Expected exactly 1 <main>, found ${mainMatches.length}`);
  }

  // Headings audit inside <main>
  const mainHtml = extractSingle(html, /<main\b[^>]*>([\s\S]*?)<\/main>/i) || html;
  const h1Matches = [...mainHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`${route}: Expected exactly 1 <h1>, found ${h1Matches.length}`);
  }
  const h1Text = h1Matches[0] ? stripTags(h1Matches[0][1]) : "";
  if (schemeMeta && !h1Text.toLowerCase().includes(schemeMeta.h1Token.toLowerCase())) {
    errors.push(`${route}: H1 "${h1Text}" does not contain scheme name token "${schemeMeta.h1Token}"`);
  }

  const headingMatches = [...mainHtml.matchAll(/<(h[1-6])\b[^>]*>/gi)].map((m) =>
    m[1].toLowerCase()
  );
  const firstH2Idx = headingMatches.indexOf("h2");
  const firstH3Idx = headingMatches.indexOf("h3");
  if (firstH2Idx === -1 && route !== "/privacy-policy" && route !== "/terms-of-service") {
    errors.push(`${route}: No <h2> headings found`);
  } else if (firstH2Idx !== -1 && firstH3Idx !== -1 && firstH3Idx < firstH2Idx) {
    errors.push(`${route}: <h3> appears before first <h2>`);
  }

  // Check hero image tag on detail pages
  if (schemeMeta) {
    const heroImg = extractSingle(mainHtml, /<img\b([^>]*\bfetchpriority=["']high["'][^>]*)>/i);
    if (!heroImg) {
      errors.push(`${route}: Missing above-the-fold hero <img> with fetchpriority="high"`);
    } else {
      if (!/\balt=["'][^"']+["']/i.test(heroImg)) {
        errors.push(`${route}: Hero <img> missing descriptive alt`);
      }
      if (!/\bwidth=/i.test(heroImg) || !/\bheight=/i.test(heroImg)) {
        errors.push(`${route}: Hero <img> missing width/height`);
      }
      if (/\bloading=["']lazy["']/i.test(heroImg)) {
        errors.push(`${route}: Hero <img> should NOT use loading="lazy"`);
      }
    }
  }

  // Internal link audit
  const hrefs = [
    ...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["'](\/[^"'#?]*)(?:[#?][^"']*)?["'][^>]*>/gi),
  ].map((m) => m[1]);
  for (const href of hrefs) {
    const isRoute = validRoutes.has(href);
    if (!isRoute && !href.startsWith("/assets/")) {
      const publicCandidate = resolve(dist, href.replace(/^\//, ""));
      if (!(await fileExists(publicCandidate))) {
        errors.push(`${route}: Broken internal link "${href}"`);
      }
    }
  }

  const hashOnlyLinks = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']#["'][^>]*>/gi)];
  if (hashOnlyLinks.length > 0) {
    errors.push(`${route}: Found ${hashOnlyLinks.length} empty href="#" anchor link(s)`);
  }

  const schemeLinksCount = new Set(hrefs.filter((h) => h.startsWith("/scheme/") && h !== route)).size;
  if (schemeMeta && schemeLinksCount < 4) {
    warnings.push(`${route}: Only ${schemeLinksCount} cross-links to other schemes`);
  }

  summary.push({
    route,
    titleLen: title ? title.length : 0,
    descLen: description.length,
    faqCount,
    schemaTypes: [...new Set(schemaTypes)].join(", "),
  });
}

// 2. Validate 404.html
const notFoundPath = resolve(dist, "404.html");
if (!(await fileExists(notFoundPath))) {
  errors.push("Missing dist/404.html");
} else {
  const notFoundHtml = await readFile(notFoundPath, "utf8");
  const robots = extractAllMeta(notFoundHtml, "name", "robots");
  const canonicals = [
    ...notFoundHtml.matchAll(/<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/gi),
  ];
  if (!robots.some((r) => r.includes("noindex") && r.includes("nofollow"))) {
    errors.push(`404.html: Expected noindex, nofollow robots tag, got ${robots}`);
  }
  if (canonicals.length > 0) {
    errors.push("404.html: Should not contain canonical tag");
  }
}

// 3. Validate sitemap.xml
const sitemapPath = resolve(dist, "sitemap.xml");
if (!(await fileExists(sitemapPath))) {
  errors.push("Missing dist/sitemap.xml");
} else {
  const sitemapXml = await readFile(sitemapPath, "utf8");
  const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  for (const route of allPrerenderedRoutes) {
    const expected =
      route === "/" ? "https://www.arthovista.com/" : `https://www.arthovista.com${route}`;
    if (!locs.includes(expected)) {
      errors.push(`sitemap.xml: Missing target URL ${expected}`);
    }
  }
  for (const loc of locs) {
    if (!loc.startsWith("https://www.arthovista.com/")) {
      errors.push(`sitemap.xml: Non-canonical domain in <loc>: ${loc}`);
    }
    if (/\/(?:login|admin|employee|resources|forgot-password|verify-otp|reset-password)\b/.test(loc)) {
      errors.push(`sitemap.xml: Excluded/redirect/noindex URL found: ${loc}`);
    }
  }
  const lastmods = [...sitemapXml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);
  for (const lm of lastmods) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lm)) {
      errors.push(`sitemap.xml: Invalid lastmod format: ${lm}`);
    }
  }
}

// 4. Validate robots.txt
const robotsPath = resolve(dist, "robots.txt");
if (!(await fileExists(robotsPath))) {
  errors.push("Missing dist/robots.txt");
} else {
  const robotsTxt = await readFile(robotsPath, "utf8");
  if (!robotsTxt.includes("Allow: /")) errors.push("robots.txt: Missing Allow: /");
  if (!robotsTxt.includes("Sitemap: https://www.arthovista.com/sitemap.xml")) {
    errors.push("robots.txt: Missing Sitemap directive");
  }
  if (/Disallow:\s*\/scheme/i.test(robotsTxt)) {
    errors.push("robots.txt: Must not block /scheme");
  }
}

// 5. Validate vercel.json security headers & trailingSlash
const vercelConfig = JSON.parse(await readFile(resolve(root, "vercel.json"), "utf8"));
if (vercelConfig.trailingSlash !== false) {
  errors.push("vercel.json: trailingSlash should be false");
}
const globalHeaders = vercelConfig.headers?.find((h) => h.source === "/(.*)")?.headers || [];
for (const key of [
  "X-Content-Type-Options",
  "X-Frame-Options",
  "Referrer-Policy",
  "Strict-Transport-Security",
]) {
  if (!globalHeaders.some((h) => h.key === key)) {
    errors.push(`vercel.json: Missing security header ${key}`);
  }
}

console.log("=== SEO VERIFICATION SUMMARY ===");
console.table(summary);

if (warnings.length) {
  console.log("\nWARNINGS:");
  for (const w of warnings) console.log(" -", w);
}

if (errors.length) {
  console.error("\nERRORS:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}

console.log(
  `\nALL SEO CHECKS PASSED (${summary.length} prerendered routes + 404.html + sitemap.xml + robots.txt + vercel.json).`
);
