const siteUrl = "https://www.arthovista.com";
const canonicalOrganizationId = "https://www.arthovista.com/#organization";
const canonicalWebsiteId = "https://www.arthovista.com/#website";
const canonicalLocalBusinessId = "https://www.arthovista.com/#localbusiness";

export const publicSeoPages = {
  home: {
    path: "/",
    breadcrumbName: "Home",
    title: "ArthoVista | MSME, Loans & Government Scheme Consultants",
    description:
      "ArthoVista helps Indian MSMEs and startups with company registration, collateral-free loans, government schemes, and compliance support. Book a consultation.",
    canonical: `${siteUrl}/`,
    image: `${siteUrl}/Artho-Hero-Buildings.webp`,
    imageAlt: "ArthoVista MSME, Startup Loans and Government Scheme Advisory",
    heroImage: "/Artho-Hero-Buildings.webp",
  },
  about: {
    path: "/about",
    breadcrumbName: "About Us",
    title: "About ArthoVista | KVIC Empanelled MSME Consultants India",
    description:
      "Learn about ArthoVista, a KVIC-empanelled MSME consultancy in Noida helping Indian startups and businesses access funding and scheme support. Talk to our team.",
    canonical: `${siteUrl}/about`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "About ArthoVista KVIC-empanelled MSME consultancy",
    heroImage: null,
  },
  services: {
    path: "/services",
    breadcrumbName: "Services",
    title: "Business Consulting & MSME Services in India | ArthoVista",
    description:
      "Explore ArthoVista's MSME services: company registration, ISO and FSSAI certifications, DPR preparation, GST compliance, and funding support. Apply today.",
    canonical: `${siteUrl}/services`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "ArthoVista Business Registration, Compliance and MSME Consulting Services",
    heroImage: null,
  },
  loans: {
    path: "/loans",
    breadcrumbName: "Business Loans",
    title: "MSME Business Loans & Funding Advisory India | ArthoVista",
    description:
      "Compare business loans, machinery finance, LAP, and collateral-free MSME funding via 25+ partner banks and NBFCs with ArthoVista. Check your loan options today.",
    canonical: `${siteUrl}/loans`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "ArthoVista Business Loans and MSME Funding Advisory",
    heroImage: null,
  },
  checkEligibility: {
    path: "/check-eligibility",
    breadcrumbName: "Check Eligibility",
    title: "MSME Scheme & Loan Eligibility Checker India | ArthoVista",
    description:
      "Check eligibility for Indian government schemes, grants, subsidies, and collateral-free MSME loans in minutes. Complete the assessment and get your report.",
    canonical: `${siteUrl}/check-eligibility`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "ArthoVista Multi-Scheme Government Funding Eligibility Checker",
    heroImage: null,
  },
  blogs: {
    path: "/blogs",
    breadcrumbName: "Knowledge Hub",
    title: "MSME Knowledge Hub: Schemes, Loans & Guides | ArthoVista",
    description:
      "Read verified guides on PMEGP, CGTMSE, PM-FME, company registration, ISO certification, GST compliance, and MSME loans across India. Explore our articles today.",
    canonical: `${siteUrl}/blogs`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "ArthoVista Knowledge Hub for MSMEs and Startups",
    heroImage: null,
  },
  newsletter: {
    path: "/newsletter",
    breadcrumbName: "Newsletter",
    title: "MSME Weekly Gazette: Subsidy & Scheme Alerts | ArthoVista",
    description:
      "Subscribe to ArthoVista's free weekly MSME Gazette for government subsidy alerts, PMEGP and CGTMSE updates, loan insights, and compliance deadlines. Join now.",
    canonical: `${siteUrl}/newsletter`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "ArthoVista Weekly MSME Gazette Newsletter",
    heroImage: null,
  },
  careers: {
    path: "/careers",
    breadcrumbName: "Careers",
    title: "Careers at ArthoVista | MSME Consulting Jobs in Noida",
    description:
      "Explore careers at ArthoVista in Noida across MSME consulting, DPR finance, compliance, and digital growth. View open roles and submit your application today.",
    canonical: `${siteUrl}/careers`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "Careers at ArthoVista Noida",
    heroImage: null,
  },
  contact: {
    path: "/contact",
    breadcrumbName: "Contact Us",
    title: "Contact ArthoVista | MSME & Scheme Consultants in Noida",
    description:
      "Contact ArthoVista in Noida for MSME consulting, PMEGP and CGTMSE scheme guidance, business loans, and DPR support. Call, WhatsApp, or book a consultation now.",
    canonical: `${siteUrl}/contact`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "Contact ArthoVista MSME Consultants in Sector 62 Noida",
    heroImage: null,
  },
  privacyPolicy: {
    path: "/privacy-policy",
    breadcrumbName: "Privacy Policy",
    title: "Privacy Policy & DPDP Data Protection | ArthoVista Legal",
    description:
      "Read ArthoVista's Privacy Policy covering data collection, DPDP Act 2023 compliance, cookies, security safeguards, and grievance redressal. Review our policies.",
    canonical: `${siteUrl}/privacy-policy`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "ArthoVista Privacy Policy",
    heroImage: null,
  },
  termsOfService: {
    path: "/terms-of-service",
    breadcrumbName: "Terms of Service",
    title: "Terms of Service & Advisory Scope | ArthoVista Legal",
    description:
      "Review ArthoVista's Terms of Service covering platform usage, independent advisory scope, fee policies, confidentiality, and legal jurisdiction in India.",
    canonical: `${siteUrl}/terms-of-service`,
    image: `${siteUrl}/logo.png`,
    imageAlt: "ArthoVista Terms of Service",
    heroImage: null,
  },
  schemes: {
    path: "/scheme",
    breadcrumbName: "Government Schemes",
    title: "Government Business Loans & MSME Schemes | ArthoVista",
    description:
      "Explore government MSME schemes and grants including PMEGP, CGTMSE, Mudra, Stand-Up India, PM-FME, AHIDF, BIRAC BIG, NAIFF, CGSS and RKVY-RAFTAAR.",
    canonical: `${siteUrl}/scheme`,
    image: `${siteUrl}/govtScheme-herobg.webp`,
    imageAlt: "Government business loan and MSME funding schemes guidance by ArthoVista",
    heroImage: null,
  },
  cgtmse: {
    path: "/scheme/cgtmse",
    breadcrumbName: "CGTMSE Scheme",
    title: "CGTMSE Scheme: Collateral-Free MSME Loans | ArthoVista",
    description:
      "Explore CGTMSE collateral-free MSME loans up to ₹10 crore, 75%–90% guarantee cover, annual guarantee fees, eligibility, documents and bank process.",
    canonical: `${siteUrl}/scheme/cgtmse`,
    image: `${siteUrl}/cgtmse_bg.webp`,
    imageAlt: "CGTMSE collateral-free MSME credit guarantee scheme overview",
    heroImage: "/cgtmse_bg.webp",
    heroImageSrcSet: "/cgtmse_bg-sm.webp 768w, /cgtmse_bg.webp 1440w",
    heroImageSrcSet: "/cgtmse_bg-sm.webp 900w, /cgtmse_bg.webp 1440w",
    heroImageSizes: "100vw",
  },
  pmegp: {
    path: "/scheme/pmegp",
    breadcrumbName: "PMEGP Scheme",
    title: "PMEGP Scheme: Loan, 15%–35% Subsidy & Guide | ArthoVista",
    description:
      "Complete PMEGP scheme guide: ₹50L manufacturing & ₹20L service limits, 15%–35% margin money subsidy, eligibility, documents and DPR assistance.",
    canonical: `${siteUrl}/scheme/pmegp`,
    image: `${siteUrl}/pmegp_bg.webp`,
    imageAlt: "PMEGP scheme loan and margin money subsidy for new micro-enterprises",
    heroImage: "/pmegp_bg.webp",
    heroImageSrcSet: "/pmegp_bg-sm.webp 768w, /pmegp_bg.webp 1440w",
    heroImageSrcSet: "/pmegp_bg-sm.webp 900w, /pmegp_bg.webp 1440w",
    heroImageSizes: "100vw",
  },
  mudra: {
    path: "/scheme/mudra",
    breadcrumbName: "Mudra Loan (PMMY)",
    title: "Mudra Loan (PMMY): Limit, Eligibility & Guide | ArthoVista",
    description:
      "Explore Pradhan Mantri Mudra Yojana (PMMY) collateral-free loans up to ₹20 lakh across Shishu, Kishore, Tarun and Tarun Plus tiers and eligibility.",
    canonical: `${siteUrl}/scheme/mudra`,
    image: `${siteUrl}/mudra_bg.webp`,
    imageAlt: "Pradhan Mantri Mudra Yojana PMMY business loan categories",
    heroImage: "/mudra_bg.webp",
    heroImageSrcSet: "/mudra_bg-sm.webp 768w, /mudra_bg.webp 1440w",
    heroImageSrcSet: "/mudra_bg-sm.webp 900w, /mudra_bg.webp 1440w",
    heroImageSizes: "100vw",
  },
  standUp: {
    path: "/scheme/stand-up",
    breadcrumbName: "Stand-Up India Scheme",
    title: "Stand-Up India Scheme: Loans for Women & SC/ST | ArthoVista",
    description:
      "Explore Stand-Up India greenfield business loans from ₹10 lakh to ₹1 crore for SC/ST and women entrepreneurs, continued through March 2031.",
    canonical: `${siteUrl}/scheme/stand-up`,
    image: `${siteUrl}/standup_bg.webp`,
    imageAlt: "Stand-Up India scheme bank loans for SC/ST and women entrepreneurs",
    heroImage: "/standup_bg.webp",
    heroImageSrcSet: "/standup_bg-sm.webp 768w, /standup_bg.webp 1440w",
    heroImageSrcSet: "/standup_bg-sm.webp 900w, /standup_bg.webp 1440w",
    heroImageSizes: "100vw",
  },
  startupIndia: {
    path: "/scheme/startup-india",
    breadcrumbName: "Startup India Seed Fund (SISFS)",
    title: "Startup India Seed Fund (SISFS): Grant & Debt | ArthoVista",
    description:
      "Understand Startup India Seed Fund (SISFS) grants up to ₹20 lakh and debt funding up to ₹50 lakh, DPIIT eligibility, incubators and cohort status.",
    canonical: `${siteUrl}/scheme/startup-india`,
    image: `${siteUrl}/startup_bg.webp`,
    imageAlt: "Startup India Seed Fund Scheme SISFS grants and early-stage funding",
    heroImage: "/startup_bg.webp",
    heroImageSrcSet: "/startup_bg-sm.webp 768w, /startup_bg.webp 1440w",
    heroImageSrcSet: "/startup_bg-sm.webp 900w, /startup_bg.webp 1440w",
    heroImageSizes: "100vw",
  },
  pmFme: {
    path: "/scheme/pm-fme",
    breadcrumbName: "PM-FME Scheme",
    title: "PM-FME Scheme: 35% Food Processing Subsidy | ArthoVista",
    description:
      "Learn about PM-FME 35% credit-linked capital subsidy up to ₹10 lakh for micro food processing units, ODOP focus, SHG seed capital and eligibility.",
    canonical: `${siteUrl}/scheme/pm-fme`,
    image: `${siteUrl}/pm-fme_bg.webp`,
    imageAlt: "PM-FME scheme capital subsidy for micro food processing enterprises",
    heroImage: "/pm-fme_bg.webp",
  },
  ahidf: {
    path: "/scheme/ahidf",
    breadcrumbName: "AHIDF Scheme",
    title: "AHIDF Scheme: 90% Loan & 3% Interest Subvention | ArthoVista",
    description:
      "Explore AHIDF financing for dairy, meat, animal feed and veterinary projects: up to 90% project loans, 3% interest subvention and eligibility.",
    canonical: `${siteUrl}/scheme/ahidf`,
    image: `${siteUrl}/ahidf_bg.webp`,
    imageAlt: "AHIDF Animal Husbandry Infrastructure Development Fund project finance",
    heroImage: "/ahidf_bg.webp",
  },
  birac: {
    path: "/scheme/birac",
    breadcrumbName: "BIRAC BIG Grant",
    title: "BIRAC BIG Grant: ₹50 Lakh Biotech Funding | ArthoVista",
    description:
      "Explore BIRAC Biotechnology Ignition Grant (BIG): up to ₹50 lakh grant-in-aid for up to 18 months to take biotech ideas to proof of concept.",
    canonical: `${siteUrl}/scheme/birac`,
    image: `${siteUrl}/birac_bg.webp`,
    imageAlt: "BIRAC Biotechnology Ignition Grant BIG proof-of-concept funding",
    heroImage: "/birac_bg.webp",
    heroImageSrcSet: "/birac_bg-sm.webp 768w, /birac_bg.webp 1440w",
    heroImageSrcSet: "/birac_bg-sm.webp 900w, /birac_bg.webp 1440w",
    heroImageSizes: "100vw",
  },
  rkvyRaftaar: {
    path: "/scheme/rkvy-raftaar",
    breadcrumbName: "RKVY-RAFTAAR Scheme",
    title: "RKVY-RAFTAAR Scheme: Agri-Startup Grant Guide | ArthoVista",
    description:
      "Explore RKVY-RAFTAAR agri-startup grants up to ₹5 lakh (pre-seed) and ₹25 lakh (seed stage) through recognized Knowledge Partners and R-ABIs.",
    canonical: `${siteUrl}/scheme/rkvy-raftaar`,
    image: `${siteUrl}/rkvy_bg.webp`,
    imageAlt: "RKVY-RAFTAAR Innovation and Agri-Entrepreneurship grant programme",
    heroImage: "/rkvy_bg.webp",
  },
  naiff: {
    path: "/scheme/naiff",
    breadcrumbName: "NAIFF Scheme",
    title: "NAIFF Scheme: Eligibility, Benefits & Funding | ArthoVista",
    description:
      "Explore NAIFF Scheme details, eligibility criteria, Agriculture Infrastructure Fund benefits, 3% interest subvention, required documents and process.",
    canonical: `${siteUrl}/scheme/naiff`,
    image: `${siteUrl}/naiff_bg.webp`,
    imageAlt:
      "NAIFF Scheme and Agriculture Infrastructure Fund financing support",
    heroImage: "/naiff_bg.webp",
    heroImageSrcSet: "/naiff_bg-sm.webp 768w, /naiff_bg.webp 1440w",
    heroImageSrcSet: "/naiff_bg-sm.webp 900w, /naiff_bg.webp 1440w",
    heroImageSizes: "100vw",
  },
  cgss: {
    path: "/scheme/cgss",
    breadcrumbName: "CGSS Scheme",
    title: "CGSS Scheme: Startup Credit Guarantee up to ₹20 Cr | ArthoVista",
    description:
      "Understand CGSS collateral-free debt guarantee for DPIIT-recognised startups: 75%–85% coverage up to ₹20 crore via Member Institutions.",
    canonical: `${siteUrl}/scheme/cgss`,
    image: `${siteUrl}/cgss_bg.webp`,
    imageAlt: "CGSS Credit Guarantee Scheme for DPIIT-recognised startups",
    heroImage: "/cgss_bg.webp",
  },
};

export function createSchemeWebPageSchema(seoPage) {
  return {
    "@type": "WebPage",
    "@id": `${seoPage.canonical}#webpage`,
    name: seoPage.title,
    description: seoPage.description,
    url: seoPage.canonical,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": canonicalWebsiteId,
    },
    about: {
      "@id": canonicalOrganizationId,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: seoPage.image,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      "@id": `${seoPage.canonical}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Government Schemes",
          item: `${siteUrl}/scheme`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: seoPage.breadcrumbName || seoPage.title,
          item: seoPage.canonical,
        },
      ],
    },
  };
}

export function createLocalBusinessSchema() {
  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": canonicalLocalBusinessId,
    name: "ArthoVista",
    url: `${siteUrl}/`,
    image: `${siteUrl}/logo.png`,
    logo: `${siteUrl}/logo.png`,
    telephone: "+91 93190 13789",
    email: "support@arthovista.com",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Logix Cyber Park, Sector 62",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201309",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.6129,
      longitude: 77.3679,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "18:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    parentOrganization: {
      "@id": canonicalOrganizationId,
    },
  };
}

export function createSimpleWebPageSchema(
  seoPage,
  { pageType = "WebPage", includeBreadcrumb = true, extraNodes = [] } = {}
) {
  const breadcrumbItems =
    seoPage.path === "/"
      ? [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: seoPage.breadcrumbName || seoPage.title,
            item: seoPage.canonical,
          },
        ];

  return {
    "@type": pageType,
    "@id": `${seoPage.canonical}#webpage`,
    name: seoPage.title,
    description: seoPage.description,
    url: seoPage.canonical,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": canonicalWebsiteId,
    },
    about: {
      "@id": canonicalOrganizationId,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: seoPage.image,
    },
    ...(includeBreadcrumb
      ? {
          breadcrumb: {
            "@type": "BreadcrumbList",
            "@id": `${seoPage.canonical}#breadcrumb`,
            itemListElement: breadcrumbItems,
          },
        }
      : {}),
    ...(extraNodes.length > 0 ? { mainEntity: extraNodes } : {}),
  };
}

function trimAtWordBoundary(text, maxLength) {
  const normalized = String(text || "").replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const base = lastSpace > Math.floor(maxLength * 0.55) ? sliced.slice(0, lastSpace) : sliced;
  return `${base.replace(/[,:;.\-–—]+$/, "").trim()}.`;
}

export function formatBlogSeoTitle(rawTitle) {
  const clean = String(rawTitle || "").replace(/\s+/g, " ").trim();
  if (!clean) return "MSME Business Guide | ArthoVista";
  const withBrand = `${clean} | ArthoVista`;
  if (withBrand.length <= 60) return withBrand;

  const shortHead = clean.split(":")[0].trim();
  const shortWithBrand = `${shortHead} | ArthoVista`;
  if (shortWithBrand.length >= 42 && shortWithBrand.length <= 60) {
    return shortWithBrand;
  }

  const maxTopicLen = 60 - " | ArthoVista".length;
  const source = shortWithBrand.length < 42 ? clean : shortHead;
  const truncated = source.slice(0, maxTopicLen);
  const lastSpace = truncated.lastIndexOf(" ");
  const topic = lastSpace > 18 ? truncated.slice(0, lastSpace) : truncated;
  return `${topic.replace(/[,:;.\-–—]+$/, "").trim()} | ArthoVista`;
}

export function formatBlogSeoDescription(metaDescription, excerpt) {
  return trimAtWordBoundary(metaDescription || excerpt || "", 160);
}

const MONTH_MAP = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

export function toIsoDate(dateStr, fallback = "2026-08-21") {
  if (!dateStr) return fallback;
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const match = String(dateStr).match(/^([A-Za-z]{3,9})\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) return fallback;
  const month = MONTH_MAP[match[1].slice(0, 3).toLowerCase()];
  if (!month) return fallback;
  const day = match[2].padStart(2, "0");
  return `${match[3]}-${month}-${day}`;
}

export function createBlogSeoPage(post) {
  const path = `/blog/${post.slug}`;
  const canonical = `${siteUrl}${path}`;
  return {
    path,
    breadcrumbName: post.title,
    title: formatBlogSeoTitle(post.title),
    description: formatBlogSeoDescription(post.metaDescription, post.excerpt),
    canonical,
    image: `${siteUrl}/logo.png`,
    imageAlt: post.title,
    heroImage: null,
    type: "article",
  };
}

export function createBlogStructuredData(post, seoPage) {
  const isoDate = toIsoDate(post.date);
  const pageSchema = {
    "@type": "WebPage",
    "@id": `${seoPage.canonical}#webpage`,
    name: seoPage.title,
    description: seoPage.description,
    url: seoPage.canonical,
    inLanguage: "en-IN",
    isPartOf: { "@id": canonicalWebsiteId },
    breadcrumb: {
      "@type": "BreadcrumbList",
      "@id": `${seoPage.canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Knowledge Hub", item: `${siteUrl}/blogs` },
        { "@type": "ListItem", position: 3, name: post.title, item: seoPage.canonical },
      ],
    },
  };

  const articleSchema = {
    "@type": "BlogPosting",
    "@id": `${seoPage.canonical}#article`,
    mainEntityOfPage: { "@id": `${seoPage.canonical}#webpage` },
    headline: post.title,
    description: seoPage.description,
    datePublished: isoDate,
    dateModified: isoDate,
    inLanguage: "en-IN",
    articleSection: post.category,
    keywords: Array.isArray(post.keywords) ? post.keywords.join(", ") : undefined,
    image: {
      "@type": "ImageObject",
      url: seoPage.image,
    },
    author: {
      "@type": "Organization",
      name: post.author || "ArthoVista Advisory Team",
      url: `${siteUrl}/about`,
    },
    publisher: {
      "@id": canonicalOrganizationId,
    },
  };

  const graph = [pageSchema, articleSchema];
  if (Array.isArray(post.faqs) && post.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${seoPage.canonical}#faq`,
      mainEntity: post.faqs.map(({ q, a, question, answer }) => ({
        "@type": "Question",
        name: question || q,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer || a,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function createPageStructuredData(pageSchema, faqs = [], extraNodes = []) {
  const cleanPageSchema = { ...pageSchema };
  delete cleanPageSchema["@context"];

  const graph = [cleanPageSchema, ...extraNodes];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      ...(cleanPageSchema.url ? { "@id": `${cleanPageSchema.url}#faq` } : {}),
      mainEntity: faqs.map(({ question, answer, q, a }) => ({
        "@type": "Question",
        name: question || q,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer || a,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
