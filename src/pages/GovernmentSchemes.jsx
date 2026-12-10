import { useState } from "react";
import {
  Clock, ArrowRight, CheckCircle, PhoneCall, ChevronDown
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { createPageStructuredData, publicSeoPages } from "../data/publicSeoPages";
import { useConsultation } from "../context/ConsultationContext";

const SEO_PAGE = publicSeoPages.schemes;
const pageSchema = {
  "@type": "CollectionPage",
  name: SEO_PAGE.title,
  description: SEO_PAGE.description,
  url: SEO_PAGE.canonical,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      { name: "CGTMSE Scheme", url: publicSeoPages.cgtmse.canonical },
      { name: "PMEGP Scheme", url: publicSeoPages.pmegp.canonical },
      { name: "Mudra Loan Scheme", url: publicSeoPages.mudra.canonical },
      { name: "Stand-Up India Scheme", url: publicSeoPages.standUp.canonical },
      { name: "Startup India Seed Fund Scheme", url: publicSeoPages.startupIndia.canonical },
      { name: "PMFME Scheme", url: publicSeoPages.pmFme.canonical },
      { name: "BIRAC BIG Scheme", url: publicSeoPages.birac.canonical },
    ].map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      url,
    })),
  },
};

const schemeFaqs = [
  {
    q: "Who is eligible to receive up to 35% subsidy under the PMEGP scheme?",
    a: "PMEGP supports eligible entrepreneurs establishing new micro-enterprises. Subsidy rates vary by applicant category and rural or urban location; current scheme guidelines determine the applicable conditions."
  },
  {
    q: "Is collateral or third-party guarantee required for CGTMSE loans?",
    a: "CGTMSE provides guarantee support to participating lenders for eligible credit facilities to micro and small enterprises. It does not directly provide loans or guarantee a lender's approval."
  },
  {
    q: "What is a Detailed Project Report (DPR) and why is it required for government schemes?",
    a: "A DPR describes a proposed project, its costs and financial projections. The relevant lender or scheme authority determines which project information and documents are needed for each application."
  },
  {
    q: "Can an existing business apply for subsidies under PMEGP or PM-FME?",
    a: "PMEGP is intended for eligible new micro-enterprises. PM-FME assistance may apply to eligible micro food-processing units, subject to current scheme guidelines and assessment."
  },
  {
    q: "How long does the entire scheme sanction and subsidy disbursal process take?",
    a: "Processing time varies by scheme, lender, project and application. An enquiry does not guarantee approval or a fixed processing timeline."
  },
];

const stats = [
  { value: "MSME", label: "Business advisory" },
  { value: "Scheme", label: "Funding guidance" },
  { value: "Loan", label: "Enquiry assistance" },
  { value: "Startup", label: "Business support" },
];

const schemes = [
  {
    code: "PMEGP",
    name: "Prime Minister's Employment Generation Programme",
    amount: "₹50 Lakh",
    amountLabel: "Maximum manufacturing project cost; assistance varies",
    tag: "Sub. rates vary",
    timeline: "Varies by application",
    type: "Manufacturing / Service",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
    overview: "Credit-linked subsidy scheme by MSME Ministry & KVIC to establish new micro-enterprises in manufacturing (up to ₹50 Lakh) and services (up to ₹20 Lakh) with government margin money grant.",
    subsidyDetails: [
      "General Category: 15% (Urban) / 25% (Rural) margin money subsidy",
      "Special Category (SC/ST/OBC/Women/Minorities/Ex-Servicemen): 25% (Urban) / 35% (Rural) subsidy",
      "Beneficiary Contribution: Only 10% (General) or 5% (Special category) of project cost",
      "Bank Loan Component: 90% to 95% of total project cost"
    ],
    eligibility: [
      "Any individual above 18 years of age (no upper income ceiling)",
      "At least VIII standard pass for manufacturing projects >₹10L / services >₹5L",
      "Only for new unit setups (existing running units not eligible)",
      "Self Help Groups (SHGs) and institutions registered under Societies Act"
    ],
    documents: [
      "Detailed Project Report (DPR) with 5-year financials & cash flow projections",
      "Aadhaar Card, PAN Card & Caste / Category Certificate (if applicable)",
      "Highest Educational Qualification Certificate & EDP training certificate",
      "Rent / Lease agreement or land ownership document with electricity bill"
    ],
    features: ["Government backed grant", "No collateral required", "Subsidy up to 35%", "For new enterprises"],
    guideSlug: "pmegp-loan-scheme",
    color: "from-blue-600 to-indigo-800",
    features: ["Eligible subsidy support", "Bank-linked financing", "New enterprises", "Rural and urban projects"],
    detailPath: "/government-schemes/pmegp",
  },
  {
    code: "CGTMSE",
    name: "Credit Guarantee Fund Trust for Micro and Small Enterprises",
    amount: "₹10 Crore",
    amountLabel: "Eligible credit facility limit",
    tag: "Collateral Free",
    timeline: "Varies by application",
    type: "Manufacturing / Service",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
    overview: "Trust set up by Ministry of MSME and SIDBI to provide third-party guarantee coverage up to ₹5 Crore for collateral-free credit facilities to Micro and Small enterprises.",
    subsidyDetails: [
      "Guarantee coverage up to 85% for micro-enterprises up to ₹5 Lakh",
      "Guarantee coverage up to 85% for women entrepreneurs, SC/ST, and units in NER",
      "Coverage up to 75% for all other standard MSME credit facilities up to ₹5 Crore",
      "Annual guarantee fee: Reduced to as low as 0.37% to 1.35% p.a."
    ],
    eligibility: [
      "New and existing Micro and Small Enterprises (Manufacturing & Services)",
      "Retail trade eligible up to ₹2 Crore limit",
      "Educational institutions, training institutions, and IT/ITES units",
      "Must have a valid Udyam MSME Registration"
    ],
    documents: [
      "Udyam Registration Certificate & GST Registration Certificate",
      "Bankable CMA data / Project Report showing debt service coverage ratio (DSCR)",
      "Past 2–3 years audited balance sheet & ITR (for existing units)",
      "Promoter KYC, net worth statement & business bank account statements"
    ],
    features: ["Collateral free lending", "Up to ₹5 Crore limit", "Low interest rates", "Direct credit guarantee"],
    guideSlug: "cgtmse-loan-scheme",
    color: "from-indigo-600 to-purple-800",
    features: ["Collateral-free support", "Credit guarantee", "Lender assessment", "MSME credit"],
    detailPath: "/government-schemes/cgtmse",
  },
  {
    code: "MUDRA LOAN",
    name: "Micro Units Development and Refinance Agency",
    amount: "₹20 Lakh",
    amountLabel: "Tarun Plus for eligible prior Tarun borrowers",
    tag: "PMMY Financing",
    timeline: "Varies by application",
    type: "Micro Enterprises",
    image: "https://images.unsplash.com/photo-1669881336715-5a51a78d5434?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    overview: "Pradhan Mantri Mudra Yojana (PMMY) facilitates institutional credit up to ₹20 Lakh (Tarun Plus) to non-corporate, non-farm small/micro enterprises across Shishu, Kishore, and Tarun categories.",
    subsidyDetails: [
      "Shishu: Loans up to ₹50,000 (for nascent stage micro-businesses)",
      "Kishore: Loans above ₹50,000 and up to ₹5,00,000",
      "Tarun: Loans above ₹5,00,000 and up to ₹10,00,000",
      "Tarun Plus: Enhanced limit up to ₹20 Lakh for successful past borrowers",
      "Zero collateral or third-party guarantee required"
    ],
    eligibility: [
      "Small manufacturing units, shopkeepers, artisans, fruit/vegetable vendors, small service providers",
      "Indian citizen with non-defaulter credit history",
      "Age: 18 to 65 years"
    ],
    documents: [
      "Proof of Identity (Aadhaar / Voter ID / PAN / Driving License)",
      "Proof of Residence & Business address proof",
      "Bank account statement for past 6 months",
      "Quotation of machinery/items to be purchased & trade license / Udyam"
    ],
    features: ["Quick approval in 7-15 days", "Low documentation", "Flexible repayment terms", "No collateral required"],
    guideSlug: "business-loan-india",
    color: "from-emerald-600 to-teal-800",
    features: ["Shishu, Kishore and Tarun", "Tarun Plus option", "Collateral-free loans", "Lender-set terms"],
    detailPath: "/government-schemes/mudra",
  },
  {
    code: "STAND-UP INDIA",
    name: "Stand-Up India Scheme",
    amount: "₹10 Lakh–₹1 Crore",
    amountLabel: "Loan amount, subject to lender assessment",
    tag: "SCST & Women Focused",
    timeline: "Varies by application",
    type: "New Ventures",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    overview: "Government scheme facilitating bank loans between ₹10 Lakh and ₹1 Crore to at least one SC/ST borrower and at least one woman borrower per bank branch for setting up greenfield enterprises.",
    subsidyDetails: [
      "Composite loan (Term loan + Working capital) covering up to 85% of project cost",
      "Borrower margin money: Minimum 15% (can be converged with eligible state/central subsidies)",
      "Repayment tenure: Up to 7 years with a moratorium period of up to 18 months",
      "Guaranteed through Credit Guarantee Scheme for Stand Up India (CGSUI)"
    ],
    eligibility: [
      "SC/ST and/or Woman entrepreneurs above 18 years of age",
      "Greenfield enterprise in manufacturing, services, agri-allied, or trading sector",
      "In non-individual enterprises, 51% shareholding & controlling stake must be held by SC/ST/Woman",
      "Borrower should not be in default to any bank or financial institution"
    ],
    documents: [
      "Promoter KYC, Proof of SC/ST category (if applicable) & Udyam registration",
      "Comprehensive DPR with technical feasibility and financial viability",
      "Land/premises lease or ownership documents & pollution NOC (if applicable)",
      "Proforma invoices for machinery, tools, and preliminary expenses"
    ],
    features: ["SC/ST focused funding", "Women entrepreneurs priority", "₹10L to ₹1Cr ticket size", "Greenfield project support"],
    guideSlug: "stand-up-india-scheme-2026",
    color: "from-amber-600 to-amber-800",
    features: ["SC/ST and women entrepreneurs", "Greenfield enterprises", "Bank-linked loan", "Lender assessment"],
    detailPath: "/government-schemes/stand-up",
  },
  {
    code: "STARTUP INDIA",
    name: "Startup India Seed Fund Scheme",
    amount: "₹20L Grant / ₹50L Debt",
    amountLabel: "Grant and debt support; applications closed 31 May 2026",
    tag: "DPIIT Recognised",
    timeline: "Varies by application",
    type: "Startups",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=900&q=80",
    overview: "Flagship initiative providing DPIIT recognition, Startup India Seed Fund Scheme (SISFS) grants up to ₹20L / debt up to ₹50L, 80-IAC 3-year tax exemptions, and fast-tracked patent examination.",
    subsidyDetails: [
      "Grants up to ₹20 Lakh for proof of concept, prototype development, and product trials",
      "Convertible debentures / debt-linked funding up to ₹50 Lakh for market entry and scaling",
      "100% income tax exemption under Section 80-IAC for 3 consecutive years out of 10",
      "Exemption from angel tax under Section 56(2)(viib)"
    ],
    eligibility: [
      "Incorporated as a Private Limited Company or LLP within the past 10 years",
      "Turnover not exceeding ₹100 Crore in any financial year since incorporation",
      "Working towards innovation, development or commercialization of new products/services",
      "Must have an innovative business model with high potential of employment generation or wealth creation"
    ],
    documents: [
      "Certificate of Incorporation / Registration & MoA/AoA or LLP Agreement",
      "Pitch Deck / Brief note explaining innovativeness and scalability of the product",
      "DPIIT Startup Recognition Certificate & Form 1/2 filing",
      "Prototype demo link, patent filing numbers, or website URL"
    ],
    features: ["DPIIT recognition support", "Seed funding & grants", "3-year tax holiday", "Simplified compliance"],
    guideSlug: "venture-capital-fund-india",
    color: "from-sky-600 to-blue-800",
    features: ["DPIIT recognition", "Incubator-led funding", "Grant and debt options", "Selection-based support"],
    detailPath: "/government-schemes/startup-india",
  },
  {
    code: "PM-FME",
    name: "PM Formalisation of Micro Food Processing Enterprises",
    amount: "₹10 Lakh",
    amountLabel: "Maximum subsidy per eligible individual unit",
    tag: "Capital Subsidy",
    timeline: "Varies by application",
    type: "Food Processing",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    overview: "Pradhan Mantri Formalisation of Micro Food Processing Enterprises scheme providing 35% capital subsidy (up to ₹10 Lakh) for upgradation and formalization of micro food processing units.",
    subsidyDetails: [
      "Credit-linked capital subsidy @ 35% of eligible project cost, max ₹10.00 Lakh per unit",
      "Beneficiary contribution: Minimum 10% of the project cost, with the balance being bank loan",
      "Seed capital of ₹40,000 per SHG member for working capital and small tools",
      "Support for One District One Product (ODOP) and common infrastructure up to ₹3 Crore"
    ],
    eligibility: [
      "Individual micro food processing units (bakery, spices, dairy, pickle, snacks, grains, flour mills)",
      "Farmer Producer Organizations (FPOs), Self Help Groups (SHGs), and Producer Cooperatives",
      "Existing units upgrading technology/capacity or new units under ODOP cluster",
      "Applicant age >18 years with ownership/leasehold premises"
    ],
    documents: [
      "DPR for Food Processing Unit prepared by empanelled District Resource Person (DRP)",
      "Udyam Registration & FSSAI Food License (Basic / State)",
      "Quotation of food processing machinery and equipment with GST breakdown",
      "Aadhaar, PAN, Bank passbook & electricity bill of production facility"
    ],
    features: ["35% capital cash subsidy", "Food sector specialization", "Technology & equipment upgrade", "Market branding linkage"],
    guideSlug: "pmfme-scheme-2026",
    color: "from-[#174B35] to-[#28734D]",
    features: ["35% credit-linked subsidy", "Food-sector guidance", "SHG and group support", "Common infrastructure"],
    detailPath: "/government-schemes/pm-fme",
  },
  {
    code: "BIRAC BIG",
    name: "Biotechnology Ignition Grant",
    amount: "Up to ₹50 Lakh",
    amountLabel: "Grant-in-aid for eligible biotech projects",
    tag: "Biotech Innovation",
    timeline: "Up to 18 months",
    type: "Early-stage Biotech",
    color: "from-emerald-700 to-teal-900",
    features: ["Grant-in-aid support", "Proof-of-concept focus", "Milestone-based release", "Call-based applications"],
    detailPath: "/government-schemes/birac",
  },
  {
    code: "BIRAC - BIG",
    name: "Biotechnology Ignition Grant",
    amount: "₹50 Lakh",
    tag: "Grant-in-Aid",
    timeline: "As per call",
    type: "Biotech Startups",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80",
    overview: "BIRAC's Biotechnology Ignition Grant supports innovative biotechnology ideas and early-stage startups in taking research concepts towards proof of concept and commercialisation.",
    subsidyDetails: [
      "Grant-in-aid support up to ₹50 lakh",
      "Funding support for projects with commercial potential",
      "Designed to support development up to proof of concept",
      "Project duration under the BIG scheme can be up to 18 months"
    ],
    eligibility: [
      "Innovators and startups working in biotechnology and related areas",
      "Projects should demonstrate innovation and commercial potential",
      "Applicants must meet the eligibility conditions of the relevant BIG call",
      "Incubation and entity requirements may apply depending on applicant type"
    ],
    documents: [
      "Detailed project proposal and technical concept",
      "Project budget and milestone plan",
      "Applicant or company registration details, as applicable",
      "KYC and supporting documents required under the current call"
    ],
    features: [
      "Grant support up to ₹50 lakh",
      "Biotechnology innovation",
      "Proof-of-concept funding",
      "Mentorship and incubation support"
    ],
    guideSlug: "birac-big-grant"
  },
  {
    code: "NAIFF",
    name: "National Agriculture Infrastructure Financing Facility",
    amount: "₹1 Lakh Cr",
    tag: "Infrastructure Financing",
    timeline: "Lender-led",
    type: "Agriculture Infrastructure",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    overview: "The National Agriculture Infrastructure Financing Facility is described as a single-window financing initiative aimed at supporting farm-gate and aggregation infrastructure, post-harvest management and related agricultural infrastructure.",
    subsidyDetails: [
      "Financing facility described with an overall outlay of ₹1 lakh crore",
      "Focus on farm-gate and aggregation infrastructure",
      "Supports post-harvest management infrastructure",
      "Convergence with relevant Central and State Government schemes"
    ],
    eligibility: [
      "Agriculture infrastructure projects",
      "Eligible farmers, agri-entrepreneurs and organisations, as applicable",
      "Projects must meet the conditions of the relevant financing route",
      "Lender and scheme-specific eligibility conditions apply"
    ],
    documents: [
      "Detailed Project Report",
      "Applicant and entity registration documents",
      "Land or project-site documentation, where applicable",
      "Financial projections and lender-required documents"
    ],
    features: [
      "Agriculture infrastructure focus",
      "Post-harvest management",
      "Farm-gate infrastructure",
      "Financing convergence"
    ],
    guideSlug: "naiff-agriculture-infrastructure",
    detailPath: "/government-schemes/naiff",
  },
  {
    code: "CGSS",
    name: "Credit Guarantee Scheme for Startups",
    amount: "₹20 Crore",
    tag: "Credit Guarantee",
    timeline: "Lender-led",
    type: "DPIIT Startups",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    overview: "The Credit Guarantee Scheme for Startups supports access to debt funding by providing guarantee cover to eligible lending institutions financing DPIIT-recognised startups. The guarantee is provided to the lending institution, not directly to the startup.",
    subsidyDetails: [
      "Maximum guarantee cover up to ₹20 crore per borrower",
      "Transaction-based cover of 85% for loans up to ₹10 crore",
      "Transaction-based cover of 75% for loans above ₹10 crore",
      "Eligible funding may include venture debt and working capital facilities"
    ],
    eligibility: [
      "Startup recognised by DPIIT",
      "Startup should not be in default or classified as an NPA",
      "Applicant must meet the lending institution's credit requirements",
      "Funding must be routed through an eligible Member Institution"
    ],
    documents: [
      "DPIIT Startup Recognition Certificate",
      "Company incorporation and KYC documents",
      "Business plan and financial projections",
      "Financial statements and lender-required documents"
    ],
    features: [
      "Credit guarantee support",
      "Up to ₹20 crore guarantee cover",
      "DPIIT startup focused",
      "Access to institutional debt"
    ],
    guideSlug: "credit-guarantee-scheme-startups",
    detailPath: "/government-schemes/cgss",
  },
  {
    code: "AHIDF",
    name: "Animal Husbandry Infrastructure Development Fund",
    amount: "Up to ₹50 Cr",
    tag: "3% Interest Subvention",
    timeline: "Lender-led",
    type: "Animal Husbandry",
    image: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?q=80&w=788&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    overview: "AHIDF supports eligible investments in animal husbandry infrastructure, including dairy processing, meat processing, animal feed plants and other approved infrastructure projects.",
    subsidyDetails: [
      "Eligible projects can receive 3% interest subvention",
      "Loan support is routed through eligible lending institutions",
      "Eligible entities may receive loan financing subject to project appraisal",
      "Interest subvention is subject to scheme conditions and repayment requirements"
    ],
    eligibility: [
      "Eligible individual entrepreneurs and private companies",
      "Farmer Producer Organisations and Section 8 companies",
      "Dairy cooperatives and other eligible entities",
      "Projects must fall within the approved AHIDF categories"
    ],
    documents: [
      "Detailed Project Report",
      "Entity registration and promoter KYC documents",
      "Land, building and project-related permissions, as applicable",
      "Machinery quotations and financial projections"
    ],
    features: [
      "Animal husbandry infrastructure",
      "3% interest subvention",
      "Dairy and feed processing",
      "Project-based loan support"
    ],
    guideSlug: "ahidf-scheme",
    detailPath: "/government-schemes/ahidf"
  },
  {
  code: "RKVY-RAFTAAR",
  name: "Innovation and Agri-Entrepreneurship Development Programme",
  amount: "₹25 Lakh",
  tag: "Grant + Incubation",
  timeline: "Call-based",
  type: "Agri. Startups",
  image: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=900&q=80",

  overview: "The RKVY-RAFTAAR programme promotes innovation and entrepreneurship in agriculture and allied sectors through startup incubation, mentoring and grant-in-aid support.",

  subsidyDetails: [
    "Pre-seed support up to ₹5 lakh under applicable programmes",
    "Seed-stage grant-in-aid support up to ₹25 lakh",
    "Funding is subject to selection and project evaluation",
    "Incubation and mentoring through recognised Agri-Business Incubators"
  ],

  eligibility: [
    "Startups working in agriculture and allied sectors",
    "Applicants must meet the applicable startup recognition criteria",
    "Projects should address relevant agricultural challenges",
    "Selection is subject to the incubator's evaluation process"
  ],

  documents: [
    "Business plan and project proposal",
    "Pitch deck and details of the proposed innovation",
    "Startup registration and founder KYC documents",
    "Financial projections and project implementation plan"
  ],

  features: [
    "Pre-seed and seed funding",
    "Agri-startup incubation",
    "Mentorship support",
    "Agriculture innovation"
  ],

  guideSlug: "rkvy-raftaar-scheme",
  detailPath: "/government-schemes/rkvy-raftaar",
},
];

export default function GovernmentSchemes() {
  useDocumentMetadata(SEO_PAGE.title, SEO_PAGE.description, {
    canonical: SEO_PAGE.canonical,
    image: SEO_PAGE.image,
    imageAlt: "ArthoVista government scheme guidance",
    heroImage: SEO_PAGE.heroImage,
  });
  const [showAllSchemes, setShowAllSchemes] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const { openConsultationModal } = useConsultation();
  const listedSchemes = schemes.filter(
    ({ code }) =>  code !== "BIRAC - BIG"
  );

  return (
    <div>
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, schemeFaqs.map(({ q, a }) => ({
          question: q,
          answer: a,
        }))))}
      </script>

      {/*  HERO  */}
      <section className="relative py-16 px-6 border-b border-slate-200 bg-gradient-to-b from-white via-[#FAFCFB] to-[#F3F8F5]">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="eyebrow">Government Initiatives</div>

          <h1 className="font-display font-black text-[#142D4E] mt-2 text-[clamp(30px,5vw,54px)] leading-tight">
            Government <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E96A24] via-[#F28B35] to-[#C94C16]">Schemes</span>
          </h1>

          <p className="text-slate-600 mt-4 max-w-2xl mx-auto font-normal leading-relaxed">
            Unlock financial assistance, subsidies, and credit guarantee schemes designed to empower MSMEs and innovative startups across India.
          </p>

          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <button
              onClick={() => openConsultationModal("Government Schemes & Subsidies Leads")}
              className="btn-3d inline-flex items-center gap-2 bg-gradient-to-r from-[#087A52] via-[#159B68] to-[#087A52] hover:from-[#066644] hover:via-[#0D875A] hover:to-[#066644] text-white font-bold text-sm px-6 py-3 rounded-xl cursor-pointer shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-0.5"
            >
              Check Scheme Eligibility <ArrowRight size={15} />
            </button>

            <a href="tel:+919899902568" className="btn-outline-3d">
              <PhoneCall size={15} /> +91 98999 02568
            </a>
          </div>
        </div>
      </section>

      {/* ====== STATS BAR ====== */}
      <section className="stats-section">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== SCHEMES GRID ====== */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="eyebrow">Key Programmes</div>
            <h2 className="section-title">
              Featured <span className="highlight">Government Schemes</span>
            </h2>
            <p className="text-slate-600 mt-3 font-medium text-base max-w-xl mx-auto">
              Our team assists with documentation, DPR preparation, application filing, and end-to-end follow-up with nodal agencies.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listedSchemes
              .slice(0, showAllSchemes ? listedSchemes.length : 6)
              .map((s) => (
                <article
                  key={s.code}
                  className="flex min-h-[460px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all hover:border-slate-300 hover:shadow-lg"
                >
                  <div className="relative h-56 shrink-0 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${s.color || "from-slate-800 to-slate-950"}`}
                      aria-hidden="true" />
                    {s.image && (
                      <img
                        src={s.image}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#080F1E]/95 via-[#101E36]/55 to-[#101E36]/20"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex h-full flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-black uppercase tracking-wider text-white text-center backdrop-blur-sm">
                          {s.type}
                        </span>
                        <span className="rounded-full border border-white bg-white/20 px-2.5 py-1 text-xs font-semibold text-white text-center
                        backdrop-blur-sm">
                          {s.tag}
                        </span>
                      </div>
                      <div className="mt-auto">
                        <h3 className="font-display text-2xl font-black text-white drop-shadow-sm">
                          {s.code}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-xs font-semibold text-white/90">
                          {s.name}
                        </p>
                        <p className="mt-2 text-3xl font-black text-white drop-shadow-sm">
                          {s.amount}
                        </p>
                        {s.amountLabel && (
                          <p className="mt-0.5 text-xs text-white/75">
                            {s.amountLabel}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Processing time
                      </span>
                      <span className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
                        <Clock size={11} className="text-teal-600" aria-hidden="true" />
                        {s.timeline}
                      </span>
                    </div>

                    <ul className="mb-5 grid grid-cols-2 gap-x-4 gap-y-2">
                      {s.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-1.5 text-[13px] leading-snug font-medium text-slate-700"
                        >
                          <CheckCircle
                            size={13}
                            className="mt-0.5 shrink-0 text-teal-700"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openConsultationModal(
                            s.code === "PM-FME" ? "PM-FME" : `${s.code} Scheme Leads`
                          )
                        }
                        className="btn-3d flex-1 rounded-lg bg-gradient-to-r from-green-600 to-green-500 py-2.5 text-center text-xs
                         font-bold text-white shadow-md shadow-green-500/25 transition-all hover:from-green-700 hover:to-green-600 hover:shadow-lg hover:shadow-green-500/30"
                      >
                        Enquire Now
                      </button>
                      <Link
                        to={s.detailPath}
                        aria-label={`View ${s.code === "MUDRA LOAN" ? "Mudra" : s.code} scheme details`}
                        className="flex flex-1 items-center justify-center gap-1 rounded-lg border
                         border-slate-200 py-2.5 text-center text-xs font-bold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900"
                      >
                        Scheme details
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
          </div>

          {listedSchemes.length > 6 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAllSchemes((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3
                 text-sm font-bold text-[#101E36] shadow-sm transition-all hover:border-[#101e40] hover:text-[#F65408]"
              >
                {showAllSchemes ? "Show Less Schemes" : "View More Schemes"}
                <ArrowRight
                  size={16}
                  className={`transition-transform duration-300 ${showAllSchemes ? "-rotate-90" : "rotate-90"
                    }`}
                />
              </button>
            </div>
          )}
        </div>
      </section>


      {/* ====== FAQ SECTION ====== */}
      <section className="py-16 px-6 border-t border-slate-200 bg-white/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="eyebrow">Scheme Guidance</div>
            <h2 className="section-title">Common <span className="highlight">Scheme Questions</span></h2>
            <p className="text-slate-600 mt-2 font-medium text-sm">Answers to common questions about scheme assistance and application guidance.</p>
          </div>

          <div className="space-y-3">
            {schemeFaqs.map((f, idx) => (
              <div
                key={f.q}
                className={`bg-white rounded-xl overflow-hidden transition-all duration-300 border border-slate-200 shadow-xs ${openFaq === idx ? "ring-2 ring-teal-500" : ""
                  }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === idx}
                  aria-controls={`scheme-faq-answer-${idx}`}
                  className="w-full text-left p-5 flex items-center justify-between gap-3 cursor-pointer"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base">{f.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-teal-600 transition-transform duration-300 ${openFaq === idx ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <div
                  id={`scheme-faq-answer-${idx}`}
                  aria-hidden={openFaq !== idx}
                  className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? "max-h-60 pb-5 px-5" : "max-h-0"
                    }`}
                >
                  <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">{f.a}</p>
                </div>
                  >
                    <button
                      type="button"
                      aria-expanded={openFaq === idx}
                      aria-controls={`scheme-faq-answer-${idx}`}
                      className="w-full text-left p-5 flex items-center justify-between gap-3 cursor-pointer"
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    >
                      <span className="font-bold text-slate-900 text-sm sm:text-base">{f.q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-teal-600 transition-transform duration-300 ${openFaq === idx ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    <div
                      id={`scheme-faq-answer-${idx}`}
                      aria-hidden={openFaq !== idx}
                      className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? "max-h-60 pb-5 px-5" : "max-h-0"
                        }`}
                    >
                      <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ====== CTA ====== */}
          <section className="relative py-16 px-6 overflow-hidden border-t border-slate-200">
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="font-display font-black text-slate-900" style={{ fontSize: "clamp(24px, 4vw, 40px)" }}>
                Not Sure Which Scheme Fits Your Business?
              </h2>
              <p className="text-slate-600 mt-3 font-medium text-base max-w-xl mx-auto">
                Connect with our team to discuss your business requirements and understand relevant scheme options and next steps.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mt-7">
                <Link to="/check-eligibility" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-7 py-3.5 text-sm font-bold text-white shadow-orange-glow hover:opacity-95 transition-all">
                  Check Your Eligibility <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn-primary-3d">
                  Talk to Our Team
                </Link>
                <a href="tel:+919899902568" className="btn-outline-3d bg-white text-black">
                  +91 98999 02568
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="relative py-16 px-6 overflow-hidden border-t border-slate-200">
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-display font-black text-slate-900" style={{ fontSize: "clamp(24px, 4vw, 40px)" }}>
            Not Sure Which Scheme Fits Your Business?
          </h2>
          <p className="text-slate-600 mt-3 font-medium text-base max-w-xl mx-auto">
            Connect with our team to discuss your business requirements and understand relevant scheme options and next steps.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <Link to="/contact" className="btn-primary-3d">
              Talk to Our Team
            </Link>
            <a href="tel:+919899902568" className="btn-outline-3d bg-white text-black">
              +91 98999 02568
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
