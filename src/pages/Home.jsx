import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { useConsultation } from "../context/ConsultationContext";
import {
  Building2, Rocket, HeartHandshake, FileCheck2, Landmark,
  Percent, ArrowRight, Phone, Star, CheckCircle, TrendingUp,
  Shield, Award, Users, BookOpen, Clock, X, Sparkles, CheckCircle2, FileText, Layers,
  Mail, Send, Check, Bell
} from "lucide-react";
import { homeBlogSummaries } from "../data/homeBlogSummaries";
import MarketingConversation from "../components/MarketingConversation";
import Testimonials from "../components/Testimonial-home";
// import { StatCard } from "../components/home-stats";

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
  { icon: FileCheck2, title: "Business Registration", desc: "Start smart — from OPC, LLP to full company setup", to: "/services#registration", color: "bg-blue-50 text-blue-600" },
  { icon: Landmark, title: "Government Loan Schemes", desc: "MSME, PMEGP, Mudra Loan & every scheme you qualify for", to: "/government-schemes", color: "bg-orange-50 text-orange-600" },
  {
    icon: Percent, title: "Certifications",
    desc: "Get certified with ISO, FSSAI, GeM, GST, Udyam, NSIC and more.", to: "/services#certifications", color: "bg-green-50 text-green-600"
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
function StatCard({ value, label, icon: Icon, delay }) {
  const { count, ref } = useCountUp(value);
  return (
    <div
      ref={ref}
      className="stat-card"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex justify-center mb-3">
        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
          <Icon size={22} className="text-orange-400" />
        </div>
      </div>
      <div className="stat-value">{count || value}</div>
      <div className="stat-label">{label}</div>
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
    <div className="w-full">
      {/*  HERO SECTION  */}
      <section
        className="relative flex items-center overflow-hidden border-b 
  border-slate-200 pt-2 sm:pt-4 lg:pt-6 pb-2 sm:pb-4 lg:pb-6"
      // style={{
      //   backgroundImage: "url('/hero_bg.webp')",
      //   backgroundSize: "auto",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      // }}
      >
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">

          {/* Left Content */}
          <div className="animate-slide-left">
            <h1 className="font-display font-black text-slate-900 leading-tight tracking-tight"
              style={{ fontSize: "clamp(28px, 4.5vw, 54px)" }}>
              Accelerate Your{" "}
              <span className="bg-gradient-to-r from-[#F65408] via-[#FF8A24] to-[#C94308] bg-clip-text text-transparent relative font-black inline-block">
                Business Growth
                <svg className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full" height="4" viewBox="0 0 200 4" >
                  <path d="M0 2 Q50 0 100 2 Q150 4 200 2" stroke="#F65408" strokeWidth="2.5" fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />With ArthoVista
            </h1>

            <p className="text-slate-600 mt-4 sm:mt-5 text-sm sm:text-base font-normal leading-relaxed max-w-lg">
              Official end-to-end consulting for MSMEs, Corporates, and NGOs — registrations, ISO/FSSAI certifications, government scheme grants, and loan facilitation.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-4 sm:gap-8 mt-6 sm:mt-8">
              {[
                { val: "500+", lab: "Clients Empowered" },
                { val: "₹50Cr+", lab: "Funding Facilitated" },
                { val: "98%", lab: "Approval Rate" },
              ].map((b) => (
                <div key={b.lab} className="text-left">
                  <div className="text-xl sm:text-2xl md:text-3xl font-display font-black text-slate-900">{b.val}</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-0.5 tracking-wide">{b.lab}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4 mt-6 sm:mt-8">
              <button onClick={() => openConsultationModal("General Consultation")}
                className="btn-3d inline-flex items-center gap-2 bg-green-500 hover:opacity-95 text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl shadow-lg shadow-green-500/25 transition-all cursor-pointer">
                <Phone size={14} className="shrink-0" />
                <span>Free Consultation</span>
                <ArrowRight size={14} className="shrink-0" />
              </button>

              <Link to="/services" className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-xs sm:text-sm px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl shadow-xs transition-all">
                Explore Services
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 sm:gap-5 mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-slate-200">
              {["KVIC Empanelled", "MSME Certified", "Startup India Partner"].map((b) => (
                <span key={b} className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-slate-700">
                  <CheckCircle size={13} className="text-teal-600 shrink-0" />
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Right-side consultant area */}
          <div className="w-full max-w-xl mx-auto self-end -mb-2 sm:-mb-4 lg:-mb-6">
            <MarketingConversation />
          </div>
        </div>

      </section>


      {/*  STATS SECTION  */}
      <section className="stats-section">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 100} />
          ))}
        </div>
      </section>

      {/*  WE SERVE SECTION  */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          {/* <div className="eyebrow">Solutions for Every Business</div> */}
          <h2 className="section-title text-[#142D4E]">
            We Serve <span className="highlight bg-gradient-to-r from-[#F65408] via-[#FF8A24] to-[#C94308] bg-clip-text text-transparent">
              Every Business
            </span>
          </h2>

          <p className="text-slate-600 mt-3 max-w-xl mx-auto font-medium text-base">
            Tailored consulting & scheme solutions for businesses of all sizes and types.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {segments.map((s, i) => (
            <div
              key={s.title}
              className="service-block group relative rounded-2xl bg-white border border-[#E8EDF4] overflow-hidden
      shadow-[0_8px_25px_rgba(16,30,54,0.07)]
      transition-all duration-500 ease-out
      hover:-translate-y-2
      hover:shadow-[0_24px_55px_rgba(16,30,54,0.16)]
      hover:border-[#D5DFEA]"
              style={{
                animationDelay: `${i * 150}ms`,
                transformStyle: "preserve-3d",
                perspective: "1000px",
              }}
            >
              {/* IMAGE AREA */}
              <div className="relative h-56 overflow-hidden bg-[#F7F9FC]">
                <img src={s.image} alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out
          group-hover:scale-[1.08]"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101E36]/75 via-[#101E36]/10 to-transparent" />

                {/* Floating icon */}
                <div className="absolute top-5 left-5 w-12 h-12 rounded-xl
          bg-white/90 backdrop-blur-md border border-white/70 shadow-[0_8px_25px_rgba(0,0,0,0.15)]
          flex items-center justify-center transition-all duration-500
          group-hover:-translate-y-1 group-hover:rotate-[-5deg]"
                >
                  <s.icon size={22} className="text-[#C94308]" />
                </div>

                {/* Category badge */}
                <div className="absolute top-5 right-5">
                  <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#101E36] text-[10px] font-bold tracking-wide shadow-sm">
                    {s.badge}
                  </span>
                </div>

                {/* Image bottom title */}
                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="font-display font-black text-white text-2xl drop-shadow-md">
                    {s.title}
                  </h3>
                  <p className="text-white/90 font-semibold text-xs mt-1">
                    {s.subtitle}
                  </p>
                </div>
              </div>

              {/* CARD CONTENT */}

              <div className="relative p-6">
                <p className="text-[#52647A] text-sm leading-relaxed mb-5">
                  {s.description}
                </p>
                <div className="h-px bg-[#E8EDF4] mb-5 transition-colors duration-300 group-hover:bg-[#F4D8C7]" />
                <ul className="space-y-3">
                  {s.items.map((item) => (
                    <li key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#52647A]"
                    >
                      <CheckCircle
                        size={16}
                        className="text-[#087F32] mt-0.5 shrink-0"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* LEARN MORE */}
                <button
                  onClick={() => setSelectedSegment(s)} className="mt-7 w-full flex items-center justify-between
          px-4 py-3 rounded-xl bg-[#F7F9FC] text-[#101E36] border border-[#E8EDF4]
          font-bold text-sm transition-all duration-300 group-hover:bg-[#101E36]
          group-hover:text-white group-hover:border-[#101E36] cursor-pointer">
                  <span>Explore Solutions</span>
                  <ArrowRight size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </button>

              </div>
              {/* SUBTLE BOTTOM ACCENT */}
              <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-gradient-to-r from-[#C94308] to-[#087F32] transition-all duration-500 group-hover:w-full" />

            </div>
          ))}
        </div>
      </section>

      {/*  QUICK LINKS SECTION  */}
      <section className="py-16 border-t border-b border-white/10 bg-[#0B1424]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="eyebrow text-slate-300">Quick Access</div>

            <h2 className="font-display text-[29px] sm:text-4xl lg:text-[45px] font-black text-white leading-tight tracking-tight mt-2">
              Popular <span className="highlight">Services</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickLinks.map((q) => (
              <Link
                key={q.title}
                to={q.to}
                className="bg-white rounded-2xl p-6 border border-white/80
          shadow-[0_0_22px_rgba(255,255,255,0.12)]
          hover:shadow-[0_0_32px_rgba(255,255,255,0.22)]
          hover:border-white transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl ${q.color} bg-opacity-20 flex items-center justify-center mb-4 shadow-xs`}>
                  <q.icon size={22} />
                </div>

                <h4 className="font-display font-bold text-slate-900 text-lg mb-2">
                  {q.title}
                </h4>

                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  {q.desc}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-teal-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Get Started <ArrowRight size={13} />
                </div>
              </Link>
            ))}

            {/* CTA Card */}
            <div
              className="lg:col-start-2 rounded-2xl p-6 text-white flex flex-col justify-between
        border border-white/20
        shadow-[0_0_28px_rgba(255,255,255,0.13)]
        hover:shadow-[0_0_36px_rgba(255,255,255,0.20)]
        transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #164E45 0%, #142D4E 55%, #101C32 100%)"
              }}
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-4 shadow-[0_0_18px_rgba(255,255,255,0.15)]">
                  <Phone size={22} className="text-white" />
                </div>

                <h4 className="font-display font-bold text-xl mb-2 text-white">
                  Free 30-min Consultation
                </h4>

                <p className="text-white/85 text-sm font-medium">
                  No commitment. No hidden fees. Just expert guidance.
                </p>
              </div>

              <button
                onClick={() => openConsultationModal("Popular Services Consultation")}
                className="btn-primary-3d mt-6 justify-center shadow-lg shadow-white/10 cursor-pointer"
              >
                Book Now <ArrowRight size={15} />
              </button>
            </div>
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

      {/* ====== CTA BANNER ====== */}
      <section className="relative py-20 px-6 overflow-hidden border-t border-slate-200/80 bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0F7F4]">

        {/* Subtle background accents */}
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
        bg-gradient-to-r from-[#159B68] to-[#087A52]
        text-white font-bold text-sm sm:text-base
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

            <a href="tel:+919899902568"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5
        bg-white text-[#142D4E] font-bold text-sm sm:text-base border border-slate-300
        shadow-[0_4px_14px_rgba(20,45,78,0.07)] hover:border-[#142D4E]/40 hover:bg-slate-50
        hover:shadow-[0_7px_18px_rgba(20,45,78,0.12)] hover:-translate-y-0.5
        transition-all duration-300"
            >
              <Phone size={15} />
              +91 98999 02568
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
      </section>

      {/* ====== SEGMENT DETAIL MODAL ====== */}
      {selectedSegment && (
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
      )}
    </div>
  );
}
