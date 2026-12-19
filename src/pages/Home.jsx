import { Link } from "react-router-dom";
import { useState, lazy, Suspense } from "react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam, clearEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import { useConsultation } from "../context/ConsultationContext";
import {
  Building2, Rocket, HeartHandshake, FileCheck2, Landmark,
  Percent, ArrowRight, Phone, Star, CheckCircle, TrendingUp,
  Shield, Award, Users, BookOpen, Clock, X, CheckCircle2, FileText, Layers,
  Mail, Send, Check, Wallet, ShieldCheck
} from "lucide-react";
import { homeBlogSummaries } from "../data/homeBlogSummaries";
import MarketingConversation from "../components/MarketingConversation";
import ScrollReveal from "../components/ScrollReveal";
import {
  createLocalBusinessSchema,
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";
import StatCard from "../components/StatCard";

const Testimonials = lazy(() => import("../components/Testimonial-home"));
const Achievements = lazy(() => import("../components/Achievement"));

/*  DATA  */
const stats = [
  { value: "500+", label: "Businesses Served", icon: Users },
  { value: "₹50Cr+", label: "Funding Facilitated", icon: TrendingUp },
  { value: "98%", label: "Success Rate", icon: Award },
  { value: "6+", label: "Years Legacy", icon: Shield },
];

const segments = [
  {
    id: "corporates",
    icon: Building2,
    image: "https://images.pexels.com/photos/26834970/pexels-photo-26834970.jpeg?auto=compress&cs=tinysrgb&w=700",
    title: "For Corporates",
    subtitle: "1000+ Employees / ₹250Cr+ Turnover",
    color: "from-blue-600 to-blue-800",
    badge: "Enterprise Advisory",
    description: "End-to-end strategic advisory, statutory governance, large-scale debt syndication, and ROC compliance tailored for mature enterprises and corporate groups.",
    items: [
      "Corporate Compliance & GST",
      "Company Registration (ROC)",
      "Fundraising & Investor Readiness",
      "DPR & Pitch Deck Creation"
    ],
    detailedServices: [
      { name: "ROC & Corporate Compliance", desc: "Secretarial audits, annual ROC filings, board resolutions, and Director KYC governance." },
      { name: "GST Audit & Tax Advisory", desc: "Comprehensive GST health checks, tax optimization, reconciliation, and departmental representation." },
      { name: "Large Debt Syndication & Working Capital", desc: "Consortium banking, term loans up to ₹50Cr+, and working capital credit lines." },
      { name: "Fundraising & Investor Readiness", desc: "Institutional investor pitch decks, bankable DPRs, and company valuation models." },
      { name: "Enterprise Certifications (ISO 27001, 14001, 9001)", desc: "Full-scale information security and environmental management system audits." },
      { name: "IP & Trademark Portfolio Protection", desc: "Multi-class brand registrations, patent filings, and trademark enforcement." },
    ],
    timeline: "3–7 Business Days for initial roadmap",
    deliverables: [
      "Dedicated Partner-level CA/CS team",
      "Statutory compliance & audit reports",
      "Bankable DPR & financial modeling",
      "ROC filings & regulatory approvals",
    ],
    relatedGuides: [
      { title: "Private Limited Company Registration & Process", slug: "private-limited-company-registration" },
      { title: "Venture Capital & Institutional Funding in India", slug: "venture-capital-fund-india" },
      { title: "ISO 27001 & 9001 Certification Guide", slug: "iso-certification-india" },
      { title: "Trademark Registration & Protection in India", slug: "trademark-registration-india" },
    ],
  },
  {
    id: "startups",
    icon: Rocket,
    image: "/startup.webp",
    title: "For Startups & MSMEs",
    subtitle: "Ideation to Growth Stage",
    color: "from-orange-500 to-orange-700",
    badge: "Startup & MSME Growth",
    description: "Turnkey company setup, government margin-money subsidies (PMEGP, PMFME), collateral-free credit (CGTMSE), and licensing for emerging businesses.",
    items: [
      "Business Registration & Setup",
      "Government Schemes & Subsidies",
      "MSME Loans & Funding",
      "Certifications (ISO, FSSAI, etc.)"
    ],
    detailedServices: [
      { name: "Turnkey Company Setup (Pvt Ltd, OPC, LLP)", desc: "Complete incorporation via MCA SPICe+ with zero filing fee concessions up to ₹15L capital." },
      { name: "PMEGP Subsidy (Up to 35% Margin Money)", desc: "Preparation of bankable DPR and subsidy tracking up to ₹50 Lakh project cost." },
      { name: "PMFME Scheme for Food Processors", desc: "35% credit-linked capital subsidy up to ₹10 Lakh for individual food processing units." },
      { name: "CGTMSE Collateral-Free Loans", desc: "Credit guarantee facilitation up to ₹10 Crore without conventional collateral." },
      { name: "FSSAI Food License (2026 Revised Limits)", desc: "Basic registration up to ₹1.5 Cr and State/Central licences with perpetual validity." },
      { name: "Digital Growth & SEO Setup", desc: "High-converting web development, Google Business Profile local SEO, and lead funnels." },
    ],
    timeline: "5–10 Business Days for setup & filings",
    deliverables: [
      "Certificate of Incorporation, PAN & TAN",
      "Udyam MSME Registration Certificate",
      "Detailed Project Report (DPR) for Bank Loans",
      "FSSAI / ISO / Scheme Approval Filings",
    ],
    relatedGuides: [
      { title: "PMEGP Loan: 35% Subsidy & Process", slug: "pmegp-loan-scheme" },
      { title: "PMFME Scheme 2026: 35% Subsidy & ODOP", slug: "pmfme-scheme-2026" },
      { title: "CGTMSE Collateral-Free Credit Guide", slug: "cgtmse-loan-scheme" },
      { title: "One Person Company (OPC) Setup", slug: "opc-registration-india" },
      { title: "FSSAI License 2026 Rules & Thresholds", slug: "fssai-license-india" },
    ],
  },
  {
    id: "ngos",
    icon: HeartHandshake,
    image: "https://images.pexels.com/photos/461049/pexels-photo-461049.jpeg?auto=compress&cs=tinysrgb&w=700",
    title: "For NGOs / Trusts",
    subtitle: "Charitable, SHGs, Trusts",
    color: "from-purple-600 to-purple-800",
    badge: "Non-Profit & Social Impact",
    description: "Complete legal structuring for non-profit organizations, Section 8 companies, charitable trusts, 12A/80G tax exemptions, and government grant access.",
    items: [
      "NGO Registration (Trust/Society/Sec 8)",
      "FCRA Registration & Compliance",
      "Government Grants for NGOs",
      "80G & 12A Certification"
    ],
    detailedServices: [
      { name: "Section 8 Company Incorporation", desc: "Central MCA incorporation without 'Pvt Ltd' suffix; highly preferred for corporate CSR funding." },
      { name: "Trust & Society Registration", desc: "State-level registration with drafted Trust Deed, bylaws, and founding member resolutions." },
      { name: "12A & 80G Tax Exemption Filings", desc: "Securing 100% tax exemption for the NGO and 50% income tax deductions for donors." },
      { name: "FCRA Registration & Prior Permission", desc: "Ministry of Home Affairs compliance to legally receive foreign charitable contributions." },
      { name: "NITI Aayog NGO Darpan Registration", desc: "Mandatory portal enrollment for accessing Central and State ministry grants." },
      { name: "CSR Project Proposals & DPRs", desc: "Drafting high-impact project proposals for corporate CSR grant allocations." },
    ],
    timeline: "7–15 Business Days for incorporation / 30 days for 12A/80G",
    deliverables: [
      "Section 8 License & Certificate of Incorporation",
      "Registered Trust Deed / Society Bylaws",
      "12A and 80G Certificates",
      "NGO Darpan Unique ID",
    ],
    relatedGuides: [
      { title: "Section 8 Company Registration Guide", slug: "section-8-company-registration" },
      { title: "PMFME Seed Capital & SHG Support", slug: "pmfme-scheme-2026" },
      { title: "Copyright Protection for Educational Assets", slug: "copyright-protection-india" },
    ],
  },
];

const quickLinks = [
  {
    icon: FileCheck2,
    title: "Business Registration",
    desc: "Start smart — from OPC and LLP to complete company setup.",
    to: "/services#registration",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Landmark,
    title: "Government Loan Schemes",
    desc: "Explore MSME, PMEGP, Mudra and other funding opportunities.",
    to: "/scheme",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Percent,
    title: "Certifications",
    desc: "Get support with ISO, FSSAI, GeM, GST, Udyam, NSIC and more.",
    to: "/services#certifications",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Wallet,
    title: "Business Finance",
    desc: "Discover business loans, working capital and financial assistance.",
    to: "/services#finance",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Services",
    desc: "Stay compliant with essential statutory and regulatory requirements.",
    to: "/services#compliance",
    color: "bg-blue-50 text-blue-600",
  },
];

/*  SHARED STYLES  */
const sectionHeading = "font-display text-3xl sm:text-4xl lg:text-[45px] font-black leading-[1.18] tracking-normal lg:tracking-[0.01em]";
const eyebrow = "inline-flex items-center gap-2 text-[#C65A2E] text-xs sm:text-sm font-bold tracking-[0.18em] uppercase mb-3 sm:mb-4";

const HOME_SEO = publicSeoPages.home;
const homeStructuredData = createPageStructuredData(
  createSimpleWebPageSchema(HOME_SEO),
  [],
  [createLocalBusinessSchema()]
);

/*  MAIN HOME  */
export default function Home() {
  useDocumentMetadata(HOME_SEO.title, HOME_SEO.description, {
    canonical: HOME_SEO.canonical,
    image: HOME_SEO.image,
    imageAlt: HOME_SEO.imageAlt,
    heroImage: HOME_SEO.heroImage,
  });
  const { openConsultationModal } = useConsultation();
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [homeNewsletterName, setHomeNewsletterName] = useState("");
  const [homeNewsletterEmail, setHomeNewsletterEmail] = useState("");
  const [homeNewsletterStatus, setHomeNewsletterStatus] = useState("idle");
  const [homeNewsletterError, setHomeNewsletterError] = useState("");
  const [homeNewsletterSuccessMsg, setHomeNewsletterSuccessMsg] = useState("");

  return (
    <div className="w-full bg-[#F5F3EB]">
      <script type="application/ld+json">
        {JSON.stringify(homeStructuredData)}
      </script>
      {/*  HERO SECTION  */}
      <section className="relative overflow-hidden">

        {/* Background image (real <img> with fetchPriority=high for faster LCP) */}
        <img
          src="/Artho-Hero-Buildings.webp"
          alt=""
          aria-hidden="true"
          width="1600"
          height="900"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        {/* Soft translucent overlay*/}
        <div className="absolute inset-0 bg-[#F5F3EB]/60 pointer-events-none" />
        <div className="absolute top-20 left-[-100px] w-64 h-64 rounded-full border border-[#142D4E]/[0.06] pointer-events-none" />
        {/* Smooth bottom fade into white Stats section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-white via-white/85 to-transparent z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-6 sm:gap-8 pt-5 lg:pt-4 pb-10 lg:pb-12">
            {/* LEFT CONTENT */}
            <div className="relative z-20 w-full max-w-xl mx-auto text-center lg:text-left lg:max-w-2xl lg:mx-0">

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-7 sm:w-8 h-[2px] bg-[#E96A32]" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.22em] font-bold text-[#475569]">
                  Business Advisory
                </span>
              </div>

              {/* Main heading */}
              <h1
                className="font-display font-bold text-[#142D4E] leading-[1.08] tracking-[-0.035em] sm:tracking-[-0.045em]"
                style={{ fontSize: "clamp(32px, 4.5vw, 60px)" }}
              >
                The Right Guidance <br /> for your next
                <br />
                <span className="block highlight">
                  Business Move
                </span>
              </h1>

              {/* Audience tags */}
              <div className="hidden sm:flex flex-wrap justify-center lg:justify-start gap-2 mt-4">
                {["Startups & MSMEs", "Corporates", "NGOs & Trusts"].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full border border-slate-200 text-[#334155] text-xs font-semibold bg-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 mt-5 sm:mt-6">
                <button
                  onClick={() => openConsultationModal("General Consultation")}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#142D4E] hover:bg-[#1D4774] text-white font-semibold text-sm px-6 py-3 sm:py-3.5 rounded-full transition-all duration-300 shadow-[0_8px_22px_rgba(20,45,78,0.18)] cursor-pointer"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <a
                  href="#achievements"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-white/95 hover:bg-white text-[#142D4E] hover:text-[#E96A32] font-semibold text-sm border border-[#142D4E]/20 hover:border-[#E96A32] shadow-sm transition-all duration-300">
                  <span>View Our Achievements</span>
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

              {/* Trust / service reassurance */}
              <div className="hidden sm:block mt-6 max-w-[490px] mx-auto lg:mx-0 text-left rounded-2xl bg-white/92 backdrop-blur-md border border-slate-200 px-4 py-2.5 shadow-[0_6px_20px_rgba(20,45,78,0.08)]">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2 shrink-0">
                    <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center">
                      <CheckCircle size={14} className="text-blue-700" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#F7E5D9] border-2 border-white flex items-center justify-center">
                      <Building2 size={14} className="text-[#C66A3A]" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center">
                      <Landmark size={14} className="text-[#142D4E]" />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#142D4E]">
                      One partner for multiple business needs
                    </p>
                    <p className="text-xs font-medium text-[#475569] mt-0.5">
                      Registration · Funding · Compliance · Growth
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT CONSULTANT COMPOSITION */}
            <div className="relative z-10 w-full max-w-[540px] lg:max-w-none mx-auto max-[479px]:-mt-24">
              <MarketingConversation />
            </div>
          </div>
        </div>
      </section>

      {/*  STATS SECTION  */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-12">
              <span className={eyebrow}>
                <span className="w-7 h-[2px] bg-[#E96A32]" />
                Our Impact
                <span className="w-7 h-[2px] bg-[#E96A32]" />
              </span>

              <h2 className={`${sectionHeading} text-[#142D4E]`}>
                Empowering Businesses <br />
                <span className="block highlight">Enabling Growth</span>
              </h2>

              <p className="hidden sm:block mt-4 text-base text-[#475569] leading-relaxed">
                The numbers behind our commitment to helping businesses
                grow, access opportunities and achieve more.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="reveal-stagger">
            <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden bg-white border-t border-l border-[#142D4E]/10 shadow-[0_8px_24px_rgba(20,45,78,0.05)]">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <p className="hidden sm:block text-center text-sm text-[#64748B] mt-6">
              Supporting businesses at every stage of their growth journey.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/*  WE SERVE SECTION  */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-[#F5F3EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8 sm:mb-14">
              <span className={eyebrow}>
                <span className="w-7 h-[2px] bg-[#E96A32]" />
                Who We Work With
                <span className="w-7 h-[2px] bg-[#E96A32]" />
              </span>
              <h2 className={`${sectionHeading} text-[#142D4E]`}>
                We Serve{" "}
                <span className="highlight bg-gradient-to-r from-[#F65408] via-[#FF8A24] to-[#C94308] bg-clip-text text-transparent">
                  Every Business
                </span>
              </h2>
              <p className="text-[#64748B] mt-4 max-w-xl mx-auto font-medium text-sm sm:text-base leading-relaxed">
                Tailored consulting and scheme solutions for businesses
                of all sizes, industries and stages of growth.
              </p>
            </div>
          </ScrollReveal>

          {/* Business segment cards */}
          <div className="grid lg:grid-cols-3 gap-5 lg:gap-8 max-w-xl lg:max-w-none mx-auto">
            {segments.map((s, i) => (
              <ScrollReveal key={s.title} className="h-full">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedSegment(s)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedSegment(s);
                    }
                  }}
                  className="service-block group relative flex flex-col h-full rounded-2xl bg-white border border-slate-200 overflow-hidden cursor-pointer shadow-[0_8px_30px_rgba(20,45,78,0.06)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(20,45,78,0.13)] hover:border-[#E96A32]/30"
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  {/* IMAGE AREA */}
                  <div className="relative h-44 sm:h-60 overflow-hidden bg-slate-100">
                    <img
                      src={s.image}
                      alt={s.title}
                      width="700"
                      height="467"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101E36]/90 via-[#101E36]/20 to-transparent" />

                    <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-white/95 backdrop-blur-md border border-white/70 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                      <s.icon size={21} className="text-[#D96836]" />
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#142D4E] text-[10px] font-bold tracking-wide shadow-sm">
                        {s.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="font-display font-bold text-white text-2xl leading-tight drop-shadow-md">
                        {s.title}
                      </h3>
                      <p className="text-white/85 font-medium text-xs mt-1.5">
                        {s.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* CARD CONTENT */}
                  <div className="relative flex flex-col flex-1 p-4 sm:p-6 lg:p-7">
                    <p className="hidden sm:block text-[#475569] text-sm leading-relaxed mb-6">
                      {s.description}
                    </p>
                    <div className="hidden sm:block h-px bg-slate-200 mb-5 transition-colors duration-300 group-hover:bg-[#F4D8C7]" />

                    <ul className="hidden sm:block space-y-3 mb-8">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#475569]">
                          <CheckCircle size={16} className="text-[#E96A32] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSegment(s);
                      }}
                      className="mt-auto w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F5F3EB] text-[#142D4E] border border-slate-200 font-bold text-sm transition-all duration-300 hover:bg-[#142D4E] hover:text-white hover:border-[#142D4E] cursor-pointer"
                    >
                      <span>Explore Solutions</span>
                      <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                    </button>
                  </div>

                  {homeNewsletterStatus === "error" && (
                    <p role="alert" className="text-xs font-semibold text-red-200 bg-red-950/50 border border-red-400/40 rounded-lg px-3 py-2">
                      {homeNewsletterError || "Could not subscribe. Please try again."}
                    </p>
                  )}

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#E96A32] to-[#1D4774] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/*  QUICK LINKS SECTION  */}
      <section
        className="relative overflow-hidden py-12 sm:py-20"
        style={{ background: "linear-gradient(120deg, #0B172B 0%, #101E36 48%, #142D4D 100%)" }}
      >
        <div className="absolute -top-40 -right-32 w-[450px] h-[450px] rounded-full bg-[#E96A32]/10 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center mb-8 sm:mb-14">
              <span className={`${eyebrow} !text-[#F2A16F]`}>
                <span className="w-7 h-[2px] bg-[#E96A32]" />
                Quick Access
                <span className="w-7 h-[2px] bg-[#E96A32]" />
              </span>
              <h2 className={`${sectionHeading} text-white`}>
                Popular{" "}
                <span className="highlight">Services</span>
              </h2>
              <p className="text-blue-100/65 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
                Explore the essential services and expert support
                your business needs to move forward.
              </p>
            </div>
          </ScrollReveal>

          {/* Service grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
            {quickLinks.map((q) => (
              <ScrollReveal key={q.title} className="h-full">
                <Link
                  to={q.to}
                  className="group relative flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-0 h-full sm:min-h-[245px] overflow-hidden bg-white rounded-2xl p-4 sm:p-7 border border-white/70 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] hover:border-[#F2A16F]/50"
                >
                  <div className={`shrink-0 w-12 h-12 rounded-xl ${q.color} flex items-center justify-center sm:mb-6 transition-transform duration-300 group-hover:scale-110`}>
                    <q.icon size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-[#142D4E] text-base sm:text-lg mb-1 sm:mb-2">
                      {q.title}
                    </h3>
                    <p className="text-[#64748B] text-xs sm:text-sm font-medium leading-relaxed">
                      {q.desc}
                    </p>
                  </div>

                  <div className="hidden sm:flex mt-auto pt-6 items-center gap-2 text-[#C65A2E] font-bold text-sm transition-all duration-300 group-hover:gap-3">
                    Explore Service
                    <ArrowRight size={15} />
                  </div>

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#E96A32] to-[#1D4774] transition-all duration-500 group-hover:w-full" />
                </Link>
              </ScrollReveal>
            ))}

            {/* Consultation CTA */}
            <ScrollReveal className="h-full">
              <div
                className="group relative h-full sm:min-h-[245px] rounded-2xl p-5 sm:p-8 overflow-hidden flex flex-col justify-between border border-white/15 shadow-[0_12px_35px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-2 hover:border-[#F2A16F]/50"
                style={{ background: "linear-gradient(135deg, #101E36 0%, #142B4D 55%, #1D4774 100%)" }}
              >
                <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#E96A32]/20 blur-3xl transition-all duration-500 group-hover:bg-[#E96A32]/30" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#F2A16F]">
                      <Phone size={23} />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#F2A16F] border border-[#F2A16F]/30 rounded-full px-3 py-1.5">
                      Let's Talk
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug">
                    Have a business goal in mind?
                  </h3>
                </div>

                <button
                  onClick={() => openConsultationModal("Popular Services Consultation")}
                  className="relative z-10 mt-5 sm:mt-8 w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#E96A32] text-white font-bold text-sm shadow-lg shadow-black/15 transition-all duration-300 hover:bg-[#D85B29] hover:shadow-xl cursor-pointer"
                >
                  Book a Consultation
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section >

      {/* ====== WHY ARTHOVISTA SECTION ====== */}
      < section className="py-12 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto" >
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className={eyebrow}>Why Choose Us</div>
            <h2 className={`${sectionHeading} text-[#142D4E]`}>
              India's Most <span className="highlight">Trusted</span>
              <br />MSME Advisor
            </h2>
            <p className="text-slate-600 mt-4 font-medium leading-relaxed text-sm sm:text-base max-w-2xl mx-auto">
              We combine deep regulatory expertise with a proven track record — helping businesses unlock funding, stay compliant, and scale fast.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8 text-left">
              {[
                { icon: Shield, title: "100% Transparent", desc: "No hidden charges. Clear timelines and pricing." },
                { icon: Award, title: "KVIC Empanelled", desc: "Officially recognized for scheme facilitation." },
                { icon: TrendingUp, title: "₹50Cr+ Facilitated", desc: "Consistent track record of securing funding.", repeated: true },
                { icon: Users, title: "500+ Happy Clients", desc: "Businesses across 24+ states trust us.", repeated: true },
              ].map((f) => (
                <div
                  key={f.title}
                  className={`${f.repeated ? "hidden sm:flex" : "flex"} bg-white border border-slate-200/90 rounded-xl p-4 gap-3 card-3d shadow-xs`}
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                    <f.icon size={18} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="font-bold text-[#142D4E] text-sm">{f.title}</p>
                    <p className="text-slate-600 text-xs font-medium mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden lg:block" style={{ perspective: "1200px" }}>
            <div
              className="rounded-2xl p-6 sm:p-8 text-white text-center border border-white/15 flex flex-col justify-between transition-transform duration-150 ease-out"
              style={{
                background: `
                  radial-gradient(
                    circle at var(--pointer-x, 50%) var(--pointer-y, 50%),
                    rgba(255,255,255,0.14) 0%,
                    transparent 12%
                  ),
                  linear-gradient(135deg, #101E36 0%, #142B4D 55%, #1D4774 100%)
                `,
                minHeight: "350px",
                transform: "rotateX(0deg) rotateY(0deg)",
                transformStyle: "preserve-3d",
                transformOrigin: "center center",
                boxShadow: "0 12px 24px -14px rgba(16, 30, 54, 0.5)",
                willChange: "transform",
              }}
              onPointerMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const rotateY = (x - 0.5) * 16;
                const rotateX = (0.5 - y) * 16;
                card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                card.style.setProperty("--pointer-x", `${x * 100}%`);
                card.style.setProperty("--pointer-y", `${y * 100}%`);
              }}
              onPointerLeave={(e) => {
                const card = e.currentTarget;
                card.style.transform = "rotateX(0deg) rotateY(0deg)";
                card.style.setProperty("--pointer-x", "50%");
                card.style.setProperty("--pointer-y", "50%");
              }}
            >
              <div>
                <div className="text-6xl font-display font-black text-white">98%</div>
                <p className="text-white mt-3 font-bold text-base">
                  Application Success Rate
                </p>
                <div className="mt-9 grid grid-cols-3 gap-3">
                  {["₹50Cr+ Funded", "500+ Clients", "6+ Years"].map((t) => (
                    <div key={t} className="bg-white/10 rounded-lg p-3 border border-white/15 backdrop-blur-sm">
                      <p className="text-xs font-bold text-white">{t}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/contact" className="btn-primary-3d mt-9 w-full justify-center shadow-lg shadow-orange-900/20">
                Start Today <ArrowRight size={15} />
              </Link>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-white border border-slate-200 rounded-xl shadow-lg p-3 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center">
                <CheckCircle size={14} className="text-blue-600" />
              </div>
              <span className="text-xs font-bold text-slate-800">PMEGP Approved!</span>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-white border border-slate-200 rounded-xl shadow-lg p-3 flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-50 rounded-full flex items-center justify-center">
                <Star size={14} className="text-orange-500 fill-orange-500" />
              </div>
              <span className="text-xs font-bold text-slate-800">5-Star Rated</span>
            </div>
          </div>
        </div>
      </section >

      {/* ====== RESOURCES SECTION (BLOGS & NEWSLETTER) ====== */}
      < section
        id="resources"
        className="py-12 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-slate-200"
      >
        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between text-center lg:text-left mb-8 sm:mb-10 gap-5">
          <div>
            <div className={eyebrow}>Enterprise Knowledge & Intelligence</div>
            <h2 className={`${sectionHeading} text-[#142D4E]`}>
              Resources <span className="highlight">Hub</span>
            </h2>
            <p className="text-slate-600 mt-3 font-medium text-sm sm:text-base max-w-2xl leading-relaxed">
              Explore in-depth MSME blogs, regulatory guides, and subscribe to our weekly Gazette newsletter.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3 shrink-0">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-[#142D4E] hover:text-[#E96A32] bg-white px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-xs shadow-sm hover:border-[#E96A32]/50 hover:shadow-md transition-all duration-300"
            >
              <BookOpen size={15} className="text-[#E96A32]" />
              Blogs
            </Link>
            <Link
              to="/newsletter"
              className="inline-flex items-center gap-2 text-white bg-[#142D4E] hover:bg-[#1D4774] px-4 py-2.5 rounded-xl font-bold text-xs shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Mail size={15} className="text-white" />
              Newsletter
            </Link>
          </div>
        </div>

        {/* SUBSECTION 1: BLOGS & GUIDES */}
        <div className="mb-10 sm:mb-16">
          <div className="flex items-center justify-between gap-3 mb-6 pb-3 border-b border-slate-200">
            <h3 className="font-display font-bold text-base sm:text-lg text-[#142D4E] flex items-center gap-2">
              <BookOpen size={19} className="text-[#E96A32] shrink-0" />
              Latest Blogs & Scheme Guides
            </h3>
            <Link
              to="/blogs"
              className="shrink-0 text-xs font-bold text-[#C65A2E] hover:text-[#142D4E] transition-colors"
            >
              View All 20+ Articles →
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
            {homeBlogSummaries.map((post, i) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className={`${i > 0 ? "hidden sm:flex" : "flex"} group bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-[0_3px_14px_rgba(15,23,42,0.04)] hover:border-[#E96A32]/50 hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)] transition-all duration-300 flex-col justify-between hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-4 font-medium gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#142D4E] border border-blue-100 font-bold text-[11px]">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-[#142D4E] text-base group-hover:text-[#C65A2E] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h4>

                  <p className="mt-3 text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#C65A2E] group-hover:text-[#142D4E] transition-colors">
                  <span>Read Full Guide</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* SUBSECTION 2: NEWSLETTER */}
        <div
          className="relative rounded-3xl p-5 sm:p-9 lg:p-11 text-white border border-[#29445A] shadow-[0_14px_40px_rgba(20,45,78,0.16)] overflow-hidden"
          style={{ background: "linear-gradient(120deg, #142D4E 0%, #193B50 48%, #1D4774 100%)" }}
        >
          <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-blue-400/[0.12] blur-[85px] pointer-events-none" />
          <div className="absolute -bottom-28 left-1/3 w-72 h-72 rounded-full bg-orange-400/[0.09] blur-[90px] pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-center relative z-10">
            {/* Newsletter information */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.09] border border-white/15 text-[#FFD5A6] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                <Mail size={14} />
                Weekly MSME Gazette
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-[34px] text-white leading-tight tracking-tight max-w-xl mx-auto lg:mx-0">
                Never Miss a{" "}
                <span className="bg-gradient-to-r from-[#FFB36B] via-[#F58A35] to-[#FFD5A6] bg-clip-text text-transparent">
                  New Subsidy
                </span>{" "}
                or Scheme Deadline
              </h3>

              <p className="text-slate-200/90 text-sm sm:text-base leading-relaxed font-normal max-w-xl mx-auto lg:mx-0">
                Every Tuesday morning, get curated notifications on KVIC grants,
                interest subventions, bank loan schemes, and GST compliance changes
                delivered straight to your email.
              </p>

              <div className="hidden sm:flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 pt-3 text-xs text-slate-200 font-medium">
                {["25,000+ Subscribers", "Free DPR Checklist Included", "Zero Spam Policy"].map((t) => (
                  <span key={t} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#FFB36B]" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Newsletter subscription form */}
            <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none bg-white/[0.09] backdrop-blur-md p-5 sm:p-7 rounded-2xl border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
              {homeNewsletterStatus === "success" ? (
                <div className="text-center py-4 space-y-3 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-[#E96A32] text-white flex items-center justify-center mx-auto shadow-lg">
                    <Check size={22} />
                  </div>
                  <h4 className="font-bold text-white text-lg">Check Your Inbox!</h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {homeNewsletterSuccessMsg || "We sent a confirmation link to your email. Please click it to complete your subscription."}
                  </p>
                  <button
                    onClick={() => {
                      setHomeNewsletterStatus("idle");
                      setHomeNewsletterSuccessMsg("");
                      clearEnquirySuccessParam();
                    }}
                    className="text-xs font-bold text-[#FFB36B] hover:text-white hover:underline pt-2 cursor-pointer transition-colors"
                  >
                    Subscribe another email
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const name = homeNewsletterName.trim();
                    const email = homeNewsletterEmail.trim();
                    if (!name) {
                      setHomeNewsletterStatus("error");
                      setHomeNewsletterError("Please enter your name.");
                      return;
                    }
                    if (!email) return;
                    setHomeNewsletterStatus("submitting");
                    setHomeNewsletterError("");
                    try {
                      const res = await fetch("/api/newsletter/subscribe", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name, email }),
                      });
                      const data = await res.json().catch(() => ({}));
                      if (!res.ok || !data?.ok) {
                        setHomeNewsletterStatus("error");
                        setHomeNewsletterError(data?.error || "Could not subscribe. Please try again.");
                        return;
                      }
                      setHomeNewsletterSuccessMsg(data?.message || "");
                      setHomeNewsletterStatus("success");
                      setEnquirySuccessParam();
                      setHomeNewsletterName("");
                      setHomeNewsletterEmail("");
                    } catch {
                      setHomeNewsletterStatus("error");
                      setHomeNewsletterError("Network error. Please try again.");
                    }
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">
                      Get the Gazette in Your Inbox
                    </label>
                    <p className="text-xs text-slate-300">
                      Enter your name and email to receive our weekly business updates.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <input
                      type="text"
                      required
                      value={homeNewsletterName}
                      onChange={(e) => {
                        setHomeNewsletterName(e.target.value);
                        if (homeNewsletterStatus === "error") {
                          setHomeNewsletterStatus("idle");
                          setHomeNewsletterError("");
                        }
                      }}
                      placeholder="Your full name"
                      aria-label="Your full name"
                      className="w-full px-4 py-3.5 bg-white text-slate-900 border border-white/30 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E96A32] focus:border-transparent font-medium transition-all"
                    />
                    <input
                      type="email"
                      required
                      value={homeNewsletterEmail}
                      onChange={(e) => {
                        setHomeNewsletterEmail(e.target.value);
                        if (homeNewsletterStatus === "error") {
                          setHomeNewsletterStatus("idle");
                          setHomeNewsletterError("");
                        }
                      }}
                      placeholder="founder@company.com"
                      aria-label="Email address"
                      className="w-full px-4 py-3.5 bg-white text-slate-900 border border-white/30 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E96A32] focus:border-transparent font-medium transition-all"
                    />

                    <button
                      type="submit"
                      disabled={homeNewsletterStatus === "submitting"}
                      className="w-full px-5 py-3.5 rounded-xl bg-[#E96A32] hover:bg-[#D85B29] text-white font-bold text-sm shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Send size={15} />
                      <span>
                        {homeNewsletterStatus === "submitting" ? "Joining..." : "Subscribe to Gazette"}
                      </span>
                      {homeNewsletterStatus !== "submitting" && <ArrowRight size={15} />}
                    </button>
                  </div>

                  {homeNewsletterStatus === "error" && (
                    <p role="alert" className="text-xs font-semibold text-red-200 bg-red-950/50 border border-red-400/40 rounded-lg px-3 py-2">
                      {homeNewsletterError || "Could not subscribe. Please try again."}
                    </p>
                  )}

                  <p className="text-[11px] text-slate-300 text-center font-normal">
                    Free weekly digest · 100% privacy · Unsubscribe anytime
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section >

      {/*  TESTIMONIALS (hidden on phones to shorten the page)  */}
      <div className="hidden sm:block">
        <Suspense fallback={<div className="min-h-[420px] bg-[#101E36]" aria-hidden="true" />}>
          <Testimonials />
        </Suspense>
      </div>
      {/* Success Stories */}
      <Suspense fallback={<div className="min-h-[560px] bg-[#F5F3EB]" aria-hidden="true" />}>
        <Achievements />
      </Suspense>

      {/*  SEGMENT DETAIL MODAL  */}
      {/*  SEGMENT DETAIL MODAL: phone = bottom sheet, tablet/desktop = centred ====== */}
      {
        selectedSegment && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6 bg-[#0B172B]/80 backdrop-blur-sm animate-fade-in"
            onClick={() => setSelectedSegment(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="segment-title"
              className="relative flex flex-col w-full max-w-2xl lg:max-w-5xl max-h-[92dvh] sm:max-h-[88dvh] overflow-hidden bg-[#F5F3EB] rounded-t-3xl sm:rounded-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header (stays visible while scrolling) */}
              <div
                className="relative shrink-0 p-4 pr-14 sm:p-6 sm:pr-16"
                style={{ background: "linear-gradient(135deg, #101E36 0%, #142B4D 55%, #1D4774 100%)" }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedSegment(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-[#E96A32] text-white flex items-center justify-center shrink-0">
                    <selectedSegment.icon size={24} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#F2A16F]">
                      {selectedSegment.badge}
                    </p>
                    <h3 id="segment-title" className="font-display font-black text-xl sm:text-3xl text-white leading-tight">
                      {selectedSegment.title}
                    </h3>
                    <p className="text-blue-100/80 text-xs sm:text-sm font-medium mt-0.5">
                      {selectedSegment.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scrollable body: one column on phone/tablet, two on desktop */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain custom-scrollbar p-4 sm:p-6">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                  {selectedSegment.description}
                </p>

                <div className="grid lg:grid-cols-[1.7fr_1fr] gap-5 items-start">
                  {/* Services */}
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C65A2E] mb-3">
                      <Layers size={14} /> Included Services
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3">
                      {selectedSegment.detailedServices.map((srv) => (
                        <div
                          key={srv.name}
                          className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#E96A32]/40 transition-colors"
                        >
                          <p className="flex items-start gap-2 font-bold text-[#142D4E] text-sm leading-snug">
                            <CheckCircle size={15} className="text-[#E96A32] mt-0.5 shrink-0" />
                            <span>{srv.name}</span>
                          </p>
                          <p className="text-xs text-slate-600 mt-1.5 ml-[23px] leading-relaxed">
                            {srv.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Side panel */}
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white border border-slate-200 border-l-4 border-l-[#E96A32]">
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C65A2E] mb-1.5">
                        <Clock size={14} /> Turnaround
                      </p>
                      <p className="text-sm font-bold text-[#142D4E]">
                        {selectedSegment.timeline}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-slate-200">
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C65A2E] mb-2.5">
                        <FileText size={14} /> Key Deliverables
                      </p>
                      <ul className="space-y-2">
                        {selectedSegment.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                            <CheckCircle2 size={14} className="text-[#1D4774] shrink-0" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selectedSegment.relatedGuides && (
                      <div className="p-4 rounded-xl bg-white border border-slate-200">
                        <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C65A2E] mb-1">
                          <BookOpen size={14} /> Related Guides
                        </h4>
                        <div className="divide-y divide-slate-100">
                          {selectedSegment.relatedGuides.map((guide) => (
                            <Link
                              key={guide.slug}
                              to={`/blog/${guide.slug}`}
                              onClick={() => setSelectedSegment(null)}
                              className="group flex items-center justify-between gap-3 py-2.5 text-xs font-bold text-[#142D4E] hover:text-[#C65A2E] transition-colors"
                            >
                              <span>{guide.title}</span>
                              <ArrowRight size={13} className="shrink-0 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer (stays visible) */}
              <div className="shrink-0 flex items-center justify-between gap-3 bg-white border-t border-slate-200 p-3 sm:px-6 sm:py-4">
                <p className="hidden sm:block text-xs text-slate-600 font-medium">
                  Need tailored consultation for <span className="text-[#142D4E] font-bold">{selectedSegment.title}</span>?
                </p>
                <div className="flex gap-2 w-full sm:w-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedSegment(null)}
                    className="px-4 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold transition cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const segTitle = `${selectedSegment.title} Leads`;
                      setSelectedSegment(null);
                      openConsultationModal(segTitle);
                    }}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E96A32] hover:bg-[#D85B29] text-white text-xs font-bold shadow-md transition cursor-pointer"
                  >
                    Book a Strategy Call <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
}