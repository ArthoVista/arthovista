import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router-dom";
import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const vite = await createServer({
  configFile: resolve(root, "vite.config.js"),
  server: { middlewareMode: true },
  appType: "custom",
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function upsertHeadTag(html, matcher, replacement) {
  let inserted = false;
  const updated = html.replace(/<(?:meta|link)\b[^>]*>/gi, (tag) => {
    if (!matcher.test(tag)) return tag;
    if (inserted) return "";
    inserted = true;
    return replacement;
  });

  return inserted
    ? updated
    : updated.replace("</head>", `  ${replacement}\n</head>`);
}

function setMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${escapedKey}["'])[^>]*>`,
    "i"
  );
  return upsertHeadTag(
    html,
    matcher,
    `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}">`
  );
}

function removeMeta(html, attribute, key) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${escapedKey}["'])[^>]*>`,
    "gi"
  );
  return html.replace(matcher, "");
}

function setCanonical(html, canonical) {
  const matcher = /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/i;
  return canonical
    ? upsertHeadTag(
        html,
        matcher,
        `<link rel="canonical" href="${escapeHtml(canonical)}">`
      )
    : html.replace(matcher, "");
}

function updateHead(template, page, { notFound = false } = {}) {
  const title = notFound ? "Page Not Found | ArthoVista" : page.title;
  const description = notFound
    ? "The page you requested could not be found."
    : page.description;
  const canonical = notFound ? "" : page.canonical;
  const image = notFound ? "" : page.image;
  const imageAlt = notFound ? "" : page.imageAlt || title;
  const ogType = notFound ? "website" : page.type || "website";
  let html = template.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`
  );

  html = setMeta(html, "name", "description", description);
  html = setMeta(
    html,
    "name",
    "robots",
    notFound
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  );
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:type", ogType);
  html = setMeta(html, "property", "og:locale", "en_IN");
  html = setMeta(html, "property", "og:site_name", "ArthoVista");
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);

  if (notFound) {
    html = removeMeta(html, "property", "og:url");
    html = removeMeta(html, "property", "og:image");
    html = removeMeta(html, "property", "og:image:alt");
    html = removeMeta(html, "name", "twitter:image");
    html = removeMeta(html, "name", "twitter:image:alt");
  } else {
    html = setMeta(html, "property", "og:url", canonical);
    html = setMeta(html, "property", "og:image", image);
    html = setMeta(html, "property", "og:image:alt", imageAlt);
    html = setMeta(html, "name", "twitter:image", image);
    html = setMeta(html, "name", "twitter:image:alt", imageAlt);
  }
  html = setCanonical(html, canonical);

  const preloadAttrs = [
    'rel="preload"',
    'as="image"',
    `href="${escapeHtml(page.heroImage || "")}"`,
    ...(page.heroImageSrcSet
      ? [
          `imagesrcset="${escapeHtml(page.heroImageSrcSet)}"`,
          `imagesizes="${escapeHtml(page.heroImageSizes || "100vw")}"`,
        ]
      : []),
    'fetchpriority="high"',
  ].join(" ");
  const preloadTag = !notFound && page.heroImage ? `<link ${preloadAttrs}>` : "";

  const preloadMatcher = /<link\b(?=[^>]*\brel\s*=\s*["']preload["'])(?=[^>]*\bas\s*=\s*["']image["'])[^>]*>/i;
  if (preloadMatcher.test(html)) {
    html = html.replace(preloadMatcher, preloadTag);
  } else if (preloadTag) {
    html = html.replace("</head>", `  ${preloadTag}\n</head>`);
  }

  return html;
}

async function renderRoute(AppContent, Page, path, routePattern = null) {
  const pageElement = routePattern
    ? createElement(
        Routes,
        null,
        createElement(Route, {
          path: routePattern,
          element: createElement(Page),
        })
      )
    : createElement(Page);

  for (let attempt = 0; attempt < 25; attempt += 1) {
    const markup = renderToString(
      createElement(
        StrictMode,
        null,
        createElement(
          StaticRouter,
          { location: path },
          createElement(AppContent, {
            prerenderPage: pageElement,
          })
        )
      )
    );

    if (!markup.includes("<!--$!-->")) return markup;
    await new Promise((resolvePromise) => setTimeout(resolvePromise, 15));
  }

  throw new Error(`React route did not finish loading for ${path}.`);
}

try {
  const [{ AppContent }, { publicSeoPages, createBlogSeoPage }, { blogPosts }] =
    await Promise.all([
      vite.ssrLoadModule("/src/App.jsx"),
      vite.ssrLoadModule("/src/data/publicSeoPages.js"),
      vite.ssrLoadModule("/src/data/blogData.js"),
    ]);
  const template = await readFile(resolve(dist, "index.html"), "utf8");

  const routePages = [
    ["home", "/src/pages/Home.jsx"],
    ["about", "/src/pages/About.jsx"],
    ["services", "/src/pages/Services.jsx"],
    ["loans", "/src/pages/Loans.jsx"],
    ["checkEligibility", "/src/pages/CheckEligibility.jsx"],
    ["blogs", "/src/pages/Blogs.jsx"],
    ["newsletter", "/src/pages/Newsletter.jsx"],
    ["careers", "/src/pages/Careers.jsx"],
    ["contact", "/src/pages/Contact.jsx"],
    ["privacyPolicy", "/src/pages/PrivacyPolicy.jsx"],
    ["termsOfService", "/src/pages/TermsOfService.jsx"],
    ["schemes", "/src/pages/GovernmentSchemes.jsx"],
    ["cgtmse", "/src/pages/CgtmseDetails.jsx"],
    ["pmegp", "/src/pages/PmegpDetails.jsx"],
    ["mudra", "/src/pages/MudraDetails.jsx"],
    ["standUp", "/src/pages/StandUpDetails.jsx"],
    ["startupIndia", "/src/pages/StartupIndiaDetails.jsx"],
    ["pmFme", "/src/pages/PmFmeDetails.jsx"],
    ["ahidf", "/src/pages/AhidfDetails.jsx"],
    ["birac", "/src/pages/BiracDetails.jsx"],
    ["rkvyRaftaar", "/src/pages/RkvyRaftaarDetails.jsx"],
    ["naiff", "/src/pages/NaiffDetails.jsx"],
    ["cgss", "/src/pages/CgssDetails.jsx"],
  ];

  for (const [pageKey, modulePath] of routePages) {
    const page = publicSeoPages[pageKey];
    const { default: Page } = await vite.ssrLoadModule(modulePath);
    const markup = await renderRoute(AppContent, Page, page.path);
    const html = updateHead(template, page).replace(
      '<div id="root"></div>',
      `<div id="root">${markup}</div>`
    );
    const outputPath =
      page.path === "/"
        ? resolve(dist, "index.html")
        : resolve(dist, `.${page.path}`, "index.html");
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    console.log(`Prerendered ${page.path}`);
  }

  // Prerender all 30 static blog posts
  const { default: BlogPostPage } = await vite.ssrLoadModule("/src/pages/BlogPost.jsx");
  for (const post of blogPosts) {
    const page = createBlogSeoPage(post);
    const markup = await renderRoute(
      AppContent,
      BlogPostPage,
      page.path,
      "/blog/:slug"
    );
    const html = updateHead(template, page).replace(
      '<div id="root"></div>',
      `<div id="root">${markup}</div>`
    );
    const outputPath = resolve(dist, `.${page.path}`, "index.html");
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    console.log(`Prerendered ${page.path}`);
  }

  const { default: NotFound } = await vite.ssrLoadModule("/src/pages/NotFound.jsx");
  const notFoundMarkup = await renderRoute(
    AppContent,
    NotFound,
    "/__not-found__"
  );
  const notFoundHtml = updateHead(template, {}, { notFound: true }).replace(
    '<div id="root"></div>',
    `<div id="root">${notFoundMarkup}</div>`
  );
  await writeFile(resolve(dist, "404.html"), notFoundHtml);
  console.log("Generated 404.html");
} finally {
  await vite.close();
}
