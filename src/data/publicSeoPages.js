const siteUrl = "https://www.arthovista.com";

export const publicSeoPages = {
  schemes: {
    path: "/government-schemes",
    title: "Government Business Loans & MSME Schemes | ArthoVista",
    description:
      "Explore government business loan schemes and MSME funding options, including PMEGP, CGTMSE, Mudra and more, with guidance from ArthoVista.",
    canonical: `${siteUrl}/government-schemes`,
    image: `${siteUrl}/logo.png`,
    heroImage: null,
  },
  cgtmse: {
    path: "/government-schemes/cgtmse",
    title: "CGTMSE Loan Scheme for Collateral-Free Credit | ArthoVista",
    description:
      "Learn how the CGTMSE loan scheme supports eligible MSMEs with collateral-free credit through participating lenders. Enquire with ArthoVista for guidance.",
    canonical: `${siteUrl}/government-schemes/cgtmse`,
    image: `${siteUrl}/cgtmse_bg.webp`,
    heroImage: "/cgtmse_bg.webp",
  },
  pmegp: {
    path: "/government-schemes/pmegp",
    title: "PMEGP Scheme & Subsidy for New Businesses | ArthoVista",
    description:
      "Explore the PMEGP scheme and subsidy for eligible new businesses. Get guidance on eligibility, project requirements and your business loan enquiry.",
    canonical: `${siteUrl}/government-schemes/pmegp`,
    image: `${siteUrl}/pmegp_bg.webp`,
    heroImage: "/pmegp_bg.webp",
  },
  mudra: {
    path: "/government-schemes/mudra",
    title: "Mudra Loan Scheme (PMMY) for Small Businesses | ArthoVista",
    description:
      "Explore the Mudra loan scheme (PMMY) for eligible small businesses. Understand loan categories and connect with ArthoVista for application guidance.",
    canonical: `${siteUrl}/government-schemes/mudra`,
    image: `${siteUrl}/mudra_bg.webp`,
    heroImage: "/mudra_bg.webp",
  },
  standUp: {
    path: "/government-schemes/stand-up",
    title: "Stand-Up India Scheme for Women Entrepreneurs | ArthoVista",
    description:
      "Understand Stand-Up India business loan support for eligible women and SC/ST entrepreneurs. Explore requirements and enquiry assistance with ArthoVista.",
    canonical: `${siteUrl}/government-schemes/stand-up`,
    image: `${siteUrl}/standup2_bg.webp`,
    heroImage: "/standup2_bg.webp",
  },
  startupIndia: {
    path: "/government-schemes/startup-india",
    title: "Startup India Seed Fund (SISFS) Scheme | ArthoVista",
    description:
      "Understand Startup India and SISFS funding options, eligibility and incubator-led selection. Get practical guidance from ArthoVista for your startup.",
    canonical: `${siteUrl}/government-schemes/startup-india`,
    image: `${siteUrl}/startup_bg.webp`,
    heroImage: "/startup_bg.webp",
  },
  pmFme: {
    path: "/government-schemes/pm-fme",
    title: "PMFME Scheme & Food Processing Subsidy | ArthoVista",
    description:
      "Learn about PMFME food processing subsidy support for eligible micro businesses. Discuss scheme requirements and your enquiry with ArthoVista.",
    canonical: `${siteUrl}/government-schemes/pm-fme`,
    image: `${siteUrl}/pm-fme_bg.webp`,
    heroImage: "/pm-fme_bg.webp",
  },
  ahidf: {
    path: "/government-schemes/ahidf",
    title: "AHIDF Scheme: Up to 90% Project Finance | ArthoVista",
    description:
      "Explore AHIDF financing for eligible animal husbandry infrastructure projects. Learn about loans up to 90% of project cost, 3% interest subvention and eligibility.",
    canonical: `${siteUrl}/government-schemes/ahidf`,
    image: `${siteUrl}/logo.png`,
    heroImage: null,
  },
  birac: {
    path: "/government-schemes/birac",
    title: "BIRAC BIG Grant: Up to ₹50 Lakh for Biotech Innovation | ArthoVista",
    description:
      "Explore BIRAC's Biotechnology Ignition Grant (BIG), offering eligible early-stage biotech projects grant-in-aid up to ₹50 lakh for up to 18 months, subject to current calls and assessment.",
    canonical: `${siteUrl}/government-schemes/birac`,
    image: `${siteUrl}/birac_bg.webp`,
    heroImage: "/birac_bg.webp",
  },
  rkvyRaftaar: {
    path: "/government-schemes/rkvy-raftaar",
    title: "RKVY-RAFTAAR Grant: Up to ₹25 Lakh for Agri-Startups | ArthoVista",
    description:
      "Explore RKVY-RAFTAAR agri-startup support, including grant-in-aid up to ₹25 lakh for selected seed-stage startups and separate idea-stage assistance, subject to programme rules and committee selection.",
    canonical: `${siteUrl}/government-schemes/rkvy-raftaar`,
    image: `${siteUrl}/logo.png`,
    heroImage: null,
  },
  naiff: {
    path: "/government-schemes/naiff",
    title: "NAIFF Scheme: 3% Interest Subvention up to ₹2 Crore | ArthoVista",
    description:
      "Explore the National Agriculture Infrastructure Financing Facility (NAIFF) for eligible post-harvest and community farming projects. Learn about 3% interest subvention up to ₹2 crore and project eligibility.",
    canonical: `${siteUrl}/government-schemes/naiff`,
    image: `${siteUrl}/logo.png`,
    heroImage: null,
  },
  cgss: {
    path: "/government-schemes/cgss",
    title: "CGSS Scheme: Collateral-Free Startup Credit up to ₹20 Crore | ArthoVista",
    description:
      "Explore the Credit Guarantee Scheme for Startups (CGSS), designed to support collateral-free debt funding for eligible DPIIT-recognised startups with guarantee cover up to ₹20 crore per borrower.",
    canonical: `${siteUrl}/government-schemes/cgss`,
    image: `${siteUrl}/startup_bg.webp`,
    heroImage: "/startup_bg.webp",
  },
};

export function createPageStructuredData(pageSchema, faqs = []) {
  const graph = [pageSchema];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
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
