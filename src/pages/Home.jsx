import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { useConsultation } from "../context/ConsultationContext";
import {
  Building2, Rocket, HeartHandshake, FileCheck2, Landmark,
  Percent, ArrowRight, Phone, Star, CheckCircle, TrendingUp,
  Shield, Award, Users, BookOpen, Clock, X, Sparkles, CheckCircle2, FileText, Layers,
  Mail, Send, Check, Wallet, ShieldCheck
} from "lucide-react";
import { homeBlogSummaries } from "../data/homeBlogSummaries";
import MarketingConversation from "../components/MarketingConversation";
import Testimonials from "../components/Testimonial-home";
import Achievements from "../components/Achievement";
// import { StatCard } from "../components/home-stats";
import ScrollReveal from "../components/ScrollReveal";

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
    image: "https://images.pexels.com/photos/26834970/pexels-photo-26834970.jpeg",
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
    image: "startup.png",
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
    image: "https://images.pexels.com/photos/461049/pexels-photo-461049.jpeg",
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
    to: "/government-schemes",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Percent,
    title: "Certifications",
    desc: "Get support with ISO, FSSAI, GeM, GST, Udyam, NSIC and more.",
    to: "/services#certifications",
    color: "bg-green-50 text-green-600",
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
    color: "bg-green-50 text-green-600",
  },
];

// const testimonials = [
//   { quote: "ArthoVista helped us secure MSME funding through PMEGP scheme. Their team was very professional and guided us at every step.", name: "Ramesh Patel", role: "Founder, Digital Fresh", rating: 5 },
//   { quote: "Their expertise in company registration and compliance saved us months of effort. Highly recommended for every entrepreneur.", name: "Priya Mehta", role: "Co-Founder, TechBridge", rating: 5 },
//   { quote: "Got our NGO registered and 80G certification done within weeks. Their team was very responsive and knowledgeable.", name: "Amit Sharma", role: "Trustee, Asha Foundation", rating: 5 },
// ];

/*  COUNTER HOOK  */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setCount(target);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const num = parseInt(target.replace(/\D/g, "")) || 0;
          if (!num) { setCount(target); return; }
          const step = num / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= num) {
              setCount(target);
              clearInterval(timer);
            } else {
              const prefix = target.replace(/[\d.]+/, "");
              setCount(Math.floor(start) + (prefix.includes("+") ? "" : ""));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/*  STAT CARD  */
function StatCard({ value, label, icon: Icon }) {
  const { count, ref } = useCountUp(value);
  return (
    <div
      ref={ref}
      className="group relative flex flex-col items-center justify-center text-center px-4 py-6 sm:px-5 sm:py-7 border-r border-b border-[#173D32]/12 transition-colors duration-300 hover:bg-white/80"
    >
      <div
        className="mb-3 w-10 h-10 rounded-xl flex items-center justify-center
          bg-[#E96A32]/10 text-[#D96836]
          transition-transform duration-300 group-hover:bg-[#E96A32]/15 group-hover:scale-105"
      >
        <Icon size={20} strokeWidth={1.9} />
      </div>

      <div className="font-display text-3xl sm:text-[34px] lg:text-[38px] font-black text-[#173D32] tracking-tight tabular-nums leading-none">
        {count || value}
      </div>
      <div className="mt-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#3E5247]">
        {label}
      </div>
    </div>
  );
}

/*  MAIN HOME  */
export default function Home() {
  useDocumentMetadata(
    "ArthoVista | MSME, Loans & Government Scheme Consultants",
    "ArthoVista helps MSMEs and startups with business consulting, loans, government schemes, funding and financial support across India."
  );
  const { openConsultationModal } = useConsultation();
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [homeNewsletterEmail, setHomeNewsletterEmail] = useState("");
  const [homeNewsletterStatus, setHomeNewsletterStatus] = useState("idle");

  return (
    <div className="w-full bg-[#F5F3EB]">
      {/*  HERO SECTION  */}
      <section className="relative overflow-hidden ">

        {/* Background image */}
        <div
          className="absolute inset-0 bg-[url('/Artho-Hero-Buildings.webp')] bg-cover bg-center" />
        {/* Soft translucent overlay for legibility on smaller screens */}
        <div className="absolute inset-0 bg-[#F5F3EB]/45 lg:bg-transparent pointer-events-none" />
        {/* Subtle background details */}
        <div className="absolute top-0 right-0 w-[45%] h-full pointer-events-none" />
        <div className="absolute top-20 left-[-100px] w-64 h-64 rounded-full border border-[#173D32]/[0.06] pointer-events-none" />
        {/* Smooth bottom fade into white Stats section (no border seam) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-white via-white/85 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center 
          gap-8 sm:gap-10 lg:gap-8 pt-8 sm:pt-12 lg:pt-14 pb-12 sm:pb-14 lg:pb-16">
            {/* LEFT CONTENT */}
            <div className="relative z-20 w-full max-w-xl mx-auto lg:max-w-2xl lg:mx-0">

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-5 sm:mb-7">
                <span className="w-7 sm:w-8 h-[2px] bg-[#E96A32]" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.22em] font-bold text-[#64816E]">
                  Business Advisory · Across India
                </span>
              </div>

              {/* Main heading */}
              <h1 className="font-display font-bold text-[#173D32] leading-[1.08] tracking-[-0.035em] sm:tracking-[-0.045em]"
                style={{ fontSize: "clamp(32px, 4.8vw, 66px)" }}>
                The right guidance
                <br />
                for your next
                <span className="block highlight">
                  business move
                </span>
              </h1>

              {/* Description Card */}
              <div className="mt-5 sm:mt-6 w-full max-w-[530px] rounded-2xl shadow-[0_6px_20px_rgba(23,61,50,0.9)] border border-[#D8E1D7] border-l-4 border-l-[#E96A32] bg-[#FAF9F5]/85 backdrop-blur-md px-4 py-3.5 sm:px-5 sm:py-4 shadow-[0_8px_24px_rgba(23,61,50,0.06)]">
                <p className="text-sm sm:text-base lg:text-[17px] text-[#3E5247]  font-medium leading-[1.75] sm:leading-[1.8]">
                  From business registrations and certifications to funding
                  opportunities and growth solutions, we help businesses move
                  forward with clarity and confidence.
                </p>
              </div>

              {/* Audience tags */}
              <div className="flex flex-wrap gap-2 mt-5 sm:mt-6">
                {[
                  "Startups & MSMEs",
                  "Corporates",
                  "NGOs & Trusts",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full border border-[#D8E1D7] text-[#456050] text-[11px] sm:text-xs font-semibold bg-white/70"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mt-6 sm:mt-8">

                <button
                  onClick={() => openConsultationModal("General Consultation")}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#173D32] hover:bg-[#245443] text-white font-semibold text-sm px-6 py-3.5 sm:py-4 rounded-full transition-all duration-300 shadow-[0_8px_22px_rgba(23,61,50,0.16)] hover:shadow-[0_12px_28px_rgba(23,61,50,0.23)] cursor-pointer"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                <a
                  href="#achievements"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#173D32] hover:text-[#E96A32] font-semibold text-sm border border-[#173D32]/20 hover:border-[#E96A32] shadow-sm transition-all duration-300"
                >
                  <span>View Our Achievements</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>

              </div>

              {/* Trust / service reassurance */}
              <div className="mt-7 sm:mt-8 max-w-[490px] rounded-2xl bg-white/92 backdrop-blur-md border border-[#D8E1D7] px-4 py-3 shadow-[0_6px_20px_rgba(23,61,50,0.9)]">

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2 shrink-0">
                    <div className="w-8 h-8 rounded-full bg-[#DDE8DB] border-2 border-white flex items-center justify-center">
                      <CheckCircle size={14} className="text-[#356347]" />
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[#F7E5D9] border-2 border-white flex items-center justify-center">
                      <Building2 size={14} className="text-[#C66A3A]" />
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[#E7E8DC] border-2 border-white flex items-center justify-center">
                      <Landmark size={14} className="text-[#687D56]" />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[#173D32]">
                      One partner for multiple business needs
                    </p>
                    <p className="text-[11px] sm:text-xs font-medium text-[#3E5247] mt-0.5">
                      Registration · Funding · Compliance · Growth
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* RIGHT CONSULTANT COMPOSITION */}
            <div className="relative z-10 w-full max-w-[540px] lg:max-w-none mx-auto">
              <MarketingConversation />
            </div>
          </div>
        </div>
      </section>

      {/*  STATS SECTION  */}
      <section className="relative overflow-hidden bg-white pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
        <div className="relative z-10 max-w-6xl mx-auto px-6">


          <ScrollReveal>
            <div className="text-center max-w-5xl max-h-6xl  mx-auto mb-10 lg:mb-12">

              <span className="inline-flex items-center gap-2 text-[#C65A2E] text-xs font-bold tracking-[0.2em] uppercase mb-4">
                <span className="w-7 h-[2px] bg-[#E96A32]" />
                Our Impact
                <span className="w-7 h-[2px] bg-[#E96A32]" />
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[55px] font-black 
              text-[#173D32] leading-[1.2]">
                <span className="block whitespace-nowrap lg:py-2">
                  Empowering Businesses
                </span>
                <span className="block highlight whitespace-nowrap md:mt-2 lg:mt-4 lg:py-3">
                  Enabling Growth
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#52645C] leading-relaxed">
                The numbers behind our commitment to helping businesses
                grow, access opportunities and achieve more.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="reveal-stagger">
            <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden bg-white/60 border-t border-l border-[#173D32]/12 shadow-[0_8px_24px_rgba(23,61,50,0.04)]">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <p className="text-center text-xs sm:text-sm text-[#64746C] mt-6">
              Supporting businesses at every stage of their growth journey.
            </p>
          </ScrollReveal>

        </div>
      </section>
      {/*  WE SERVE SECTION  */}
      <section className="py-20 sm:py-24 px-6 bg-[#F5F3EB]">
        <div className="max-w-7xl mx-auto">

          {/* Section heading */}
          <ScrollReveal>
            <div className="text-center mb-14 lg:mb-16">
              <span className="inline-flex items-center gap-2 text-[#C65A2E] text-xs sm:text-sm font-bold tracking-[0.18em] uppercase mb-4">
                <span className="w-7 h-[2px] bg-[#E96A32]" />
                Who We Work With
                <span className="w-7 h-[2px] bg-[#E96A32]" />
              </span>
              <h2 className="section-title text-[#173D32]">
                We Serve{" "}
                <span className="highlight bg-gradient-to-r from-[#F65408] via-[#FF8A24] to-[#C94308] bg-clip-text text-transparent">
                  Every Business
                </span>
              </h2>

              <p className="text-[#64746C] mt-4 max-w-xl mx-auto font-medium text-sm sm:text-base leading-relaxed">
                Tailored consulting and scheme solutions for businesses
                of all sizes, industries and stages of growth.
              </p>
            </div>
          </ScrollReveal>

          {/* Business segment cards */}
          <div className="grid md:grid-cols-3 gap-7 lg:gap-8">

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
                  className="service-block group relative h-full rounded-2xl bg-white
              border border-[#E7E9E1] overflow-hidden cursor-pointer
              shadow-[0_8px_30px_rgba(23,61,50,0.06)]
              transition-all duration-500 ease-out
              hover:-translate-y-2
              hover:shadow-[0_22px_45px_rgba(23,61,50,0.13)]
              hover:border-[#E96A32]/30"
                  style={{
                    animationDelay: `${i * 150}ms`,
                  }}
                >

                  {/* IMAGE AREA */}
                  <div className="relative h-56 sm:h-60 overflow-hidden bg-[#EAEDE6]">

                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-105"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t
                from-[#102A25]/90 via-[#102A25]/20 to-transparent"
                    />

                    {/* Floating icon */}
                    <div className="absolute top-5 left-5 w-11 h-11 rounded-xl
                bg-white/95 backdrop-blur-md
                border border-white/70
                flex items-center justify-center
                shadow-lg transition-all duration-300
                group-hover:-translate-y-1"
                    >
                      <s.icon size={21} className="text-[#D96836]" />
                    </div>

                    {/* Category badge */}
                    <div className="absolute top-5 right-5">
                      <span className="px-3 py-1.5 rounded-full
                  bg-white/90 backdrop-blur-md
                  text-[#173D32] text-[10px] font-bold
                  tracking-wide shadow-sm"
                      >
                        {s.badge}
                      </span>
                    </div>

                    {/* Image title */}
                    <div className="absolute bottom-5 left-6 right-6">
                      <h3 className="font-display font-bold text-white text-2xl
                  leading-tight drop-shadow-md"
                      >
                        {s.title}
                      </h3>

                      <p className="text-white/85 font-medium text-xs mt-1.5">
                        {s.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* CARD CONTENT */}
                  <div className="relative p-6 lg:p-7">
                    <p className="text-[#52645C] text-sm leading-relaxed mb-6 min-h-[60px]">
                      {s.description}
                    </p>
                    <div className="h-px bg-[#E9EDE8] mb-5 transition-colors duration-300 group-hover:bg-[#F4D8C7]" />

                    {/* Solutions list */}
                    <ul className="space-y-3">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5text-sm font-medium text-[#52645C]">
                          <CheckCircle size={16} className="text-[#16835D] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Explore button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSegment(s);
                      }}
                      className="mt-8 w-full flex items-center justify-between px-4 py-3.5 rounded-xl
                  bg-[#F5F3EB] text-[#173D32] border border-[#E5E8DF] font-bold text-sm
                  transition-all duration-300 hover:bg-[#173D32] hover:text-white hover:border-[#173D32] cursor-pointer"
                    >
                      <span>Explore Solutions</span>

                      <ArrowRight size={17} className="transition-transform duration-300
                    group-hover:translate-x-1.5"/>
                    </button>
                  </div>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#E96A32] to-[#16835D]
              scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"/>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/*  QUICK LINKS SECTION  */}
      <section className="relative overflow-hidden py-20 sm:py-24"
        style={{ background: "linear-gradient(120deg, #0B172B 0%, #101E36 48%, #142D4D 100%)", }}>
        {/* Background decoration */}
        <div className="absolute -top-40 -right-32 w-[450px] h-[450px] rounded-full bg-[#E96A32]/10 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 w-[400px] h-[400px] rounded-full bg-[#16835D]/10 blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">

          {/* Heading */}
          <ScrollReveal>
            <div className="text-center mb-14">

              <span className="inline-flex items-center gap-2 text-[#F2A16F] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                <span className="w-7 h-[2px] bg-[#E96A32]" />
                Quick Access
                <span className="w-7 h-[2px] bg-[#E96A32]" />
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[45px] font-bold text-white leading-tight tracking-tight mt-4">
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

            {quickLinks.map((q, i) => (
              <ScrollReveal key={q.title} className="h-full">
                <Link
                  to={q.to}
                  className="group relative flex flex-col h-full min-h-[245px]
              bg-white rounded-2xl p-6 sm:p-7
              border border-white/70
              shadow-[0_8px_30px_rgba(0,0,0,0.12)]
              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)]
              hover:border-[#F2A16F]/50"
                >

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl ${q.color}
                flex items-center justify-center mb-6
                transition-transform duration-300
                group-hover:scale-110`}
                  >
                    <q.icon size={22} />
                  </div>

                  {/* Content */}
                  <h4 className="font-display font-bold text-[#173D32] text-lg mb-2">
                    {q.title}
                  </h4>

                  <p className="text-[#64746C] text-sm font-medium leading-relaxed">
                    {q.desc}
                  </p>

                  {/* Action */}
                  <div className="mt-auto pt-6 flex items-center gap-2
              text-[#16835D] font-bold text-sm
              transition-all duration-300
              group-hover:gap-3"
                  >
                    Explore Service
                    <ArrowRight size={15} />
                  </div>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 h-[3px] w-0
              bg-gradient-to-r from-[#E96A32] to-[#16835D]
              transition-all duration-500 group-hover:w-full"
                  />

                </Link>
              </ScrollReveal>
            ))}

            {/* Consultation CTA */}
            <ScrollReveal className="h-full">
              <div className="group relative h-full min-h-[245px] rounded-2xl p-7 sm:p-8
            overflow-hidden flex flex-col justify-between border border-white/15
            shadow-[0_12px_35px_rgba(0,0,0,0.2)] transition-all duration-300
            hover:-translate-y-2 hover:border-[#F2A16F]/50"
                style={{
                  background: "linear-gradient(145deg, #164E45 0%, #123B36 55%, #102A34 100%)",
                }}
              >

                {/* Decorative glow */}
                <div className="absolute -top-20 -right-20 w-52 h-52
            rounded-full bg-[#E96A32]/20 blur-3xl
            transition-all duration-500 group-hover:bg-[#E96A32]/30"
                />

                <div className="relative z-10">

                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl
                bg-white/10 border border-white/15
                flex items-center justify-center text-[#F2A16F]"
                    >
                      <Phone size={23} />
                    </div>

                    <span className="text-[10px] font-bold tracking-[0.16em]
                uppercase text-[#F2A16F] border border-[#F2A16F]/30
                rounded-full px-3 py-1.5"
                    >
                      Let's Talk
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-white leading-snug mb-3">
                    Have a business goal in mind?
                  </h3>
                </div>

                <button onClick={() =>
                  openConsultationModal("Popular Services Consultation")
                }
                  className="relative z-10 mt-8 w-full flex items-center
              justify-center gap-2 px-5 py-3.5 rounded-xl
              bg-[#E96A32] text-white font-bold text-sm
              shadow-lg shadow-black/15
              transition-all duration-300
              hover:bg-[#D85B29] hover:shadow-xl cursor-pointer"
                >
                  Book Free Consultation
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>

              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* ====== WHY ARTHOVISTA SECTION ====== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <div className="eyebrow">Why Choose Us</div>
            <h2 className="section-title">
              India's Most <span className="highlight">Trusted</span>
              <br />MSME Advisor
            </h2>
            <p className="text-slate-600 mt-4 font-medium leading-relaxed text-sm sm:text-base">
              We combine deep regulatory expertise with a proven track record — helping businesses unlock funding, stay compliant, and scale fast.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {[
                { icon: Shield, title: "100% Transparent", desc: "No hidden charges. Clear timelines and pricing." },
                { icon: Award, title: "KVIC Empanelled", desc: "Officially recognized for scheme facilitation." },
                { icon: TrendingUp, title: "₹50Cr+ Facilitated", desc: "Consistent track record of securing funding." },
                { icon: Users, title: "500+ Happy Clients", desc: "Businesses across 24+ states trust us." },
              ].map((f) => (
                <div key={f.title} className="bg-white border border-slate-200/90 rounded-xl p-4 flex gap-3 card-3d shadow-xs">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                    <f.icon size={18} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{f.title}</p>
                    <p className="text-slate-600 text-xs font-medium mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden md:block" style={{ perspective: "1200px" }}>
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
                <div className="text-5xl sm:text-6xl font-display font-black text-white">
                  98%
                </div>

                <p className="text-white mt-3 font-bold text-base">
                  Application Success Rate
                </p>

                <div className="mt-9 grid grid-cols-3 gap-2 sm:gap-3">
                  {["₹50Cr+ Funded", "500+ Clients", "6+ Years"].map((t) => (
                    <div
                      key={t}
                      className="bg-white/10 rounded-lg p-3 border border-white/15 backdrop-blur-sm"
                    >
                      <p className="text-[11px] sm:text-xs font-bold text-white">
                        {t}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/contact"
                className="btn-primary-3d mt-9 w-full justify-center shadow-lg shadow-orange-900/20"
              >
                Start Today <ArrowRight size={15} />
              </Link>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 bg-white border border-slate-200 rounded-xl shadow-lg p-2.5 sm:p-3 flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-50 rounded-full flex items-center justify-center">
                <CheckCircle size={14} className="text-green-600" />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-slate-800">
                PMEGP Approved!
              </span>
            </div>

            <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 bg-white border border-slate-200 rounded-xl shadow-lg p-2.5 sm:p-3 flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-orange-50 rounded-full flex items-center justify-center">
                <Star size={14} className="text-orange-500 fill-orange-500" />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-slate-800">
                5-Star Rated
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====== KNOWLEDGE HUB & MSME INSIGHTS ====== */}
      {/* ====== RESOURCES SECTION (BLOGS & NEWSLETTER) ====== */}
      <section
        id="resources"
        className="py-14 md:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-slate-200"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <div>
            <div className="eyebrow">Enterprise Knowledge & Intelligence</div>
            <h2 className="font-display text-[29px] sm:text-4xl lg:text-[45px] font-black text-[#142D4E] leading-tight tracking-tight">
              Resources <span className="highlight">Hub</span>
            </h2>
            <p className="text-slate-600 mt-3 font-medium text-sm sm:text-base max-w-2xl leading-relaxed">
              Explore in-depth MSME blogs, regulatory guides, and subscribe to our weekly Gazette newsletter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-[#142D4E] hover:text-[#087A52] bg-white px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-xs shadow-sm hover:border-emerald-500/50 hover:shadow-md transition-all duration-300"
            >
              <BookOpen size={15} className="text-emerald-700" />
              Blogs
            </Link>

            <Link
              to="/newsletter"
              className="inline-flex items-center gap-2 text-white bg-gradient-to-r from-[#087A52] to-[#159B68] hover:from-[#066744] hover:to-[#10865B] px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-emerald-800/15 hover:shadow-lg transition-all duration-300"
            >
              <Mail size={15} className="text-white" />
              Newsletter
            </Link>
          </div>
        </div>

        {/* SUBSECTION 1: BLOGS & GUIDES */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
            <h3 className="font-display font-bold text-base sm:text-lg text-[#142D4E] flex items-center gap-2">
              <BookOpen size={19} className="text-emerald-700" />
              Latest Blogs & Scheme Guides
            </h3>

            <Link
              to="/blogs"
              className="text-xs font-bold text-emerald-700 hover:text-orange-600 transition-colors"
            >
              View All 20+ Articles →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {homeBlogSummaries.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_3px_14px_rgba(15,23,42,0.04)] hover:border-emerald-500/50 hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-4 font-medium gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-100 font-bold text-[11px]">
                      {post.category}
                    </span>

                    <span className="flex items-center gap-1 shrink-0">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-[#142D4E] text-base group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h4>

                  <p className="mt-3 text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-orange-600 transition-colors">
                  <span>Read Full Guide</span>
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* SUBSECTION 2: NEWSLETTER */}
        <div className="relative rounded-3xl p-6 sm:p-9 lg:p-11 text-white border border-[#29445A] shadow-[0_14px_40px_rgba(20,45,78,0.16)] overflow-hidden"
          style={{
            background:
              "linear-gradient(120deg, #142D4E 0%, #193B50 48%, #164B43 100%)",
          }}
        >
          {/* Subtle decorative gradients */}
          <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-emerald-400/[0.10] blur-[85px] pointer-events-none" />
          <div className="absolute -bottom-28 left-1/3 w-72 h-72 rounded-full bg-orange-400/[0.09] blur-[90px] pointer-events-none" />

          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">

            {/* Newsletter information */}
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.09] border border-white/15 text-emerald-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                <Mail size={14} />
                Weekly MSME Gazette
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-[34px] text-white leading-tight tracking-tight max-w-xl">
                Never Miss a{" "}
                <span className="bg-gradient-to-r from-[#FFB36B] via-[#F58A35] to-[#FFD5A6] bg-clip-text text-transparent">
                  New Subsidy
                </span>{" "}
                or Scheme Deadline
              </h3>

              <p className="text-slate-200/90 text-sm sm:text-base leading-relaxed font-normal max-w-xl">
                Every Tuesday morning, get curated notifications on KVIC grants,
                interest subventions, bank loan schemes, and GST compliance changes
                delivered straight to your email.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-3 text-xs text-slate-200 font-medium">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  25,000+ Subscribers
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  Free DPR Checklist Included
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  Zero Spam Policy
                </span>
              </div>
            </div>

            {/* Newsletter subscription form */}
            <div className="md:col-span-5 bg-white/[0.09] backdrop-blur-md p-5 sm:p-7 rounded-2xl border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
              {homeNewsletterStatus === "success" ? (
                <div className="text-center py-4 space-y-3 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-900/20">
                    <Check size={22} />
                  </div>

                  <h4 className="font-bold text-white text-lg">
                    Subscription Confirmed!
                  </h4>

                  <p className="text-sm text-slate-200 leading-relaxed">
                    Welcome aboard! Check your inbox for the latest edition and your MSME Subsidy Kit.
                  </p>

                  <button
                    onClick={() => setHomeNewsletterStatus("idle")}
                    className="text-xs font-bold text-emerald-300 hover:text-white hover:underline pt-2 cursor-pointer transition-colors"
                  >
                    Subscribe another email
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!homeNewsletterEmail) return;
                    setHomeNewsletterStatus("submitting");
                    setTimeout(() => {
                      setHomeNewsletterStatus("success");
                      setHomeNewsletterEmail("");
                    }, 800);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">
                      Get the Gazette in Your Inbox
                    </label>
                    <p className="text-xs text-slate-300">
                      Enter your email to receive our weekly business updates.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <input
                      type="email"
                      required
                      value={homeNewsletterEmail}
                      onChange={(e) => setHomeNewsletterEmail(e.target.value)}
                      placeholder="founder@company.com"
                      className="w-full px-4 py-3.5 bg-white text-slate-900 border border-white/30 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent font-medium transition-all"
                    />

                    <button
                      type="submit"
                      disabled={homeNewsletterStatus === "submitting"}
                      className="w-full px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#159B68] to-[#087A52] hover:from-[#19AD77] hover:to-[#0A8B5E] text-white font-bold text-sm shadow-lg shadow-emerald-950/20 hover:shadow-emerald-900/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Send size={15} />
                      <span>
                        {homeNewsletterStatus === "submitting" ? "Joining..." : "Subscribe to Gazette"}
                      </span>
                      {homeNewsletterStatus !== "submitting" && (
                        <ArrowRight size={15} />
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-300 text-center font-normal">
                    Free weekly digest · 100% privacy · Unsubscribe anytime
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      {/*  TESTIMONIALS  */}
      <Testimonials />
      {/* Success Stories */}
      <Achievements />

      {/* ====== CTA BANNER ====== */}
      {/* <section className="relative py-20 px-6 overflow-hidden border-t border-slate-200/80 bg-[#F5F3EB]">

        {/* Subtle background accents 
      <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-emerald-100/40 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-orange-100/40 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">

        <div className="eyebrow text-emerald-700">
          Get Started Today
        </div>

        <h2 className="font-display font-black text-[#142D4E] text-[30px] sm:text-4xl lg:text-[46px] leading-tight tracking-tight mt-3">
          Ready to{" "}
          <span className="bg-gradient-to-r from-[#E85D16] via-[#F58A35] to-[#C94B13] bg-clip-text text-transparent">
            Grow Your Business?
          </span>
        </h2>

        <p className="text-slate-600 font-medium text-base sm:text-lg mt-5 max-w-xl mx-auto leading-relaxed">
          Join 500+ businesses that chose ArthoVista as their trusted growth partner.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mt-9">

          <Link
            to="/check-eligibility"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5
        bg-gradient-to-r from-[#EA580C] to-[#F97316]
        text-white font-bold text-sm sm:text-base
        shadow-[0_7px_20px_rgba(234,88,12,0.25)]
        hover:opacity-95 hover:-translate-y-0.5
        transition-all duration-300"
          >
            Check Your Eligibility
            <ArrowRight size={16} />
          </Link>

          <button
            onClick={() => openConsultationModal("General Business Consultation")}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5
        bg-gradient-to-r from-[#159B68] to-[#087A52] text-white font-bold text-sm sm:text-base
        border border-emerald-700/20
        shadow-[0_7px_20px_rgba(16,145,98,0.20)]
        hover:from-[#19AD77] hover:to-[#0A8B5E]
        hover:shadow-[0_10px_26px_rgba(16,145,98,0.28)]
        hover:-translate-y-0.5
        transition-all duration-300 cursor-pointer"
          >
            <Phone size={16} />
            Book Free Consultation
            <ArrowRight size={16} />
          </button>

          <a href="tel:+919319013789"
            className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5
        bg-white text-[#142D4E] font-bold text-sm sm:text-base border border-slate-300
        shadow-[0_4px_14px_rgba(20,45,78,0.07)] hover:border-[#142D4E]/40 hover:bg-slate-50
        hover:shadow-[0_7px_18px_rgba(20,45,78,0.12)] hover:-translate-y-0.5
        transition-all duration-300"
          >
            <Phone size={15} />
            +91 93190 13789
          </a>

        </div>

        <p className="text-slate-500 font-medium text-xs sm:text-sm mt-7">
          <span className="text-amber-500 tracking-wider">★★★★★</span>
          <span className="mx-2">·</span>
          Rated 5.0
          <span className="mx-2">·</span>
          No hidden fees
          <span className="mx-2">·</span>
          Callback in 24 hours
        </p>

      </div>
    </section> */}

      {/* ====== SEGMENT DETAIL MODAL ====== */}
      {
        selectedSegment && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
            onClick={() => setSelectedSegment(null)}
          >
            <div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-3xl shadow-2xl custom-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header Bar */}
              <div className={`bg-gradient-to-r ${selectedSegment.color} p-6 sm:p-8 relative`}>
                <button
                  onClick={() => setSelectedSegment(null)}
                  className="absolute top-5 right-5 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition cursor-pointer"
                  title="Close"
                >
                  <X size={18} />
                </button>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-3">
                  <Sparkles size={12} /> {selectedSegment.badge}
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0 shadow-xs">
                    <selectedSegment.icon size={28} />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                      {selectedSegment.title}
                    </h3>
                    <p className="text-white font-semibold text-xs sm:text-sm mt-0.5">
                      {selectedSegment.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6 bg-white">
                {/* Executive Overview */}
                <div>
                  <h4 className="text-xs font-bold uppercase text-teal-700 tracking-wider mb-2 flex items-center gap-1.5">
                    <Layers size={14} /> Scope & Strategic Overview
                  </h4>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 font-normal">
                    {selectedSegment.description}
                  </p>
                </div>

                {/* Detailed Services Grid */}
                <div>
                  <h4 className="text-xs font-bold uppercase text-teal-700 tracking-wider mb-3 flex items-center gap-1.5">
                    <CheckCircle2 size={14} /> Included Services & Turnkey Solutions
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {selectedSegment.detailedServices.map((srv) => (
                      <div
                        key={srv.name}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500/40 transition-colors shadow-2xs"
                      >
                        <div className="font-bold text-slate-900 text-sm flex items-start gap-2">
                          <CheckCircle size={15} className="text-teal-600 mt-0.5 shrink-0" />
                          <span>{srv.name}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1.5 ml-6 leading-relaxed font-normal">
                          {srv.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables & SLA */}
                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs font-bold uppercase text-amber-700 tracking-wider mb-2 flex items-center gap-1.5">
                      <Clock size={13} /> Turnaround SLA
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {selectedSegment.timeline}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs font-bold uppercase text-amber-700 tracking-wider mb-2 flex items-center gap-1.5">
                      <FileText size={13} /> Key Deliverables
                    </p>
                    <ul className="space-y-1">
                      {selectedSegment.deliverables.map((del) => (
                        <li key={del} className="text-xs text-slate-700 flex items-center gap-1.5 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Related Knowledge Hub Guides */}
                {selectedSegment.relatedGuides && (
                  <div className="pt-2 border-t border-slate-200">
                    <h4 className="text-xs font-bold uppercase text-teal-700 tracking-wider mb-3 flex items-center gap-1.5">
                      <BookOpen size={14} /> Relevant Scheme & Advisory Guides
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {selectedSegment.relatedGuides.map((guide) => (
                        <Link
                          key={guide.slug}
                          to={`/blog/${guide.slug}`}
                          onClick={() => setSelectedSegment(null)}
                          className="p-3 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-xs font-bold text-teal-800 transition flex items-center justify-between group shadow-2xs"
                        >
                          <span className="line-clamp-1">{guide.title}</span>
                          <ArrowRight size={13} className="shrink-0 group-hover:translate-x-1 transition-transform text-teal-700" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer CTA */}
              <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-slate-600 text-center sm:text-left font-medium">
                  Need tailored consultation for <span className="text-slate-900 font-bold">{selectedSegment.title}</span>?
                </p>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setSelectedSegment(null)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-100 text-xs font-bold transition cursor-pointer flex-1 sm:flex-none shadow-2xs"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const segTitle = `${selectedSegment.title} Leads`;
                      setSelectedSegment(null);
                      openConsultationModal(segTitle);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-500 via-blue-500 to-green-500 hover:opacity-95 text-white text-xs font-bold shadow-md transition cursor-pointer flex items-center justify-center gap-1.5 flex-1 sm:flex-none">
                    <span>Book Free Strategy Call</span> <ArrowRight size={14} />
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
