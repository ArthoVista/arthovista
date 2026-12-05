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
    tag: "Subsidy rates vary",
    timeline: "Varies by application",
    type: "Manufacturing / Service",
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
    color: "from-emerald-600 to-teal-800",
    features: ["Shishu, Kishore and Tarun", "Tarun Plus option", "Collateral-free loans", "Lender-set terms"],
    detailPath: "/government-schemes/mudra",
  },
  {
    code: "STAND-UP INDIA",
    name: "Stand-Up India Scheme",
    amount: "₹10 Lakh–₹1 Crore",
    amountLabel: "Loan amount, subject to lender assessment",
    tag: "SC/ST & Women Focused",
    timeline: "Varies by application",
    type: "Greenfield Projects",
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
];

export default function GovernmentSchemes() {
  useDocumentMetadata(SEO_PAGE.title, SEO_PAGE.description, {
    canonical: SEO_PAGE.canonical,
    image: SEO_PAGE.image,
    imageAlt: "ArthoVista government scheme guidance",
    heroImage: SEO_PAGE.heroImage,
  });
  const [openFaq, setOpenFaq] = useState(0);

  const { openConsultationModal } = useConsultation();

  return (
    <div>
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, schemeFaqs.map(({ q, a }) => ({
          question: q,
          answer: a,
        }))))}
      </script>

      {/* ====== HERO ====== */}
      <section className="relative py-16 px-6 border-b border-slate-200">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="eyebrow">Government Initiatives</div>
          <h1
            className="font-display font-black text-slate-900 mt-2"
            style={{ fontSize: "clamp(30px, 5vw, 54px)" }}
          >
            Government <span className="highlight">Schemes</span>
          </h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto font-normal leading-relaxed">
            Unlock financial assistance, subsidies, and credit guarantee schemes designed to empower MSMEs and innovative startups across India.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <button
              onClick={() => openConsultationModal("Government Schemes & Subsidies Leads")}
              className="btn-3d inline-flex items-center gap-2 bg-gradient-to-r from-green-500 via-blue-500 to-green-500 hover:opacity-95 text-white font-bold text-sm px-6 py-3 rounded-xl cursor-pointer shadow-md shadow-green-500/20"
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
              Our team can discuss your business and provide guidance on relevant scheme requirements and possible next steps.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schemes.map((s) => (
              <div key={s.code} className="rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-md hover:border-teal-500 hover:shadow-lg transition-all">
                {/* Card Header */}
                <div className={`bg-gradient-to-br ${s.color} p-6`}>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-black text-white text-xs bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-wider">
                      {s.type}
                    </span>
                    <span className="text-teal-100 text-xs font-semibold bg-white/15 px-2.5 py-0.5 rounded-full">{s.tag}</span>
                  </div>
                  <h3 className="font-display font-black text-white text-2xl mt-4 drop-shadow-xs">{s.code}</h3>
                  <p className="text-white text-xs mt-1 line-clamp-1 font-semibold">{s.name}</p>
                  <div className="text-white font-black text-3xl mt-2 drop-shadow-xs">{s.amount}</div>
                  <div className="text-white/80 text-xs mt-0.5">{s.amountLabel}</div>
                </div>

                {/* Card Body */}
                <div className="p-5 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs text-slate-500 font-semibold">
                      Processing time
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                      <Clock size={11} className="text-teal-600" />
                      {s.timeline}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {s.features.map((f) => (
                      <div key={f} className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                        <CheckCircle size={12} className="text-teal-600 shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openConsultationModal(
                          s.code === "PM-FME" ? "PM-FME" : `${s.code} Scheme Leads`
                        )
                      }
                      className="btn-3d flex-1 text-center bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2.5 rounded-lg transition-all cursor-pointer shadow-md shadow-teal-500/20"
                    >
                      Enquire Now
                    </button>
                    <Link
                      to={s.detailPath}
                      aria-label={`${s.code === "MUDRA LOAN" ? "Mudra" : s.code} scheme details`}
                      className="flex-1 text-center border border-slate-200 text-slate-700 hover:text-slate-900 text-xs font-bold py-2.5 rounded-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-1 cursor-pointer shadow-2xs"
                    >
                      <span>
                        {s.code === "MUDRA LOAN" ? "Mudra" : s.code} scheme details
                      </span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
            <a href="tel:+919899902568" className="btn-outline-white-3d">
              +91 98999 02568
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
