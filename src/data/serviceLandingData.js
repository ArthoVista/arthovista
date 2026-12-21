import {
  Building2,
  ShieldCheck,
  Banknote,
  Laptop2,
  ClipboardCheck,
  Scale,
} from "lucide-react";

const siteUrl = "https://www.arthovista.com";

export const serviceLandingData = {
  "business-registration": {
    slug: "business-registration",
    path: "/services/business-registration",
    num: "01",
    icon: Building2,
    title: "Business Registration",
    badge: "MCA Incorporation & Entity Structuring",
    tagline: "Launch Your Company with Complete Legal & Statutory Clarity",
    description:
      "Private Limited, OPC, LLP, Partnership Firm, Section 8 Company, and NGO registrations handled end-to-end with zero branch visits.",
    longDesc:
      "Turnkey company incorporation with MCA SPICe+ filing, Class-3 Digital Signatures (DSC), Director Identification Numbers (DIN), name reservation (RUN), PAN/TAN allotment, MOA/AOA drafting, and post-incorporation EPFO/ESIC & bank account readiness.",
    heroImage:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=75",
    timeline: "5–10 Business Days",
    highlights: [
      { label: "Typical Turnaround", value: "5–10 Days" },
      { label: "Filing Process", value: "100% Online" },
      { label: "Post-Incorporation", value: "PAN, TAN & Bank Ready" },
    ],
    subServices: [
      {
        title: "Private Limited Company",
        desc: "Most popular startup structure under Companies Act 2013. Ideal for scale, equity fundraising & investor credibility.",
        idealFor: "Startups, SaaS, D2C & high-growth ventures",
      },
      {
        title: "One Person Company (OPC)",
        desc: "Solo founders get full corporate status with limited liability and separate legal entity recognition.",
        idealFor: "Independent consultants & solo entrepreneurs",
      },
      {
        title: "LLP Registration",
        desc: "Combines partnership flexibility with limited liability and a significantly lighter annual compliance burden.",
        idealFor: "Agencies, professional firms & service businesses",
      },
      {
        title: "Section 8 / NGO Registration",
        desc: "Non-profit corporate structure for social, educational, or charitable causes eligible for CSR & 12A/80G.",
        idealFor: "Foundations, trusts, social enterprises & NGOs",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Structure & Name Check",
        desc: "We help you pick the right legal entity and verify trademark & MCA name availability.",
      },
      {
        step: "02",
        title: "DSC, DIN & SPICe+ Filing",
        desc: "Our CS/CA team prepares MOA, AOA, and files integrated SPICe+ incorporation forms.",
      },
      {
        step: "03",
        title: "COI, PAN & Bank Readiness",
        desc: "Receive your Certificate of Incorporation, PAN, TAN, and statutory starter kit.",
      },
    ],
    documents: [
      "PAN Card and Aadhaar Card of all Directors / Partners",
      "Passport-size photographs and specimen signatures",
      "Registered office address proof (Electricity bill / Rent agreement + NOC)",
      "Recent bank statement or utility bill (less than 2 months old)",
    ],
    deliverables: [
      "Certificate of Incorporation (COI) from MCA",
      "Company PAN and TAN Allotment",
      "Drafted Memorandum (MOA) and Articles of Association (AOA)",
      "Class-3 Digital Signature Certificates (DSC) for Directors",
      "EPFO and ESIC Registration Allotment",
    ],
    faqs: [
      {
        q: "How long does Private Limited or LLP registration take?",
        a: "Once KYC documents are verified and name approval is cleared, MCA incorporation typically completes in 5 to 10 business days.",
      },
      {
        q: "Do I need to visit any government office?",
        a: "No. The entire incorporation process—including DSC verification, SPICe+ filing, and certificate issuance—is 100% digital.",
      },
      {
        q: "Can a single person start a company in India?",
        a: "Yes. You can incorporate a One Person Company (OPC) with a single director and shareholder, plus one nominee.",
      },
      {
        q: "Are government fees included in your quote?",
        a: "We provide a transparent, itemized quote that separates statutory MCA/stamp duty fees from our professional advisory fee.",
      },
    ],
    seo: {
      title: "Business Registration Services in India | Pvt Ltd, LLP, OPC | ArthoVista",
      description:
        "Register your Private Limited Company, LLP, OPC, or Section 8 NGO online with ArthoVista. End-to-end MCA SPICe+ filing, PAN, TAN, and compliance support.",
      canonical: `${siteUrl}/services/business-registration`,
      imageAlt: "ArthoVista Business Registration Services",
    },
  },

  certifications: {
    slug: "certifications",
    path: "/services/certifications",
    num: "02",
    icon: ShieldCheck,
    title: "Certifications",
    badge: "ISO, FSSAI, GeM, Udyam & Startup India",
    tagline: "Build Market Trust & Unlock Government Tender Eligibility",
    description:
      "Get certified quickly with ISO, FSSAI, GeM seller onboarding, Import-Export Code (IEC), Udyam MSME, and Startup India DPIIT recognition.",
    longDesc:
      "End-to-end statutory and quality certification management — from gap analysis and documentation preparation to official portal filing, audit coordination, and verified certificate issuance.",
    heroImage:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=75",
    timeline: "3–15 Business Days",
    highlights: [
      { label: "Turnaround", value: "3–15 Days" },
      { label: "Verification", value: "QR & Portal Verified" },
      { label: "Tender Ready", value: "GeM & MSME Benefits" },
    ],
    subServices: [
      {
        title: "ISO Certification",
        desc: "Accredited ISO 9001, 14001, 22000 & 27001 certification to boost buyer trust and qualify for B2B & govt tenders.",
        idealFor: "Manufacturers, IT firms & service providers",
      },
      {
        title: "FSSAI License & Registration",
        desc: "Basic, State, and Central FSSAI food licenses compliant with current food safety norms and labeling rules.",
        idealFor: "Food processors, cloud kitchens, D2C & traders",
      },
      {
        title: "GeM & Import-Export (IEC)",
        desc: "Seller onboarding on Government e-Marketplace (GeM) plus DGFT Import-Export Code for global trade.",
        idealFor: "Suppliers targeting PSU/govt buyers & exporters",
      },
      {
        title: "Udyam & Startup India (DPIIT)",
        desc: "Official MSME Udyam registration and DPIIT Startup recognition for priority lending, subsidies & tax exemptions.",
        idealFor: "MSMEs and innovative early-stage startups",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Eligibility & Standard Selection",
        desc: "We identify the exact license tier or ISO standard required for your business activity.",
      },
      {
        step: "02",
        title: "Documentation & Portal Filing",
        desc: "Our compliance team drafts declarations, premises layouts, and submits verified applications.",
      },
      {
        step: "03",
        title: "Audit Support & Issuance",
        desc: "We handle inspector queries or quality audits until your official certificate is issued.",
      },
    ],
    documents: [
      "Business Registration Certificate / Incorporation Proof",
      "Premises ownership or rent proof & layout plan (for FSSAI / ISO)",
      "List of machinery, products, or service scope",
      "Bank account statement & GST certificate (if applicable)",
    ],
    deliverables: [
      "Accredited ISO Certificate (9001 / 14001 / 22000 / 27001)",
      "FSSAI License / Registration with QR verification",
      "GeM Seller Account setup & brand/product catalog activation",
      "Udyam MSME & DPIIT Startup India Certificates",
    ],
    faqs: [
      {
        q: "How fast can I get Udyam or ISO 9001 certification?",
        a: "Udyam registration is typically completed within 1–2 business days, while ISO 9001:2015 takes 3–7 business days depending on audit readiness.",
      },
      {
        q: "Which FSSAI license do I need—Basic, State, or Central?",
        a: "Businesses with turnover up to ₹12 lakh need Basic Registration, ₹12 lakh–₹20 crore require a State License, and above ₹20 crore (or importers/exporters) need a Central License.",
      },
      {
        q: "Why is GeM registration important for MSMEs?",
        a: "GeM allows registered MSMEs to sell directly to central/state ministries and PSUs with EMD exemptions and purchase preferences.",
      },
      {
        q: "Do you handle renewals and modifications too?",
        a: "Yes, we manage fresh registrations, annual renewals, scope additions, and certificate modifications.",
      },
    ],
    seo: {
      title: "Business Certifications | ISO, FSSAI, GeM, Udyam & Startup India | ArthoVista",
      description:
        "Get ISO, FSSAI, GeM, IEC, Udyam MSME, and Startup India DPIIT certifications with ArthoVista's end-to-end documentation and filing support.",
      canonical: `${siteUrl}/services/certifications`,
      imageAlt: "ArthoVista Business Certifications",
    },
  },

  "business-finance": {
    slug: "business-finance",
    path: "/services/business-finance",
    num: "04",
    icon: Banknote,
    title: "Business Finance",
    badge: "MSME Loans, Working Capital & Growth Debt",
    tagline: "Structured Debt & Capital Solutions Tailored to Your Cash Flow",
    description:
      "Working capital limits, unsecured business loans, machinery finance, loan against property, and venture capital advisory up to ₹5 Crore+.",
    longDesc:
      "Custom debt structuring, CMA data preparation, cash-flow financing, asset-backed loans, and institutional equity introductions designed to help you secure competitive interest rates and flexible repayment tenures.",
    heroImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=75",
    timeline: "7–21 Business Days",
    highlights: [
      { label: "Funding Range", value: "₹5L – ₹5 Cr+" },
      { label: "Lender Network", value: "25+ Banks & NBFCs" },
      { label: "Financial Prep", value: "CMA & DPR Included" },
    ],
    subServices: [
      {
        title: "Unsecured Business Loan",
        desc: "Collateral-free term loans up to ₹50L+ with fast credit appraisal and flexible 12–48 month tenures.",
        idealFor: "Established MSMEs needing rapid expansion capital",
      },
      {
        title: "Machinery & Equipment Loan",
        desc: "Asset-backed financing for industrial plant, CNC, medical, or commercial equipment up to ₹5 Crore.",
        idealFor: "Manufacturing units upgrading production capacity",
      },
      {
        title: "Loan Against Property (LAP)",
        desc: "High-value funding up to 75% of property market value at lower interest rates for working capital or growth.",
        idealFor: "Businesses seeking long-tenure, low-EMI capital",
      },
      {
        title: "Venture Capital & Equity Advisory",
        desc: "Investor-ready pitch decks, financial modeling, and introductions to angel networks and VC funds.",
        idealFor: "High-growth startups raising seed or Series A",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Financial Health Check",
        desc: "We assess your turnover, banking ratios, CIBIL profile, and borrowing capacity.",
      },
      {
        step: "02",
        title: "CMA & File Packaging",
        desc: "Our finance team builds lender-ready CMA data, projections, and compares term sheets.",
      },
      {
        step: "03",
        title: "Bank Sanction & Disbursal",
        desc: "Direct coordination with PSU/private banks and NBFCs through sanction and payout.",
      },
    ],
    documents: [
      "Past 2–3 years audited Balance Sheets & P&L statements",
      "Past 12 months comprehensive bank statements (all current/OD accounts)",
      "GST returns (GSTR-3B & GSTR-1) for the past 12 months",
      "Property / collateral documents (for secured LAP facilities)",
    ],
    deliverables: [
      "Financial Eligibility & Borrowing Capacity Assessment",
      "Bank-grade CMA Report & 5-year projections",
      "Multi-lender interest rate & term-sheet comparison",
      "End-to-end sanction & disbursement follow-up",
    ],
    faqs: [
      {
        q: "Can I get a business loan without collateral?",
        a: "Yes. Eligible businesses with healthy banking turnover and GST filings can access unsecured business loans or CGTMSE-backed facilities.",
      },
      {
        q: "How do you help improve loan approval chances?",
        a: "We prepare accurate CMA reports, match your profile with the right lender's policy, and resolve documentation gaps before submission.",
      },
      {
        q: "How long does loan sanction usually take?",
        a: "Unsecured loans typically sanction in 5–10 business days, while secured LAP or machinery loans take 10–21 business days.",
      },
      {
        q: "Can I estimate my monthly EMI before applying?",
        a: "Yes, you can use our online EMI Calculator anytime to plan loan amount, tenure, and monthly repayments.",
      },
    ],
    seo: {
      title: "Business Finance & MSME Loans | Working Capital & LAP | ArthoVista",
      description:
        "Access unsecured business loans, machinery finance, working capital, and loan against property through 25+ partner banks and NBFCs with ArthoVista.",
      canonical: `${siteUrl}/services/business-finance`,
      imageAlt: "ArthoVista Business Finance Services",
    },
  },

  "digital-services": {
    slug: "digital-services",
    path: "/services/digital-services",
    num: "05",
    icon: Laptop2,
    title: "Digital Services",
    badge: "Web Development, SEO, CRM & Growth Marketing",
    tagline: "Turn Your Brand into a High-Converting Digital Growth Engine",
    description:
      "Custom website development, technical SEO, CRM automation, and performance social media built specifically for Indian MSMEs and startups.",
    longDesc:
      "Modern, conversion-focused digital systems engineered for B2B and consumer brands. We build fast, mobile-first websites, organic search pipelines, CRM lead workflows, and measurable social media campaigns.",
    heroImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=75",
    timeline: "7–20 Business Days",
    highlights: [
      { label: "Web Delivery", value: "7–20 Days" },
      { label: "Performance", value: "Mobile-First & SEO Ready" },
      { label: "Lead Capture", value: "CRM & WhatsApp Sync" },
    ],
    subServices: [
      {
        title: "Website Development",
        desc: "Fast, responsive, conversion-optimised websites for service brands, B2B manufacturers, and D2C stores.",
        idealFor: "Businesses launching or modernizing their online presence",
      },
      {
        title: "SEO & Digital Marketing",
        desc: "On-page/technical SEO, Google Business Profile optimization, and targeted ad campaigns for qualified leads.",
        idealFor: "Brands seeking consistent organic & search traffic",
      },
      {
        title: "CRM & Lead Automation",
        desc: "Custom CRM pipelines, automated follow-ups, and WhatsApp lead routing so no enquiry slips through.",
        idealFor: "Sales-driven teams managing inbound enquiries",
      },
      {
        title: "Social Media Management",
        desc: "Consistent brand storytelling and targeted campaigns across LinkedIn, Instagram, and Facebook.",
        idealFor: "B2B & consumer brands building market authority",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Discovery & Funnel Audit",
        desc: "We map your ideal buyers, competitors, keywords, and conversion goals.",
      },
      {
        step: "02",
        title: "Design, Build & Tracking",
        desc: "We craft UI, build responsive pages, and integrate Analytics, Pixel & CRM hooks.",
      },
      {
        step: "03",
        title: "Launch & Growth Optimization",
        desc: "Go live with speed optimization, SEO indexing, and ongoing campaign tuning.",
      },
    ],
    documents: [
      "Brand logo, color palette, and company profile",
      "Product / service catalog and key differentiators",
      "Domain & hosting access (or we help register & configure)",
      "Target cities/states and priority customer segments",
    ],
    deliverables: [
      "Custom mobile-responsive website with SSL & speed optimization",
      "Technical SEO setup with Search Console & GA4 tracking",
      "Google Business Profile setup & local search optimization",
      "Automated enquiry forms & WhatsApp/CRM lead integration",
    ],
    faqs: [
      {
        q: "How long does it take to launch a business website?",
        a: "Most corporate and lead-generation websites are designed, tested, and launched within 7 to 20 business days.",
      },
      {
        q: "Will my website be SEO-friendly and mobile-responsive?",
        a: "Yes. Every site is built mobile-first with clean semantic HTML, metadata, sitemaps, and Core Web Vitals optimization.",
      },
      {
        q: "Can you integrate WhatsApp and our enquiry CRM?",
        a: "Yes, we connect website forms directly to WhatsApp, email notifications, and CRM pipelines.",
      },
      {
        q: "Do you offer ongoing SEO and social media retainers?",
        a: "Yes, we provide flexible monthly growth retainers after launch for SEO, content, and paid campaigns.",
      },
    ],
    seo: {
      title: "Digital Services for MSMEs | Web Development, SEO & CRM | ArthoVista",
      description:
        "Accelerate your online growth with ArthoVista's custom website development, SEO, CRM automation, and social media marketing services.",
      canonical: `${siteUrl}/services/digital-services`,
      imageAlt: "ArthoVista Digital Services",
    },
  },

  compliance: {
    slug: "compliance",
    path: "/services/compliance",
    num: "06",
    icon: ClipboardCheck,
    title: "Compliance",
    badge: "ROC Filings, GST Returns, ITR & Audit Support",
    tagline: "Zero Penalties, Zero Missed Deadlines, Complete Peace of Mind",
    description:
      "Stay 100% compliant with monthly GST filings, annual ROC returns, income tax filings, TDS reconciliation, and statutory audit support.",
    longDesc:
      "Dedicated statutory compliance retainer that protects your company from late fees, notices, and director disqualifications through proactive calendar tracking, reconciliation, and CA/CS-backed filings.",
    heroImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=75",
    timeline: "Monthly / Annual Retainer",
    highlights: [
      { label: "Coverage", value: "GST, ROC & ITR" },
      { label: "Tracking", value: "Proactive Due-Date Alerts" },
      { label: "Support", value: "CA & CS Backed" },
    ],
    subServices: [
      {
        title: "ROC Annual Compliance",
        desc: "AOC-4, MGT-7, DIR-3 KYC, board meeting minutes, and statutory register maintenance with MCA.",
        idealFor: "Private Limited Companies, OPCs & LLPs",
      },
      {
        title: "GST Registration & Filing",
        desc: "GSTR-1, GSTR-3B, GSTR-9 annual returns, ITC GSTR-2B reconciliation, and notice replies.",
        idealFor: "Registered traders, manufacturers & service firms",
      },
      {
        title: "Income Tax & TDS Filings",
        desc: "Corporate & individual ITR filing, advance tax computation, quarterly TDS returns, and tax planning.",
        idealFor: "Founders, firms, startups & growing MSMEs",
      },
      {
        title: "Audit & Inspection Readiness",
        desc: "Clean, audit-ready books and schedules for statutory audits, tax audits, or bank/govt reviews.",
        idealFor: "Businesses scaling above audit thresholds",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Compliance Health Audit",
        desc: "We review past ROC, GST, and ITR filings to spot pending dues or gaps.",
      },
      {
        step: "02",
        title: "Monthly Data & Reconciliation",
        desc: "Share invoices and statements once a month; we reconcile ITC, TDS, and ledgers.",
      },
      {
        step: "03",
        title: "Timely Filing & Acknowledgements",
        desc: "All returns are filed ahead of due dates with organized ARN/SRN records.",
      },
    ],
    documents: [
      "Monthly sales & purchase invoices / registers",
      "Bank statements with transaction narrations",
      "Previous filing acknowledgements (ITR, GSTR-9, AOC-4, MGT-7)",
      "Director / Partner KYC records",
    ],
    deliverables: [
      "Timely monthly / quarterly GST return filings & ITC reports",
      "Annual ROC compliance package (AOC-4, MGT-7, DIR-3 KYC)",
      "Statutory & Tax Audit coordination",
      "Dedicated compliance calendar & advisory support",
    ],
    faqs: [
      {
        q: "Are ROC annual filings mandatory even if there is zero turnover?",
        a: "Yes. Every registered Private Limited Company, OPC, and LLP must file annual MCA returns regardless of revenue to avoid heavy daily penalties.",
      },
      {
        q: "Can you take over compliance mid-year from our previous consultant?",
        a: "Yes, we handle smooth handover, verify historical filings, and regularize any pending returns.",
      },
      {
        q: "Do you help with GST input tax credit (GSTR-2B) mismatches?",
        a: "Yes, monthly reconciliation against GSTR-2B is built into our GST retainer so you don't lose eligible credit.",
      },
      {
        q: "Can I bundle GST, TDS, and ROC into one monthly plan?",
        a: "Yes, our combined compliance retainers cover all recurring filings under a single predictable fee.",
      },
    ],
    seo: {
      title: "Business Compliance Services | ROC, GST & ITR Filing | ArthoVista",
      description:
        "Stay penalty-free with ArthoVista's ROC annual filings, GST return management, income tax returns, and audit support retainers.",
      canonical: `${siteUrl}/services/compliance`,
      imageAlt: "ArthoVista Business Compliance Services",
    },
  },

  "legal-protection": {
    slug: "legal-protection",
    path: "/services/legal-protection",
    num: "07",
    icon: Scale,
    title: "Legal & Protection",
    badge: "Trademark, Copyright, Patent & Legal Advisory",
    tagline: "Protect Your Brand Name, Innovations & Commercial Agreements",
    description:
      "Safeguard your intellectual property and business contracts with trademark registration, copyright protection, patent filing, and legal compliance.",
    longDesc:
      "Comprehensive Intellectual Property (IP) and commercial legal protection for logos, brand names, software code, creative assets, inventions, and vendor/founder agreements under Indian IP offices.",
    heroImage:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=75",
    timeline: "1–3 Days for TM Filing",
    highlights: [
      { label: "TM Filing Speed", value: "1–3 Days (™ Ready)" },
      { label: "IP Coverage", value: "45 Trademark Classes" },
      { label: "Protection", value: "Brand, Code & Patents" },
    ],
    subServices: [
      {
        title: "Trademark Registration",
        desc: "Comprehensive class search, TM application filing (use ™ immediately), objection replies & ® registration.",
        idealFor: "D2C brands, startups & established businesses",
      },
      {
        title: "Copyright Protection",
        desc: "Legal protection for software code, website content, training manuals, videos, and creative works.",
        idealFor: "Tech startups, agencies, educators & publishers",
      },
      {
        title: "Patent Filing",
        desc: "Prior-art search, provisional/complete patent specification drafting, and 20-year exclusivity filing.",
        idealFor: "Hardware, biotech & deep-tech innovators",
      },
      {
        title: "Commercial & Legal Compliance",
        desc: "Founder agreements, NDAs, vendor contracts, privacy/terms drafting, and regulatory checklists.",
        idealFor: "Growing teams formalizing contracts & governance",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "IP Search & Class Mapping",
        desc: "We run a thorough trademark/IP clearance search across relevant NICE classes.",
      },
      {
        step: "02",
        title: "Application & Form TM-48 Filing",
        desc: "Receive your official application number within 1–3 days and start using the ™ symbol.",
      },
      {
        step: "03",
        title: "Examination & Registration",
        desc: "We handle examination responses and journal publication through final ® grant.",
      },
    ],
    documents: [
      "Brand logo, wordmark, or slogan artwork",
      "User Affidavit with proof of prior usage (if already in market)",
      "Signed Power of Attorney (Form TM-48)",
      "Applicant KYC & business incorporation / Udyam certificate (for 50% fee rebate)",
    ],
    deliverables: [
      "Trademark Clearance Search Report",
      "Official TM Application Receipt (enabling ™ usage)",
      "Examination Reply & Hearing Representation support",
      "Registered IP Certificate / Drafted Legal Agreements",
    ],
    faqs: [
      {
        q: "How soon can I use the ™ symbol after applying?",
        a: "Immediately after we file your trademark application and share your official application number (usually within 1–3 business days).",
      },
      {
        q: "Do MSMEs and startups get a government fee discount on trademarks?",
        a: "Yes. Registered MSMEs (with Udyam) and DPIIT-recognized startups get a 50% reduction on official government trademark filing fees.",
      },
      {
        q: "What if the Trademark Registry raises an objection?",
        a: "Our IP team drafts legal examination replies and represents your application through the hearing stage.",
      },
      {
        q: "Can you draft founder agreements and NDAs too?",
        a: "Yes, we draft customized shareholder/founder agreements, NDAs, service contracts, and vendor agreements.",
      },
    ],
    seo: {
      title: "Trademark, Copyright & Legal Protection | ArthoVista",
      description:
        "Protect your brand and IP with ArthoVista's trademark registration, copyright protection, patent filing, and commercial legal compliance services.",
      canonical: `${siteUrl}/services/legal-protection`,
      imageAlt: "ArthoVista Legal and IP Protection Services",
    },
  },
};
