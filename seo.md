# SEO Work on Scheme Landing Pages

This document records the SEO and related delivery work completed for ArthoVista's government-scheme listing and detail pages. The public routes covered are:

- `/government-schemes`
- `/government-schemes/cgtmse`
- `/government-schemes/pmegp`
- `/government-schemes/mudra`
- `/government-schemes/stand-up`
- `/government-schemes/startup-india`
- `/government-schemes/pm-fme`
- `/government-schemes/ahidf`
- `/government-schemes/birac`
- `/government-schemes/rkvy-raftaar`

## Page Metadata

Route-specific metadata is centralized in [`src/data/publicSeoPages.js`](./src/data/publicSeoPages.js). Each route has a distinct title, description, canonical URL, social preview image, and—where applicable—hero image.

| Route | Page title |
| --- | --- |
| `/government-schemes` | Government Business Loans & MSME Schemes \| ArthoVista |
| `/government-schemes/cgtmse` | CGTMSE Loan Scheme for Collateral-Free Credit \| ArthoVista |
| `/government-schemes/pmegp` | PMEGP Scheme & Subsidy for New Businesses \| ArthoVista |
| `/government-schemes/mudra` | Mudra Loan Scheme (PMMY) for Small Businesses \| ArthoVista |
| `/government-schemes/stand-up` | Stand-Up India Scheme for Women Entrepreneurs \| ArthoVista |
| `/government-schemes/startup-india` | Startup India Seed Fund (SISFS) Scheme \| ArthoVista |
| `/government-schemes/pm-fme` | PMFME Scheme & Food Processing Subsidy \| ArthoVista |
| `/government-schemes/ahidf` | AHIDF Scheme: Up to 90% Project Finance \| ArthoVista |
| `/government-schemes/birac` | BIRAC BIG Grant: Up to ₹50 Lakh for Biotech Innovation \| ArthoVista |
| `/government-schemes/rkvy-raftaar` | RKVY-RAFTAAR Grant: Up to ₹25 Lakh for Agri-Startups \| ArthoVista |

The shared [`useDocumentMetadata`](./src/hooks/useDocumentMetadata.js) hook updates metadata during client-side navigation and removes duplicate tags. It manages:

- Page title and meta description
- Canonical URL
- Robots directive
- Open Graph title, description, URL, type, site name, image, and image alt text
- Twitter/X card, title, description, and image
- A high-priority preload for the route's hero image

The base [`index.html`](./index.html) also includes default metadata and Organization and WebSite JSON-LD for ArthoVista.

## Prerendered HTML and Route Delivery

The scheme pages are prerendered at build time by [`scripts/prerender-seo.mjs`](./scripts/prerender-seo.mjs). This places route-specific metadata and page content in the initial HTML instead of relying solely on client-side JavaScript.

The regular browser app keeps its route components lazy-loaded. A prerender-only page input and `StaticRouter` are used by the build script to render the selected page without changing the client routing model. The client hydrates the prerendered root when it contains server-rendered markup.

The prerender build generates:

- An HTML file for the scheme listing and each of the eleven scheme detail routes
- A `dist/404.html` page with `noindex, nofollow` and no canonical URL

[`vercel.json`](./vercel.json) has explicit rewrites for the prerendered scheme HTML and caching headers. [`server.mjs`](./server.mjs) serves static files as streams, supports gzip/Brotli for compressible responses, applies cache policies, returns 404 for missing assets, and uses the generated 404 page for unknown paths.

## Structured Data

JSON-LD is included in the prerendered page content:

- The scheme listing uses `CollectionPage` and `ItemList`.
- Scheme detail pages use `WebPage` and `BreadcrumbList`.
- The listing and detail pages include `FAQPage` data based on the FAQs displayed on the page.
- Organization and WebSite schemas are present in the base document.

FAQ structured data is generated through [`createPageStructuredData`](./src/data/publicSeoPages.js). FAQ content is kept aligned with visible page content; structured data does not guarantee a search-result enhancement.

## Crawlability and Indexing

[`public/sitemap.xml`](./public/sitemap.xml) includes the public homepage, key site pages, the scheme listing, and all eleven scheme detail routes. The scheme routes have `lastmod` values, along with change-frequency and priority hints.

[`public/robots.txt`](./public/robots.txt):

- Allows crawling by default.
- Disallows login, password recovery, OTP, admin, and employee routes.
- Points crawlers to `https://www.arthovista.com/sitemap.xml`.

The not-found page is explicitly marked `noindex, nofollow` and omits its canonical URL.

## Content, Linking, and Accessibility

- Scheme pages use distinct titles, descriptions, headings, FAQs, and page content rather than sharing a generic metadata set.
- Visible scheme facts and application guidance were revised to avoid guaranteed approval, funding, or processing-time claims. Where scheme availability is time-sensitive, the page is presented as guidance rather than implying an open application window.
- Scheme-listing actions use enquiry wording and link to the corresponding internal detail routes.
- The RKVY-RAFTAAR detail route is intentionally not shown as a card in the government-schemes listing.
- Visible government-portal links were removed from the Mudra, Stand-Up India, and Startup India pages; internal navigation was retained.
- Listing form labels were associated with their inputs, and unsupported numeric counters were replaced with neutral labels.
- Image alt text and explicit dimensions were added where applicable; existing WebP assets are used for marketing character images, with lazy loading for non-critical images.
- Logo dimensions and alternative text were improved.

## Performance and Rendering Reliability

- Hero background images are preloaded with high fetch priority on their matching prerendered routes and updated during client navigation.
- The face-recognition library is loaded dynamically so it is not part of the initial main JavaScript bundle.
- Server rendering compatibility was addressed for authentication state and route rendering. Timeline animations were adjusted to keep initial server and client output consistent for hydration.
- The production build separates the face-recognition library from the main bundle.

## Verification

Completed checks include:

- `npm run build`, which generated prerendered HTML for all eleven scheme detail routes and `dist/404.html`.
- Targeted lint and the relevant metadata and Startup India tests.
- Checks for route titles, canonicals, descriptions, rendered H1s, hero-image preloads, JSON-LD output, and 404 noindex metadata.
- Sitemap XML, Vercel configuration, and Node syntax checks.

The latest targeted test run passed 8 tests. The production build still reports a large-chunk advisory for the dynamically loaded face-recognition library; the main JavaScript bundle is separate and substantially smaller.

## Deployment Notes

- Production behavior on Vercel has not been verified from a deployed environment. In particular, confirm that unknown URLs receive an HTTP 404 while serving the generated `404.html`.
- A production HTTP smoke test through `server.mjs` was not run because importing it also initializes the database-connected attendance application. Build output and prerendered HTML were checked instead.
- Recheck time-sensitive scheme limits, application status, and sitemap `lastmod` values when those details change.
