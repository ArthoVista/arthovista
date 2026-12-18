import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { useLocation, Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { useConsultation } from "../context/ConsultationContext";
import {
  Building2, ShieldCheck, HandCoins, Banknote, Laptop2,
  ClipboardCheck, Scale, ArrowRight, PhoneCall, CheckCircle,
  X, Sparkles, Clock, FileText, BookOpen, Layers, CheckCircle2, ChevronDown, MapPin, TrendingUp, Landmark,
  Users, BadgeCheck, Timer, Award
} from "lucide-react";
// Loaded on demand so the heavy map code does not block the first paint of the page
const Map = lazy(() => import("../components/stateWiseData/map"));
import {
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const SERVICES_SEO = publicSeoPages.services;

const serviceFaqs = [
  {
    q: "How long does it take to register a Private Limited Company or LLP in India?",
    a: "Private Limited Company and LLP incorporations typically take 3 to 7 business days once DSC, SPICe+ forms, and name approvals are completed through the Ministry of Corporate Affairs (MCA). We provide expedited processing with zero branch visits required."
  },
  {
    q: "What is the difference between MSME Udyam Registration and Startup India DPIIT Recognition?",
    a: "Udyam Registration is statutory for all micro, small, and medium businesses to access priority bank lending, collateral-free credit, and government subsidies. DPIIT Recognition is specifically for innovative startups, granting access to 3-year tax holidays (Section 80-IAC), seed funding grants up to ₹50 Lakh, and fast-track patent processing."
  },
  {
    q: "Which ISO and quality certifications are essential for manufacturing and service businesses?",
    a: "ISO 9001:2015 (Quality Management System) is recommended for all businesses to bid for corporate and government tenders. For food units, FSSAI, ISO 22000, and HACCP are mandatory. For IT/Software firms, ISO 27001 (Information Security) is essential."
  },
  {
    q: "Are your consulting and government compliance fees transparent with no hidden charges?",
    a: "Yes, 100%. We provide an itemized upfront quotation clearly distinguishing government statutory portal fees from our professional consultation charges. There are zero hidden costs or surprise surcharges."
  },
  {
    q: "Can ArthoVista manage monthly GST returns, ROC annual filings, and accounting on a retainer model?",
    a: "Yes. We offer dedicated annual and monthly corporate compliance retainers covering GST return filing, TDS reconciliation, monthly payroll, secretarial board resolutions, statutory audits, and ROC filing with dedicated account managers."
  },
];

const categories = [
  { id: "registration", label: "Business Registration", icon: Building2 },
  { id: "certifications", label: "Certifications", icon: ShieldCheck },
  { id: "grants", label: "Grants & Funding", icon: HandCoins },
  { id: "finance", label: "Business Finance", icon: Banknote },
  { id: "digital", label: "Digital Services", icon: Laptop2 },
  { id: "compliance", label: "Compliance", icon: ClipboardCheck },
  { id: "legal", label: "Legal & Protection", icon: Scale },
];

const blocks = [
  {
    num: "01", id: "registration", icon: Building2,
    title: "Business Registration",
    desc: "Private Limited, OPC, LLP, Partnership Firm, Section 8 Company, NGO registrations — we handle it all.",
    longDesc: "Turnkey company incorporation with MCA SPICe+ filing, digital signatures (DSC), Director Identification Numbers (DIN), name approval (RUN), PAN/TAN allotment, and post-incorporation statutory bank account opening.",
    color: "from-blue-600 to-indigo-800",
    timeline: "5–10 Business Days",
    documents: [
      "PAN Card and Aadhaar Card of all Directors/Partners",
      "Passport size photos and specimen signatures",
      "Proof of Registered Office Address (Electricity bill / Rent agreement + NOC)",
      "Bank Statement / Utility Bill (less than 2 months old)"
    ],
    deliverables: [
      "Certificate of Incorporation (COI)",
      "Company PAN and TAN Numbers",
      "Drafted Memorandum (MOA) and Articles of Association (AOA)",
      "Class-3 Digital Signature Certificates (DSC) for Directors",
      "EPFO and ESIC Registration Allotment"
    ],
    guideSlug: "private-limited-company-registration",
    items: [
      { t: "Private Limited Company", d: "Most popular startup structure under Companies Act 2013. Ideal for scale, funding & investors.", guideSlug: "private-limited-company-registration" },
      { t: "One Person Company", d: "Sole proprietor gets corporate benefits — limited liability and legal recognition, with a single founder.", guideSlug: "opc-registration-india" },
      { t: "LLP Registration", d: "Combines partnership flexibility with limited liability. Lower compliance burden than a company.", guideSlug: "llp-registration-india" },
      { t: "Section 8 / NGO", d: "Non-profit structure for social, educational or charitable causes. Eligible for NGO/CSR grants and funding.", guideSlug: "section-8-company-registration" },
    ],
  },
  {
    num: "02", id: "certifications", icon: ShieldCheck,
    title: "Certifications",
    desc: "Get certified with ISO, FSSAI, GeM, GST, Udyam, NSIC and more.",
    longDesc: "End-to-end statutory and quality certification management — from gap analysis and audit preparation to official government liaison and certificate issuance across central and international bodies.",
    color: "from-yellow-600 to-purple-800",
    timeline: "3–15 Business Days (depending on standard)",
    documents: [
      "Business Registration Certificate / Udyam Certificate",
      "Premises Proof & Layout Plan (for FSSAI / ISO)",
      "List of Machinery, Equipment & Key Personnel",
      "Bank Account statement & GST Certificate"
    ],
    deliverables: [
      "Official Accredited ISO Certificate (9001/14001/27001/22000)",
      "FSSAI License / Registration with QR verification",
      "GeM Seller Account setup & brand authorization",
      "Udyam MSME Certificate with priority lending tag"
    ],
    guideSlug: "iso-certification-india",
    items: [
      { t: "ISO Certification", d: "Boosts your business credibility with quality internationally recognised standards for goods and services.", guideSlug: "iso-certification-india" },
      { t: "FSSAI License", d: "Mandatory for all food businesses — manufacturing, transporting, or distributing food products (2026 revised rules).", guideSlug: "fssai-license-india" },
      { t: "GeM / Import-Export", d: "Get onboarded on the Government e-Marketplace to sell products and services to government buyers.", guideSlug: "gem-and-import-export-registration" },
      { t: "Udyam Registration", d: "Official MSME registration for benefits like subsidies, priority lending, and government schemes.", guideSlug: "udyam-registration-guide" },
      { t: "Startup India", d: "Government's flagship startup initiative offering regulatory, tax relaxations, and access to funding.", guideSlug: "startup-india-registration-benefits" },
    ],
  },
  {
    num: "03", id: "grants", icon: HandCoins,
    title: "Grants & Funding",
    desc: "Access beneficial grants, seed funding, and schemes like PMEGP, CGTMSE, Mudra, Stand-Up India.",
    longDesc: "Dedicated facilitation for multiple subsidy schemes. We handle project concept formulation, bankable DPR preparation, portal filing, state-level task force presentation, and bank sanction coordination.",
    color: "from-emerald-600 to-teal-800",
    timeline: "30–60 Days (Scheme & Bank Appraisal dependent)",
    documents: [
      "Detailed Project Report (DPR) with 5-year financials",
      "Educational qualification certificates & Caste/Special category proof (for subsidy uplift)",
      "Quotation for plant, machinery & civil work",
      "ITR for past 2–3 years (if existing unit) & bank statements"
    ],
    deliverables: [
      "Bankable Techno-Economic Viability (TEV) Report",
      "Government portal application acknowledgement",
      "Direct bank coordination for loan sanction",
      "Margin money / subsidy claim settlement tracking"
    ],
    guideSlug: "pmegp-loan-scheme",
    items: [
      { t: "PMEGP Grant", d: "Prime Minister's Employment Generation Programme funds new micro-enterprises with government subsidy up to 35%.", guideSlug: "pmegp-loan-scheme" },
      { t: "PMFME 35% Subsidy", d: "PM Formalisation of Micro Food Processing Enterprises with credit-linked subsidy up to ₹10 Lakh.", guideSlug: "pmfme-scheme-2026" },
      { t: "CGTMSE Guarantee", d: "Credit Guarantee Fund Trust for Micro and Small Enterprises — collateral-free loans up to ₹10 Crore.", guideSlug: "cgtmse-loan-scheme" },
      { t: "Mudra Loan", d: "Provides micro-financing up to ₹10 lakh for non-corporate, non-farm small/micro enterprises.", guideSlug: "business-loan-india" },
      { t: "Stand-Up India", d: "Loans between ₹10 lakh and ₹1 Crore for SC/ST and women entrepreneurs for greenfield enterprises.", guideSlug: "stand-up-india-scheme-2026" },
    ],
  },
  {
    num: "04", id: "finance", icon: Banknote,
    title: "Business Finance",
    desc: "Working capital loans, venture capital connections, and MSME-specific financing up to ₹5 Crore.",
    longDesc: "Custom debt structuring, cash flow financing, loan against property, and institutional equity connections designed to give you optimal interest rates and manageable repayment schedules.",
    color: "from-amber-600 to-amber-800",
    timeline: "7–21 Business Days",
    documents: [
      "Past 3 years audited balance sheets & P&L statements",
      "Past 12 months comprehensive bank account statements",
      "GST returns (GSTR-3B & GSTR-1) for past 12 months",
      "Property / collateral papers (for secured loans)"
    ],
    deliverables: [
      "Financial Health Assessment & CMA Report",
      "Multiple competitive term-sheet comparisons",
      "Direct liaison with leading PSU & Private banks",
      "Speedy loan sanction & disbursement support"
    ],
    guideSlug: "business-loan-india",
    items: [
      { t: "Business Loan", d: "Unsecured business loans up to ₹50L+ with rapid approval and flexible tenures.", guideSlug: "business-loan-india" },
      { t: "Machinery Loan", d: "Asset-backed financing for industrial machinery and commercial technology up to ₹5 Crore.", guideSlug: "machinery-loan-india" },
      { t: "Loan Against Property", d: "High-value funding up to 75% of market valuation for working capital or expansion.", guideSlug: "loan-against-property-india" },
      { t: "Venture Capital Advisory", d: "Connect with angel investors and VC funds for equity funding backed by growth potential.", guideSlug: "venture-capital-fund-india" },
    ],
  },
  {
    num: "05", id: "digital", icon: Laptop2,
    title: "Digital Services",
    desc: "Website development, digital marketing, CRM, SEO, and social media to accelerate your online growth.",
    longDesc: "Modern, high-converting digital presence systems engineered specifically for B2B and consumer brands. We build high-speed web apps, organic SEO funnels, and performance lead pipelines.",
    color: "from-sky-600 to-blue-800",
    timeline: "7–20 Business Days",
    documents: [
      "Brand logo, color guidelines, and asset files",
      "Product/Service catalog & company profile",
      "Domain and hosting credentials (or we set up new)",
      "Target customer geography & keywords"
    ],
    deliverables: [
      "Custom responsive website built with modern frameworks",
      "On-page & Technical SEO setup with Google Search Console & Analytics",
      "Google Business Profile optimization for local search",
      "Automated lead capture & WhatsApp chat integration"
    ],
    guideSlug: "digital-services-for-msme-growth",
    items: [
      { t: "Website Development", d: "Professional, conversion-optimised websites built for e-commerce, service, and portfolio businesses.", guideSlug: "website-development-guide-business" },
      { t: "SEO & Digital Marketing", d: "Improve organic reach, search rankings, and paid ads with data-driven digital marketing strategy.", guideSlug: "seo-and-digital-marketing-guide" },
      { t: "CRM Solutions", d: "Custom relationship-management software to manage leads, sales, and improve customer retention.", guideSlug: "crm-solutions-for-growing-business" },
      { t: "Social Media Management", d: "Build brand presence on Facebook, Instagram, LinkedIn with engaging and targeted campaigns.", guideSlug: "social-media-management-strategy" },
    ],
  },
  {
    num: "06", id: "compliance", icon: ClipboardCheck,
    title: "Compliance",
    desc: "Stay compliant with ROC filings, GST returns, income tax, and annual compliance requirements.",
    longDesc: "Comprehensive statutory compliance retainer that shields your business from heavy penalties, late fees, and director disqualifications through proactive deadline tracking.",
    color: "from-slate-600 to-slate-800",
    timeline: "Ongoing Retainer / Monthly Filings",
    documents: [
      "Sales & purchase invoices / purchase registers",
      "Bank statements with transaction narrations",
      "Previous filing acknowledgements (ITR, GSTR-9, AOC-4, MGT-7)",
      "Director/Partner KYC records"
    ],
    deliverables: [
      "Timely monthly/quarterly GST return filings",
      "Annual ROC compliance package (AOC-4, MGT-7, DIR-3 KYC)",
      "Statutory Audit & Tax Audit coordination",
      "Compliance calendar & penalty-free advisory"
    ],
    guideSlug: "roc-compliance-annual-filing-guide",
    items: [
      { t: "ROC Compliance", d: "Annual filings, KYC, board resolutions, and Registrar of Companies compliance management.", guideSlug: "roc-compliance-annual-filing-guide" },
      { t: "GST Filing", d: "Monthly, quarterly, and annual GST return filing, tax reconciliation, and credit management.", guideSlug: "gst-registration-and-filing-guide" },
      { t: "Income Tax Returns", d: "Income tax filing for individuals, businesses, and firms — tax planning and assessment support.", guideSlug: "income-tax-returns-filing-guide" },
      { t: "Audit Support", d: "Ready audit-ready documentation, whether it's a statutory audit, tax audit, or government inspection.", guideSlug: "audit-support-and-compliance-guide" },
    ],
  },
  {
    num: "07", id: "legal", icon: Scale,
    title: "Legal & Protection",
    desc: "Protect your brand and business with trademark, patent, copyright, and legal registrations.",
    longDesc: "Comprehensive Intellectual Property (IP) and legal shielding for proprietary brands, software, inventions, and agreements under the Indian Trademark Registry and Copyright Office.",
    color: "from-pink-600 to-teal-800",
    timeline: "1–3 Days for TM Application / Official Registration as per IP Office",
    documents: [
      "Brand logo, wordmark, or slogan artwork",
      "User Affidavit with proof of prior usage in India (if applicable)",
      "Power of Attorney (Form TM-48) signed by applicant",
      "Applicant identity and business incorporation proof"
    ],
    deliverables: [
      "Official Trademark Application Filing with TM Number (allowing use of ™)",
      "Trademark Examination Response & Hearing Representation",
      "Final Trademark Registration Certificate (granting ® symbol)",
      "Copyright Registration Certificate & Legal contracts"
    ],
    guideSlug: "trademark-registration-india",
    items: [
      { t: "Trademark Registration", d: "Protect your brand name, logo, and slogan from unauthorised use — prevent copycats, theft & misuse.", guideSlug: "trademark-registration-india" },
      { t: "Copyright Protection", d: "Protect original content — software, content, music, literature, and art from infringement and piracy.", guideSlug: "copyright-protection-india" },
      { t: "Patent Filing", d: "Secure up to 20 years of exclusive rights over your invention, blocking others from making or selling it.", guideSlug: "patent-filing-process-india" },
      { t: "Legal Compliance", d: "Ensure your business complies with Indian labour, industry, and regulatory legal requirements.", guideSlug: "legal-compliance-checklist-businesses" },
    ],
  },
];

// Unsplash photo ids; sized per screen below (smaller files = faster page)
const unsplash = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

const blockImages = {
  registration: "photo-1497366754035-f200968a6e72",
  certifications: "photo-1450101499163-c8848c66ca85",
  grants: "photo-1460925895917-afdab827c52f",
  finance: "photo-1554224155-6726b3ff858f",
  digital: "photo-1498050108023-c5249f4df085",
  compliance: "photo-1554224155-6726b3ff858f",
  legal: "photo-1589829545856-d10d557cf95f",
};

// Hero background carousel
// Use ~1600px wide .webp files for best speed.
const heroImages = [
  "/startup.webp", // slide 1 link
  "/msme.webp", // slide 2 link
  "", // slide 3 link
];

function HeroCarousel() {
  const slides = heroImages.filter(Boolean);
  const [index, setIndex] = useState(0);
  const seen = useRef(new Set([0]));

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer;
    const start = () => {
      timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    };
    const onVisibility = () => {
      clearInterval(timer);
      if (!document.hidden) start(); // pause while the tab is hidden
    };
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [slides.length]);

  if (!slides.length) return null;

  // Only the current and next slide are downloaded, the rest wait their turn
  seen.current.add(index);
  seen.current.add((index + 1) % slides.length);

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {slides.map((src, i) =>
        seen.current.has(i) ? (
          <img
            key={src}
            src={src}
            alt=""
            decoding="async"
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ) : null
      )}
      {/*  darkened overlay for text contrast */}
      <div className="absolute inset-0 bg-black/55" />
    </div>
  );
}

const stats = [
  { value: "1000+", label: "Businesses Served", icon: Users, tone: "text-emerald-700 bg-emerald-50 border-emerald-100" },
  { value: "98%", label: "Success Rate", icon: BadgeCheck, tone: "text-blue-700 bg-blue-50 border-blue-100" },
  { value: "72 hrs", label: "Avg Turnaround", icon: Timer, tone: "text-orange-700 bg-orange-50 border-orange-100" },
  { value: "7 Yrs", label: "Expert Experience", icon: Award, tone: "text-violet-700 bg-violet-50 border-violet-100" },
];

// Items that have a scheme landing page link there; everything else still opens the popup
const schemeRoutes = {
  "PMEGP Grant": "/scheme/pmegp",
  "PMFME 35% Subsidy": "/scheme/pm-fme",
  "CGTMSE Guarantee": "/scheme/cgtmse",
  "Mudra Loan": "/scheme/mudra",
  "Stand-Up India": "/scheme/stand-up",
  "Startup India": "/scheme/startup-india",
};
const itemRoute = (item) => schemeRoutes[item.t];
const blockRoute = (block) => (block.id === "grants" ? "/scheme" : null);

// Slides its content in from whichever side of the screen it is entering
function SlideCard({ id, children }) {
  const ref = useRef(null);
  const [position, setPosition] = useState("below");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPosition("shown");
          observer.disconnect(); // animate once, then stay visible
        } else setPosition(entry.boundingClientRect.top > 0 ? "below" : "above");
      },
      { rootMargin: "-80px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const styles = {
    below: "opacity-0 translate-y-10 md:translate-y-32",
    above: "opacity-0 -translate-y-10 md:-translate-y-32",
    shown: "opacity-100 translate-y-0",
  };

  // The outer div never moves, so detection and tab scrolling stay accurate
  return (
    <div ref={ref} id={id} className="scroll-mt-28">
      <div className={`transition-all duration-700 ease-out motion-reduce:transition-none ${styles[position]}`}>
        {children}
      </div>
    </div>
  );
}

export default function Services() {
  useDocumentMetadata(SERVICES_SEO.title, SERVICES_SEO.description, {
    canonical: SERVICES_SEO.canonical,
    image: SERVICES_SEO.image,
    imageAlt: SERVICES_SEO.imageAlt,
  });
  const [active, setActive] = useState("registration");
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [openFaq, setOpenFaq] = useState(0);
  const { openConsultationModal } = useConsultation();
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash ? location.hash.replace("#", "") : "";
    if (hash) {
      const validBlock = blocks.find((b) => b.id === hash);
      if (validBlock) {
        setActive(hash);
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 150);
      }
    }
  }, [location.hash]);

  // Speed up the photo downloads by opening the connection early
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = "https://images.unsplash.com";
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  // Guide data is only needed by the popup, so it is fetched when the first popup opens
  const [blogPosts, setBlogPosts] = useState([]);
  useEffect(() => {
    if (!selectedDetail || blogPosts.length) return;
    import("../data/blogSummaries").then((m) => setBlogPosts(m.blogSummaries));
  }, [selectedDetail, blogPosts.length]);

  // Parallax (desktop only, and only for panels that are on screen)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 767px)").matches) return;
    const layers = document.querySelectorAll("[data-parallax]");
    const visible = new Set();
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;

      layers.forEach((layer) => {
        const panel = layer.parentElement;
        if (!visible.has(panel)) return; // skip off-screen cards
        const box = panel.getBoundingClientRect();

        // 0 when the panel enters from the bottom, 1 when it leaves at the top
        const progress = (vh - box.top) / (vh + box.height);
        const distance = Number(layer.dataset.parallax);
        layer.style.transform = `translate3d(0, ${(progress - 0.5) * distance}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      onScroll();
    });
    new Set([...layers].map((l) => l.parentElement)).forEach((p) => observer.observe(p));

    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Close the popup with Escape and stop the page scrolling behind it
  useEffect(() => {
    if (!selectedDetail) return;
    const onKey = (e) => e.key === "Escape" && setSelectedDetail(null);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedDetail]);

  const openModal = (service) => {
    openConsultationModal(service);
  };

  const openBlockDetail = (block) => {
    setSelectedDetail(block);
  };

  const openItemDetail = (block, item) => {
    setSelectedDetail({
      ...block,
      activeItem: item,
      title: `${block.title} — ${item.t}`,
      longDesc: `${item.d} As part of our ${block.title} practice, ArthoVista provides end-to-end documentation, regulatory portal filing, and government liaison.`,
      guideSlug: item.guideSlug || block.guideSlug
    });
  };

  const handleCategoryClick = (id) => {
    setActive(id);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const matchedGuide = selectedDetail?.guideSlug
    ? blogPosts.find(p => p.slug === selectedDetail.guideSlug)
    : null;

  return (
    <div>
      <script type="application/ld+json">
        {JSON.stringify(
          createPageStructuredData(
            createSimpleWebPageSchema(SERVICES_SEO),
            serviceFaqs
          )
        )}
      </script>

      {/*  HERO  */}
      <section
        className="relative py-4 lg:py-7 px-4 sm:px-6 border-b border-slate-200 overflow-hidden"
      >
        <HeroCarousel />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            {/* LEFT: Hero Content */}
            <div className="min-w-0 text-center lg:text-left">
              <div className="eyebrow" style={{ color: '#86efac', WebkitTextFillColor: '#86efac' }}>Our Expertise</div>

              <h1
                className="font-black text-white mt-2"
                style={{ fontSize: "clamp(30px, 5vw, 56px)" }}
              >
                Our <span style={{ color: '#FF914D', WebkitTextFillColor: '#FF914D', background: 'none', backgroundClip: 'unset' }}>Services</span>
              </h1>

              <p className="text-slate-200 mt-3 max-w-xl mx-auto lg:mx-0 text-base font-normal leading-relaxed">
                Comprehensive end-to-end business support for every stage of your
                entrepreneurial journey with ArthoVista.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center lg:justify-start mt-6">
                <button
                  onClick={() =>
                    openConsultationModal("General Consultation Leads")
                  }
                  className="btn-primary-3d justify-center cursor-pointer"
                >
                  Book a Consultation <ArrowRight size={15} />
                </button>

                <a href="tel:+919319013789" className="btn-outline-3d justify-center" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.55)' }}>
                  <PhoneCall size={15} /> +91 93190 13789
                </a>
              </div>
            </div>

            {/* RIGHT: Interactive India Map (sits directly on the hero, no box around it) */}
            <div className="min-w-0 w-full flex items-center justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-none">
                <div className="absolute top-0 left-0 z-10 inline-flex items-center gap-2 rounded-full bg-white/90 border border-slate-200 px-3 py-1.5 shadow-sm text-[11px] font-bold text-[#142D4E]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span>
                    <span className="hidden sm:inline">Hover</span>
                    <span className="sm:hidden">Tap</span> a state to see schemes
                  </span>
                </div>

                <Suspense
                  fallback={<div className="aspect-[4/5] w-full max-w-[420px] mx-auto rounded-2xl bg-slate-100/70 animate-pulse" />}
                >
                  <Map />
                </Suspense>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/*  STATS BAR  */}
      <section className="stats-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-2 sm:gap-4 bg-white border border-slate-200 rounded-2xl px-3 py-4 sm:px-5 sm:py-5 shadow-[0_4px_18px_rgba(15,23,42,0.05)] md:hover:-translate-y-1 md:hover:shadow-[0_12px_28px_rgba(15,23,42,0.10)] transition-all duration-300"
            >
              <div className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl border flex items-center justify-center ${s.tone}`}>
                <s.icon size={22} />
              </div>
              <div className="min-w-0">
                <div className="font-display font-black text-[#142D4E] text-2xl sm:text-3xl leading-none">{s.value}</div>
                <div className="text-slate-600 text-xs sm:text-sm font-semibold mt-1">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/*  CATEGORY TABS  */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 border-b border-slate-200 bg-[#F5F3EB]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="section-title">Explore <span className="highlight">All Services</span></h2>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute right-0 top-0 bottom-2 w-10 bg-gradient-to-l from-[#F5F3EB] to-transparent z-10 md:hidden" />
            <div className="flex gap-2 overflow-x-auto snap-x scroll-px-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:flex-wrap md:justify-center">
              {categories.map((c) => (
                <button key={c.id} onClick={() => handleCategoryClick(c.id)}
                  className={`shrink-0 snap-start whitespace-nowrap flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer ${active === c.id
                    ? "bg-teal-600 text-white shadow-md shadow-teal-500/25"
                    : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-xs"
                    }`}
                >
                  <c.icon size={15} />
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/*  SERVICE BLOCKS  */}
      <section className="py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-6 sm:space-y-10">
          {blocks.map((b) => (
            <SlideCard key={b.id} id={b.id}>
              <div
                className={`bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-[0_16px_40px_rgba(15,23,42,0.15)] transition-[box-shadow,border-color] duration-500 ease-out ${active === b.id
                  ? "ring-2 ring-[#F65408] ring-offset-2 ring-offset-slate-100 shadow-[0_24px_60px_rgba(15,23,42,0.22)]"
                  : "hover:shadow-[0_24px_55px_rgba(15,23,42,0.22)]"
                  }`}
              >
                <div className="grid md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]">

                  {/* Left Image Panel */}
                  <div className="relative min-w-0 min-h-[260px] md:min-h-[320px] p-5 sm:p-8 flex flex-col justify-between overflow-hidden bg-[#101E36]">

                    <img
                      src={unsplash(blockImages[b.id], 800)}
                      srcSet={`${unsplash(blockImages[b.id], 480)} 480w, ${unsplash(blockImages[b.id], 800)} 800w`}
                      sizes="(min-width: 768px) 300px, 100vw"
                      alt={`${b.title} services`}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      data-parallax="240"
                      className="absolute left-0 top-0 h-full md:-top-32 md:h-[calc(100%+16rem)] w-full max-w-none object-cover will-change-transform"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#080F1E]/85 via-[#101E36]/55 to-[#101E36]/35" />
                    <div data-parallax="-80" className="absolute -right-12 -top-12 w-40 h-40 rounded-full border border-white/10" />
                    <div data-parallax="-120" className="absolute -right-7 -top-7 w-28 h-28 rounded-full border border-white/10" />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 backdrop-blur-md flex items-center justify-center">
                          <b.icon size={23} className="text-white" />
                        </div>

                        <span className="text-white/60 font-display font-bold text-sm tracking-widest">
                          {b.num} / 07
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-white text-2xl leading-tight">
                        {b.title}
                      </h3>

                      <p className="text-white/85 text-sm mt-3 leading-relaxed font-medium max-w-sm">
                        {b.desc}
                      </p>
                    </div>

                    <div className="relative z-10 flex flex-wrap gap-2 mt-8">
                      {blockRoute(b) ? (
                        <Link
                          to={blockRoute(b)}
                          className="bg-white text-[#101E36] text-xs font-bold px-4 py-3 sm:py-2.5 rounded-lg hover:bg-orange-50 transition-colors duration-300 cursor-pointer shadow-md"
                        >
                          Full Details
                        </Link>
                      ) : (
                        <button
                          onClick={() => openBlockDetail(b)}
                          className="bg-white text-[#101E36] text-xs font-bold px-4 py-3 sm:py-2.5 rounded-lg hover:bg-orange-50 transition-colors duration-300 cursor-pointer shadow-md"
                        >
                          Full Details
                        </button>
                      )}

                      <button onClick={() => openModal(`${b.title} Leads`)}
                        className="bg-[#F65408] text-white text-xs font-bold px-4 py-3 sm:py-2.5 rounded-lg hover:bg-[#C94308] transition-colors duration-300 cursor-pointer shadow-md"
                      > Get Started →
                      </button>
                    </div>
                  </div>

                  {/* Right Content Panel */}
                  <div className="min-w-0 p-4 sm:p-6 lg:p-8 bg-white flex flex-col justify-center">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div>
                        <span className="text-[11px] uppercase tracking-widest font-bold text-[#C94308]">
                          Explore Services
                        </span>

                        <h4 className="text-lg font-bold text-[#101E36] mt-1">
                          What We Offer
                        </h4>
                      </div>

                      <span className="text-xs font-semibold text-slate-500 shrink-0">
                        {b.items.length} Services
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3">
                      {b.items.map((item, i) => {
                        const route = itemRoute(item);
                        const cardClass = `${i >= 2 && !expanded[b.id] ? "hidden sm:block" : "block"} w-full text-left border border-slate-200 bg-slate-50/70 rounded-xl p-4 hover:border-[#F65408]/50 hover:bg-white hover:shadow-[0_8px_22px_rgba(15,23,42,0.08)] transition-[background-color,border-color,box-shadow] duration-300 ease-out group cursor-pointer`;
                        const content = (
                          <>
                            <div className="flex items-start gap-3">
                              <div className="w-7 h-7 shrink-0 rounded-lg bg-[#075B29]/10 flex items-center justify-center group-hover:bg-[#F65408]/10 transition-colors duration-300">
                                <CheckCircle
                                  size={15}
                                  className="text-[#075B29] group-hover:text-[#F65408] transition-colors duration-300"
                                />
                              </div>

                              <div className="min-w-0">
                                <span className="block font-bold text-[#101E36] text-sm leading-snug group-hover:text-[#C94308] transition-colors duration-300">
                                  {item.t}
                                </span>

                                <span className="block text-[13px] font-medium text-slate-600 mt-2 leading-relaxed">
                                  {item.d}
                                </span>

                                <span className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-[#C94308] group-hover:gap-2 transition-all duration-300">
                                  View Details
                                  <ArrowRight size={13} />
                                </span>
                              </div>
                            </div>
                          </>
                        );
                        return route ? (
                          <Link to={route} key={item.t} className={cardClass}>
                            {content}
                          </Link>
                        ) : (
                          <button type="button" key={item.t} className={cardClass} onClick={() => openItemDetail(b, item)}>
                            {content}
                          </button>
                        );
                      })}
                    </div>

                    {b.items.length > 2 && (
                      <button
                        type="button"
                        onClick={() => setExpanded((p) => ({ ...p, [b.id]: !p[b.id] }))}
                        className="sm:hidden mt-3 w-full py-3 rounded-xl border border-slate-200 text-sm font-bold text-[#142D4E] bg-white cursor-pointer"
                      >
                        {expanded[b.id] ? "Show less" : `Show all ${b.items.length} services`}
                      </button>
                    )}

                  </div>
                </div>
              </div>
            </SlideCard>
          ))}
        </div>
      </section>

      {/* ====== FAQ SECTION ====== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="eyebrow">Got Questions?</div>
            <h2 className="section-title">Frequently Asked <span className="highlight">Questions</span></h2>
            <p className="text-slate-600 mt-2 font-medium text-sm">Everything you need to know about our business services, compliance, and timelines.</p>
          </div>

          <div className="space-y-3">
            {serviceFaqs.map((f, idx) => (
              <div
                key={f.q}
                className={`bg-white rounded-xl overflow-hidden transition-all duration-300 border border-slate-200 shadow-xs ${openFaq === idx ? "ring-2 ring-teal-500" : ""
                  }`}
              >
                <button
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer"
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
                  className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? "max-h-96 pb-4 px-4 sm:pb-5 sm:px-5" : "max-h-0"
                    }`}
                >
                  <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== JOURNEY CTA ====== */}
      <section className="relative py-12 sm:py-20 px-4 sm:px-6 border-t border-slate-200 bg-gradient-to-br from-[#F8FAFC] via-white to-[#F1F7F4] overflow-hidden">

        {/* Subtle background accents */}
        <div className="absolute -top-20 left-0 w-72 h-72 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto">

          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-[29px] sm:text-4xl lg:text-[45px] font-black text-[#142D4E] leading-tight tracking-tight">
              Not Sure Which{" "}
              <span className="bg-gradient-to-r from-[#F65408] via-[#FF8A24] to-[#C94308] bg-clip-text text-transparent">
                Service You Need?
              </span>
            </h2>

            <p className="text-slate-600 max-w-2xl mx-auto font-medium text-sm sm:text-base mt-5 leading-relaxed">
              Every business has different needs. Our experts help you identify the right services, government schemes, and growth opportunities in a 30-minute consultation.
            </p>
          </div>

          {/* Feature cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {[
              {
                icon: MapPin,
                number: "01",
                t: "Service Mapping",
                d: "We identify exactly what your venture needs and which services can help.",
                color: "text-emerald-700",
                iconBg: "bg-emerald-50",
                border: "group-hover:border-emerald-300",
              },
              {
                icon: ShieldCheck,
                number: "02",
                t: "Gap Analysis",
                d: "We review your existing registrations and compliance requirements.",
                color: "text-blue-700",
                iconBg: "bg-blue-50",
                border: "group-hover:border-blue-300",
              },
              {
                icon: Landmark,
                number: "03",
                t: "Subsidy Discovery",
                d: "Explore government schemes and funding opportunities relevant to your business.",
                color: "text-orange-700",
                iconBg: "bg-orange-50",
                border: "group-hover:border-orange-300",
              },
              {
                icon: TrendingUp,
                number: "04",
                t: "Growth Roadmap",
                d: "Get a prioritised action plan with practical next steps and timelines.",
                color: "text-violet-700",
                iconBg: "bg-violet-50",
                border: "group-hover:border-violet-300",
              },
            ].map((j) => (
              <div
                key={j.t}
                className={`group relative bg-white p-6 rounded-2xl border border-slate-200 ${j.border} shadow-[0_4px_18px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_30px_rgba(15,23,42,0.09)] md:hover:-translate-y-2 transition-all duration-300 ease-out`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl ${j.iconBg} ${j.color} flex items-center justify-center border border-current/10 group-hover:scale-110 transition-transform duration-300`}>
                    <j.icon size={22} strokeWidth={2} />
                  </div>

                  <span className="text-3xl font-black text-slate-100 group-hover:text-slate-200 transition-colors">
                    {j.number}
                  </span>
                </div>

                <h3 className="font-display font-bold text-[#142D4E] text-base mb-2 group-hover:text-emerald-800 transition-colors">
                  {j.t}
                </h3>

                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  {j.d}
                </p>

                <div className="mt-5 w-10 h-1 rounded-full bg-slate-100 group-hover:w-16 group-hover:bg-emerald-500 transition-all duration-300" />
              </div>
            ))}

          </div>

          {/* Bottom consultation CTA */}
          <div className="relative mt-10 rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-[#ECFDF5] via-[#F5FAF7] to-[#FFF7ED] p-6 sm:p-8 overflow-hidden">

            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">

              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  <span className="text-emerald-800 text-xs font-bold uppercase tracking-wider">
                    Your Next Step Starts Here
                  </span>
                </div>

                <h3 className="font-display font-black text-[#142D4E] text-xl sm:text-2xl">
                  Talk to an MSME Specialist
                </h3>

                <p className="text-slate-600 text-sm font-medium mt-2">
                  Trusted by 500+ businesses across India with ArthoVista.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">

                <button
                  onClick={() => openConsultationModal("MSME Specialist Consultation")}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#159B68] to-[#087A52] hover:from-[#19AD77] hover:to-[#0A8B5E] text-white font-bold text-sm shadow-[0_6px_18px_rgba(16,145,98,0.22)] hover:shadow-[0_9px_24px_rgba(16,145,98,0.30)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  Book Free Session
                  <ArrowRight size={15} />
                </button>

                <a
                  href="tel:+919319013789"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white text-[#142D4E] font-bold text-sm border border-slate-200 shadow-sm hover:border-emerald-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <PhoneCall size={16} className="text-emerald-700" />
                  +91 93190 13789
                </a>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ====== SERVICE DETAIL MODAL ====== */}
      {selectedDetail && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
            className="relative flex flex-col w-full max-w-4xl max-h-[92dvh] overflow-hidden bg-white border border-slate-200 rounded-t-3xl sm:rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button stays visible while the content scrolls */}
            <button
              type="button"
              onClick={() => setSelectedDetail(null)}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition cursor-pointer"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="min-h-0 overflow-y-auto overscroll-contain custom-scrollbar">
              {/* Header */}
              <div className={`bg-gradient-to-r ${selectedDetail.color} p-5 pr-14 sm:p-8 sm:pr-16 relative`}>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-3">
                  <Sparkles size={12} /> Official Service Practice
                </div>

                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                  <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/20 items-center justify-center text-white shrink-0 shadow-xs">
                    <selectedDetail.icon size={28} />
                  </div>
                  <div className="min-w-0">
                    <h3 id="service-detail-title" className="font-display font-black text-xl sm:text-3xl text-white">
                      {selectedDetail.title}
                    </h3>
                    <p className="text-white font-semibold text-xs sm:text-sm mt-1">
                      {selectedDetail.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-4 sm:p-8 space-y-6 bg-white">
                {/* Domain Overview */}
                <div>
                  <h4 className="text-xs font-bold uppercase text-teal-700 tracking-wider mb-2 flex items-center gap-1.5">
                    <Layers size={14} /> Scope & Advisory Overview
                  </h4>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed bg-[#F5F3EB] p-4 rounded-xl border border-slate-200 font-normal">
                    {selectedDetail.longDesc || selectedDetail.desc}
                  </p>
                </div>

                {/* Sub-Services List */}
                {selectedDetail.items && (
                  <div>
                    <h4 className="text-xs font-bold uppercase text-teal-700 tracking-wider mb-3 flex items-center gap-1.5">
                      <CheckCircle2 size={14} /> Included Sub-Services & Coverage
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {selectedDetail.items.map((it) => (
                        <div
                          key={it.t}
                          className={`p-3.5 rounded-xl border transition-all ${selectedDetail.activeItem?.t === it.t
                            ? "bg-teal-50 border-teal-500 ring-1 ring-teal-500"
                            : "bg-[#F5F3EB] border-slate-200"
                            }`}
                        >
                          <p className="font-bold text-slate-900 text-sm flex items-center gap-2">
                            <CheckCircle size={14} className="text-teal-600 shrink-0" />
                            <span>{it.t}</span>
                          </p>
                          <p className="text-xs text-slate-600 mt-1.5 ml-5 leading-relaxed font-normal">
                            {it.d}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Deliverables & Documents */}
                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  {selectedDetail.deliverables && (
                    <div className="p-4 rounded-xl bg-[#F5F3EB] border border-slate-200">
                      <p className="text-xs font-bold uppercase text-amber-700 tracking-wider mb-2 flex items-center gap-1.5">
                        <FileText size={13} /> Official Deliverables
                      </p>
                      <ul className="space-y-1.5">
                        {selectedDetail.deliverables.map((del) => (
                          <li key={del} className="text-xs text-slate-700 flex items-start gap-1.5 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedDetail.documents && (
                    <div className="p-4 rounded-xl bg-[#F5F3EB] border border-slate-200">
                      <p className="text-xs font-bold uppercase text-amber-700 tracking-wider mb-2 flex items-center gap-1.5">
                        <Clock size={13} /> Documents & Turnaround
                      </p>
                      <p className="text-xs font-bold text-teal-700 mb-2">
                        Timeline: {selectedDetail.timeline || "3–7 Business Days"}
                      </p>
                      <ul className="space-y-1.5">
                        {selectedDetail.documents.map((doc) => (
                          <li key={doc} className="text-xs text-slate-700 flex items-start gap-1.5 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* IN-DEPTH DISTRIBUTED KNOWLEDGE GUIDE (From Knowledge Hub) */}
                {matchedGuide && (
                  <div className="pt-4 border-t border-slate-200">
                    <div className="p-5 rounded-2xl bg-[#F5F3EB] border border-slate-200 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <BookOpen size={16} className="text-teal-700" />
                          <h4 className="text-sm font-bold text-slate-900">
                            In-Depth Regulatory Handbook & Statutory Guidelines
                          </h4>
                        </div>
                        <span className="text-xs font-bold whitespace-nowrap text-teal-700 bg-teal-100/60 px-2.5 py-1 rounded-full border border-teal-200">
                          {matchedGuide.readTime}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {matchedGuide.excerpt}
                      </p>

                      {matchedGuide.tableOfContents && (
                        <div>
                          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Key Coverage Topics:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {matchedGuide.tableOfContents.slice(0, 6).map((toc) => (
                              <span key={toc.id} className="text-[11px] px-2.5 py-1 rounded-lg bg-white text-slate-700 border border-slate-200 font-medium">
                                {toc.label}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Footer Actions */}
            <div className="shrink-0 p-3 sm:p-6 bg-[#F5F3EB] border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="hidden sm:block text-xs text-slate-600 text-left font-medium">
                Speak directly with an ArthoVista advisor for <span className="text-slate-900 font-bold">{selectedDetail.title}</span>.
              </p>
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedDetail(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-100 text-xs font-bold transition cursor-pointer flex-1 sm:flex-none shadow-2xs"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = selectedDetail.title.includes("Leads") ? selectedDetail.title : `${selectedDetail.title} Leads`;
                    setSelectedDetail(null);
                    openConsultationModal(title);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#159B68] to-[#087A52] hover:opacity-95 whitespace-nowrap text-white text-xs font-bold shadow-md transition cursor-pointer flex items-center justify-center gap-1.5 flex-1 sm:flex-none"
                >
                  <span>Book a Consultation</span> <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}