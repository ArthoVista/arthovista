const siteUrl = "https://www.arthovista.com";
const canonicalOrganizationId = "https://www.arthovista.com/#organization";
const canonicalWebsiteId = "https://www.arthovista.com/#website";

export const publicSeoPages = {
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
    breadcrumbName: "NAIFF / Agri Infra Fund",
    title: "NAIFF (Agri Infra Fund): 3% Interest Subvention | ArthoVista",
    description:
      "Explore NAIFF (Agriculture Infrastructure Fund) for warehouses, cold chains and FPO projects with 3% interest subvention up to ₹2 crore.",
    canonical: `${siteUrl}/scheme/naiff`,
    image: `${siteUrl}/naiff_bg.webp`,
    imageAlt: "NAIFF National Agriculture Infrastructure Financing Facility overview",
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

export function createPageStructuredData(pageSchema, faqs = []) {
  const cleanPageSchema = { ...pageSchema };
  delete cleanPageSchema["@context"];

  const graph = [cleanPageSchema];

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
