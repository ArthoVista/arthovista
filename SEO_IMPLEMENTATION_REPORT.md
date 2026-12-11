# ArthoVista — Complete On-Page & Technical SEO Implementation Report

**Website:** `https://www.arthovista.com`  
**Date:** December 10, 2026  
**Scope:** On-page, content, structured data, internal linking, image SEO, performance, and technical SEO optimization across all 11 government scheme landing pages (plus `/government-schemes`, `sitemap.xml`, `robots.txt`, `server.mjs`, `vercel.json`, and `index.html`).

---

## 1. All 11 Target Pages Audited & Optimized

1. `https://www.arthovista.com/government-schemes/pmegp` — `src/pages/PmegpDetails.jsx`
2. `https://www.arthovista.com/government-schemes/cgtmse` — `src/pages/CgtmseDetails.jsx`
3. `https://www.arthovista.com/government-schemes/ahidf` — `src/pages/AhidfDetails.jsx`
4. `https://www.arthovista.com/government-schemes/mudra` — `src/pages/MudraDetails.jsx`
5. `https://www.arthovista.com/government-schemes/startup-india` — `src/pages/StartupIndiaDetails.jsx`
6. `https://www.arthovista.com/government-schemes/stand-up` — `src/pages/StandUpDetails.jsx`
7. `https://www.arthovista.com/government-schemes/pm-fme` — `src/pages/PmFmeDetails.jsx`
8. `https://www.arthovista.com/government-schemes/birac` — `src/pages/BiracDetails.jsx`
9. `https://www.arthovista.com/government-schemes/naiff` — `src/pages/NaiffDetails.jsx`
10. `https://www.arthovista.com/government-schemes/cgss` — `src/pages/CgssDetails.jsx`
11. `https://www.arthovista.com/government-schemes/rkvy-raftaar` — `src/pages/RkvyRaftaarDetails.jsx`

Supporting hub & infrastructure files updated:
- `index.html`, `src/index.css`
- `src/data/publicSeoPages.js`, `src/data/schemeSeoGuides.js`
- `src/hooks/useDocumentMetadata.js`, `src/components/SchemeGuideSection.jsx`
- `src/pages/GovernmentSchemes.jsx`, `src/pages/BlogPost.jsx`, `src/components/Footer.jsx`
- `scripts/prerender-seo.mjs`, `scripts/verify-seo.mjs`
- `public/sitemap.xml`, `public/robots.txt`, `server.mjs`, `vercel.json`

---

## 2. SEO Titles, Meta Descriptions & Canonical URLs

| # | URL | SEO Title | Meta Description (Char Count) | Canonical URL |
|---|---|---|---|---|
| 1 | `/government-schemes/pmegp` | `PMEGP Scheme: Loan, 15%–35% Subsidy & Guide | ArthoVista` | Complete PMEGP scheme guide: ₹50L manufacturing & ₹20L service limits, 15%–35% margin money subsidy, eligibility, documents and DPR assistance. (147) | `https://www.arthovista.com/government-schemes/pmegp` |
| 2 | `/government-schemes/cgtmse` | `CGTMSE Scheme: Collateral-Free MSME Loans | ArthoVista` | Explore CGTMSE collateral-free MSME loans up to ₹10 crore, 75%–90% guarantee cover, annual guarantee fees, eligibility, documents and bank process. (147) | `https://www.arthovista.com/government-schemes/cgtmse` |
| 3 | `/government-schemes/ahidf` | `AHIDF Scheme: 90% Loan & 3% Interest Subvention | ArthoVista` | Explore AHIDF financing for dairy, meat, animal feed and veterinary projects: up to 90% project loans, 3% interest subvention and eligibility. (142) | `https://www.arthovista.com/government-schemes/ahidf` |
| 4 | `/government-schemes/mudra` | `Mudra Loan (PMMY): Limit, Eligibility & Guide | ArthoVista` | Explore Pradhan Mantri Mudra Yojana (PMMY) collateral-free loans up to ₹20 lakh across Shishu, Kishore, Tarun and Tarun Plus tiers and eligibility. (147) | `https://www.arthovista.com/government-schemes/mudra` |
| 5 | `/government-schemes/startup-india` | `Startup India Seed Fund (SISFS): Grant & Debt | ArthoVista` | Understand Startup India Seed Fund (SISFS) grants up to ₹20 lakh and debt funding up to ₹50 lakh, DPIIT eligibility, incubators and cohort status. (146) | `https://www.arthovista.com/government-schemes/startup-india` |
| 6 | `/government-schemes/stand-up` | `Stand-Up India Scheme: Loans for Women & SC/ST | ArthoVista` | Explore Stand-Up India greenfield business loans from ₹10 lakh to ₹1 crore for SC/ST and women entrepreneurs, continued through March 2031. (139) | `https://www.arthovista.com/government-schemes/stand-up` |
| 7 | `/government-schemes/pm-fme` | `PM-FME Scheme: 35% Food Processing Subsidy | ArthoVista` | Learn about PM-FME 35% credit-linked capital subsidy up to ₹10 lakh for micro food processing units, ODOP focus, SHG seed capital and eligibility. (146) | `https://www.arthovista.com/government-schemes/pm-fme` |
| 8 | `/government-schemes/birac` | `BIRAC BIG Grant: ₹50 Lakh Biotech Funding | ArthoVista` | Explore BIRAC Biotechnology Ignition Grant (BIG): up to ₹50 lakh grant-in-aid for up to 18 months to take biotech ideas to proof of concept. (140) | `https://www.arthovista.com/government-schemes/birac` |
| 9 | `/government-schemes/naiff` | `NAIFF (Agri Infra Fund): 3% Interest Subvention | ArthoVista` | Explore NAIFF (Agriculture Infrastructure Fund) for warehouses, cold chains and FPO projects with 3% interest subvention up to ₹2 crore. (136) | `https://www.arthovista.com/government-schemes/naiff` |
| 10 | `/government-schemes/cgss` | `CGSS Scheme: Startup Credit Guarantee up to ₹20 Cr | ArthoVista` | Understand CGSS collateral-free debt guarantee for DPIIT-recognised startups: 75%–85% coverage up to ₹20 crore via Member Institutions. (135) | `https://www.arthovista.com/government-schemes/cgss` |
| 11 | `/government-schemes/rkvy-raftaar` | `RKVY-RAFTAAR Scheme: Agri-Startup Grant Guide | ArthoVista` | Explore RKVY-RAFTAAR agri-startup grants up to ₹5 lakh (pre-seed) and ₹25 lakh (seed stage) through recognized Knowledge Partners and R-ABIs. (141) | `https://www.arthovista.com/government-schemes/rkvy-raftaar` |

---

## 3. Primary & Secondary Keywords Summary

Full keyword strategies (including long-tail queries and search intent) are documented in [`SEO_KEYWORD_MAPPING.md`](./SEO_KEYWORD_MAPPING.md).

- **PMEGP:** Primary: `PMEGP Scheme` | Secondary: `PMEGP Loan`, `PMEGP Subsidy`, `PMEGP Eligibility`, `PMEGP Online Apply`, `PMEGP Project Report`, `PMEGP Loan Amount`, `PMEGP Margin Money`
- **CGTMSE:** Primary: `CGTMSE Scheme` | Secondary: `CGTMSE Loan`, `CGTMSE Credit Guarantee`, `CGTMSE Loan Limit 10 Crore`, `CGTMSE Eligibility`, `CGTMSE Annual Guarantee Fee`, `Collateral-Free MSME Loan`, `CGTMSE Coverage Percentage`
- **AHIDF:** Primary: `AHIDF Scheme` | Secondary: `Animal Husbandry Infrastructure Development Fund`, `AHIDF Loan`, `AHIDF 3% Interest Subvention`, `AHIDF Dairy Processing Loan`, `AHIDF Eligibility`, `AHIDF Project Report`, `AHIDF Margin Money`
- **Mudra (PMMY):** Primary: `Mudra Loan Scheme` | Secondary: `PMMY Loan`, `Mudra Loan Eligibility`, `Mudra Shishu Kishore Tarun`, `Mudra Tarun Plus 20 Lakh`, `Collateral-Free Mudra Loan`, `Mudra Loan Documents`, `Mudra Loan Application`
- **Startup India (SISFS):** Primary: `Startup India Seed Fund Scheme` | Secondary: `SISFS Grant`, `Startup India Funding`, `DPIIT Startup Recognition`, `20 Lakh Startup Grant`, `50 Lakh Convertible Debt`, `SISFS Eligibility`, `Section 80-IAC Tax Exemption`
- **Stand-Up India:** Primary: `Stand-Up India Scheme` | Secondary: `Stand-Up India Loan`, `Stand-Up India Women Entrepreneurs`, `SC ST Business Loan`, `Greenfield Enterprise Loan`, `Stand-Up India 1 Crore Loan`, `Stand-Up India Eligibility`, `Stand-Up India 2031`
- **PM-FME:** Primary: `PM-FME Scheme` | Secondary: `PMFME Subsidy`, `Food Processing Subsidy 35%`, `PMFME Eligibility`, `ODOP Food Processing`, `PMFME SHG Seed Capital`, `PMFME Loan Documents`, `MoFPI Micro Food Processing`
- **BIRAC BIG:** Primary: `BIRAC BIG Grant` | Secondary: `Biotechnology Ignition Grant`, `BIRAC Funding`, `50 Lakh Biotech Grant`, `BIRAC BIG Eligibility`, `BioIncubator Proof of Concept`, `Non-Dilutive Biotech Grant`, `BIRAC BIG Call`
- **NAIFF (AIF):** Primary: `NAIFF Scheme` | Secondary: `Agriculture Infrastructure Fund`, `AIF 3% Interest Subvention`, `Warehouse and Cold Storage Loan`, `NAIFF Eligibility`, `AIF CGTMSE Coverage`, `Post-Harvest Infrastructure Loan`, `NAIFF 2 Crore Limit`
- **CGSS:** Primary: `CGSS Scheme` | Secondary: `Credit Guarantee Scheme for Startups`, `CGSS 20 Crore Cover`, `Collateral-Free Startup Debt`, `CGSS Eligibility`, `NCGTC Startup Guarantee`, `DPIIT Startup Debt`, `CGSS Member Institutions`
- **RKVY-RAFTAAR:** Primary: `RKVY-RAFTAAR Scheme` | Secondary: `RKVY RAFTAAR Agri Startup Grant`, `25 Lakh Agri Startup Grant`, `5 Lakh Pre-Seed Agri Grant`, `R-ABI Agribusiness Incubator`, `RKVY RAFTAAR Eligibility`, `Agri-Entrepreneurship Grant`, `Knowledge Partner RKVY`

---

## 4. H1 & Heading Hierarchy

Every scheme page enforces a single primary `<h1>` containing the scheme name, followed by `<h2>` section headings and `<h3>` subsection/FAQ headings:

- **PMEGP:** `Start Your Business with PMEGP Scheme Support` -> `<h2>` (`Understand PMEGP support`, `Your Journey to Business Funding`, `PMEGP Loan, Subsidy, Eligibility & Application Guide`, `Interested in PMEGP ?`, `Frequently asked questions`) -> `<h3>` subsections & FAQ questions (6 FAQs)
- **CGTMSE:** `CGTMSE Scheme: Grow Your Business, Not Your Collateral.` -> `<h2>` -> `<h3>` (6 FAQs)
- **AHIDF:** `AHIDF Scheme: Build Animal Husbandry Infrastructure` -> `<h2>` -> `<h3>` (6 FAQs)
- **Mudra:** `Fuel Your Business Growth with MUDRA Loans` -> `<h2>` -> `<h3>` (6 FAQs)
- **Startup India:** `Startup India Seed Fund Scheme (SISFS) for Early-Stage Startups` -> `<h2>` -> `<h3>` (6 FAQs)
- **Stand-Up India:** `Stand-Up India Scheme for Women & SC/ST Entrepreneurs` -> `<h2>` -> `<h3>` (8 FAQs)
- **PM-FME:** `Grow Your Food Processing Business with PM-FME Scheme` -> `<h2>` -> `<h3>` (6 FAQs)
- **BIRAC BIG:** `BIRAC BIG Grant: Move Your Biotech Idea Toward Proof of Concept` -> `<h2>` -> `<h3>` (6 FAQs)
- **NAIFF:** `Build Agriculture Infrastructure with NAIFF Scheme` -> `<h2>` -> `<h3>` (6 FAQs)
- **CGSS:** `CGSS Scheme: Collateral-Free Debt for DPIIT-Recognised Startups` -> `<h2>` -> `<h3>` (6 FAQs)
- **RKVY-RAFTAAR:** `RKVY-RAFTAAR Scheme: Agri-Innovation From Idea to Impact` -> `<h2>` -> `<h3>` (6 FAQs)

---

## 5. Structured Data / Schema Markup Implemented

- **Base Document (`index.html`):**
  - `Organization` (`https://www.arthovista.com/#organization`) with Noida address, phone, email, and `ContactPoint`
  - `WebSite` (`https://www.arthovista.com/#website`) with `inLanguage: "en-IN"` and publisher reference
- **All 11 Scheme Detail Pages:**
  - `WebPage` (`@id: "<canonical>#webpage"`, `inLanguage: "en-IN"`, `isPartOf`, `about`, `primaryImageOfPage`)
  - `BreadcrumbList` with 3 levels: `Home` -> `Government Schemes` -> `<Scheme>`
  - `FAQPage` (`@id: "<canonical>#faq"`) matching all 6–8 visible Q&As on each page
- **Scheme Listing Page (`/government-schemes`):**
  - `CollectionPage` + `ItemList` covering all 11 schemes + `FAQPage` (5 Q&As)

---

## 6. Internal Linking & Content Optimization

- Created `src/components/SchemeGuideSection.jsx` and `src/data/schemeSeoGuides.js` delivering unique, verified 12-section guides for all 11 schemes: Introduction, Scheme Objectives, Key Benefits, Loan Amount & Financial Assistance, Subsidy/Guarantee Details, Eligibility Criteria, Required Documents, Application Process, Bank & Authority Approval Process, Important Conditions (with official `.gov.in` / `.nic.in` / `.in` source link and non-government advisory disclaimer), How ArthoVista Can Help, and Related Links.
- Added cross-links on every scheme page to 4 related schemes and 4 related internal pages (`/loans`, `/services`, `/check-eligibility`, `/contact`, and relevant `/blog/...` articles).
- Added a crawlable **Complete Directory of Government Scheme Guides** on `/government-schemes` linking all 11 schemes in initial HTML regardless of the "View More Schemes" toggle state.
- Added a **Government Funding Schemes** link strip in `src/components/Footer.jsx` linking all 11 scheme pages sitewide.
- Added contextual scheme links in `src/pages/BlogPost.jsx` sidebar for scheme-related articles.

---

## 7. Technical Issues Discovered & Fixed

| # | Issue Discovered | Fix Implemented |
|---|---|---|
| 1 | **Broken image reference on Stand-Up India:** `publicSeoPages.js` referenced `/standup2_bg.webp` which did not exist in `public/` (`standup_bg.webp` exists). | Updated `publicSeoPages.js` to `/standup_bg.webp`. |
| 2 | **Generic/mismatched OG & hero preload images:** `ahidf`, `naiff`, and `rkvyRaftaar` used `/logo.png` with `heroImage: null`; `cgss` used `/startup_bg.webp` instead of `/cgss_bg.webp`; `NaiffDetails.jsx` omitted `heroImage`. | Mapped each scheme to its actual `.webp` hero image (`/ahidf_bg.webp`, `/naiff_bg.webp`, `/rkvy_bg.webp`, `/cgss_bg.webp`) and passed `heroImage` + `imageAlt` consistently. |
| 3 | **Missing scheme names in H1:** 6 detail pages (`CGTMSE`, `Startup India`, `AHIDF`, `BIRAC BIG`, `CGSS`, `RKVY-RAFTAAR`) lacked the scheme name in `<h1>`. | Updated all H1 headings to naturally include the exact scheme name. |
| 4 | **Incomplete `server.mjs` routes & `vercel.json`:** `server.mjs` `knownAppRoutes` omitted `ahidf`, `birac`, `rkvy-raftaar`, `naiff`, `cgss`, and `careers`; `vercel.json` omitted `/careers`. | Updated `server.mjs` regex and `vercel.json` rewrites to include all 11 scheme routes and `/careers`. |
| 5 | **Duplicate data & missing items in `GovernmentSchemes.jsx`:** Duplicate `BIRAC - BIG` object, duplicate `features` property keys on 6 scheme objects, and only 7 items in `ItemList` JSON-LD. | Removed duplicate `BIRAC - BIG` and duplicate `features` keys; updated `ItemList` to all 11 schemes; added crawlable directory links. |
| 6 | **Hero background images lacked `<img>` SEO attributes:** Hero sections used CSS `backgroundImage` only (no `alt`, `width`, `height`, or `fetchPriority`). | Added semantic `<img src="..." alt="..." width={1600} height={900} fetchPriority="high" decoding="sync">` layers behind hero overlays. |
| 7 | **Render-blocking `@import` font CSS & React SSR warning:** `src/index.css` imported Google Fonts via `@import`; `RkvyRaftaarDetails.jsx` had `class='highlight'` causing SSR warning. | Moved Google Fonts to `<link rel="preconnect">` + `<link rel="stylesheet">` in `index.html`; fixed `className="highlight"` in `RkvyRaftaarDetails.jsx`. |
| 8 | **Schema hygiene & breadcrumbs:** Redundant `@context` inside `@graph` items on 5 pages; 2-level breadcrumbs missing Home; inconsistent `og:locale` and `og:image:alt`. | Normalized via `createSchemeWebPageSchema` and `createPageStructuredData`; added `og:locale="en_IN"`, `og:image:alt`, and `twitter:image:alt` in both `useDocumentMetadata.js` and `prerender-seo.mjs`. |
| 9 | **Insufficient FAQ coverage & incomplete sitemap:** `PMEGP`, `CGTMSE`, and `Mudra` had only 4 FAQs; `sitemap.xml` lacked `/blogs`, `/newsletter`, `/check-eligibility`, `/careers` and had older `lastmod` dates. | Expanded FAQs to 6–8 verified Q&As per page matching `FAQPage` JSON-LD; updated `public/sitemap.xml` (`lastmod` `2026-12-10`) and `public/robots.txt` (`Disallow: /api/`). |

---

## 8. Build, Lint & Automated Validation Results

- **Production Build & Prerender (`npm run build`):** Passed (exit code `0`). Built client bundle via Vite v8.1.3 in 5.55s and prerendered `/government-schemes`, all 11 scheme pages under `dist/government-schemes/*/index.html`, and `dist/404.html` with zero React SSR warnings.
- **Automated SEO Verification (`node scripts/verify-seo.mjs`):** Passed (`VERIFY_EXIT=0`). Verified across all 12 prerendered routes + `404.html` + `sitemap.xml` + `robots.txt`:
  - Unique `<title>`, `<meta name="description">`, and `<link rel="canonical">` on every page
  - Valid `og:*` and `twitter:*` tags and verified `og:image` + preloaded hero `.webp` files exist in `dist/`
  - Valid JSON-LD (`Organization`, `WebSite`, `WebPage` / `CollectionPage`, 3-level `BreadcrumbList`, and `FAQPage` with 6–8 questions per detail page)
  - Exactly 1 `<h1>` per page containing the scheme name, proper `<h2>`/`<h3>` hierarchy, hero `<img>` attributes without `loading="lazy"`, and zero broken internal links
  - `404.html` verified with `noindex, nofollow` and no canonical link
- **Linter (`npm run lint` / `oxlint`):** Passed with `0` errors across 161 files (`LINT_EXIT=0`). (102 pre-existing warnings remain in unrelated files such as `Loans.jsx`, `Admin*.jsx`, `server/routes/*.js`).
- **Node Syntax Checks (`node --check`):** Passed (`SYNTAX_EXIT=0`) on `server.mjs`, `scripts/prerender-seo.mjs`, `scripts/verify-seo.mjs`, `src/data/publicSeoPages.js`, and `src/data/schemeSeoGuides.js`.

---

## 9. Remaining Manual Tasks & Recommendations

1. **Image Compression for Core Web Vitals:** Some existing hero `.webp` files in `public/` remain relatively heavy (`public/naiff_bg.webp` is ~1.0 MB, `public/cgtmse_bg.webp` is ~548 KB, `public/mudra_bg.webp` is ~534 KB, `public/standup_bg.webp` is ~468 KB). Re-compressing these assets to ~80–150 KB (e.g., via Squoosh / `cwebp`) will further improve LCP on mobile connections.
2. **Prerendering Non-Scheme Public Pages:** Currently `scripts/prerender-seo.mjs` prerenders `/government-schemes` and the 11 scheme pages. Homepage (`/`), `/services`, `/loans`, `/blogs`, `/about`, and `/contact` still rely on `index.html` + client-side `useDocumentMetadata`; consider extending `prerender-seo.mjs` to those public routes if server-rendered HTML is desired sitewide.
3. **Production Deployment Verification:** After deploying to Vercel or Node (`server.mjs`), verify live HTTP status codes (200 for all 11 scheme URLs, 404 status with `404.html` body for unknown URLs), validate URLs in Google Search Console URL Inspection & Rich Results Test, and submit `https://www.arthovista.com/sitemap.xml` in Google Search Console.
4. **Periodic Policy Review:** Periodically review official ministry portals (KVIC, CGTMSE, DAHD, MUDRA, Startup India SISFS, Stand-Up Mitra, MoFPI, BIRAC, AIF, NCGTC, RKVY-RAFTAAR) for updated loan ceilings, call windows, and extension dates, and update `lastmod` in `public/sitemap.xml` only when page content changes.
