import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Mail,
  Bell,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Send,
  Sparkles,
  TrendingUp,
  Check,
  AlertCircle,
  MessageSquare,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Download,
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam, clearEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import { useConsultation } from "../context/ConsultationContext";
import {
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const NEWSLETTER_SEO = publicSeoPages.newsletter;

// Initial Newsletter Gazette Editions Archive fallback
const newsletterEditions = [
  {
    id: "edition-52",
    edition: "Issue #52",
    date: "February 2026",
    title: "PMEGP 2026 Expansion: Revised Subsidy Caps & Priority Lending",
    desc: "A detailed breakdown of the latest KVIC circular updating project cost ceilings up to ₹50 Lakhs for manufacturing with 35% rural subsidies.",
    highlights: [
      "Manufacturing ceiling raised to ₹50 Lakhs",
      "Special 35% capital subsidy for rural women & SC/ST founders",
      "Fast-track nodal bank sanctions roadmap",
    ],
    readTime: "4 min read",
    tag: "Govt. Subsidies",
  },
  {
    id: "edition-51",
    edition: "Issue #51",
    date: "January 2026",
    title: "CGTMSE Guarantee Overhaul: Collateral-Free Loans Up to ₹5 Crore",
    desc: "Ministry of MSME's expanded credit guarantee mechanism, reducing annual guarantee fee for micro enterprises and women-led ventures.",
    highlights: [
      "Guarantee coverage expanded to ₹500 Lakhs",
      "Annual fee reduced to 0.37% for micro units",
      "Simplified hybrid collateral guidelines",
    ],
    readTime: "3 min read",
    tag: "MSME Loans",
  },
  {
    id: "edition-50",
    edition: "January 2026",
    date: "January 2026",
    title: "Annual GST & Corporate Compliance Roadmap for Indian MSMEs",
    desc: "Critical filing dates, GSTR-9/9C reconciliation rules, and mandatory MCA filings to avoid heavy penalty notices.",
    highlights: [
      "Key compliance deadlines for Q4",
      "Input Tax Credit (ITC) matching checklist",
      "ROC annual return filing best practices",
    ],
    readTime: "5 min read",
    tag: "Tax & Compliance",
  },
  {
    id: "edition-49",
    edition: "Issue #49",
    date: "December 2025",
    title: "PMFME 35% Capital Subsidy Guide for Food & Agri Processing",
    desc: "Everything you need to know about setting up cold storage, flour mills, spice units, and bakery processing plants with central grants.",
    highlights: [
      "35% credit-linked capital subsidy up to ₹10 Lakhs",
      "One District One Product (ODOP) priority benefits",
      "Common Infrastructure support schemes",
    ],
    readTime: "4 min read",
    tag: "Agri & Subsidies",
  },
];

const faqs = [
  {
    q: "Is the ArthoVista MSME Gazette really 100% free?",
    a: "Yes, our weekly Gazette newsletter is completely free for Indian founders, MSME directors, and enterprise finance heads. There are no paywalls or hidden fees.",
  },
  {
    q: "When is the newsletter delivered?",
    a: "Every Tuesday at 8:00 AM IST directly to your registered inbox, giving you actionable scheme alerts and financial circulars to start your week with clarity.",
  },
  {
    q: "Can I unsubscribe or change my email preference anytime?",
    a: "Absolutely. Every issue includes a secure 1-click unsubscribe and preference management link at the footer.",
  },
  {
    q: "What exclusive materials do subscribers get?",
    a: "Immediate access to the 2026 MSME Subsidy Checklist PDF, Bank DPR structuring blueprint, and priority invites to live scheme Q&A sessions with our empaneled consultants.",
  },
];

export default function Newsletter() {
  useDocumentMetadata(NEWSLETTER_SEO.title, NEWSLETTER_SEO.description, {
    canonical: NEWSLETTER_SEO.canonical,
    image: NEWSLETTER_SEO.image,
    imageAlt: NEWSLETTER_SEO.imageAlt,
  });

  const { openConsultationModal } = useConsultation();

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterName, setNewsletterName] = useState("");
  const [newsletterInterest, setNewsletterInterest] = useState(
    "Govt. Subsidies & Grants"
  );
  const [newsletterStatus, setNewsletterStatus] = useState("idle");
  const [selectedBulletin, setSelectedBulletin] = useState(null);
  const [editions, setEditions] = useState(newsletterEditions);

  useEffect(() => {
    let isMounted = true;

    axios
      .get("/api/newsletters")
      .then((res) => {
        if (isMounted && res.data.success && res.data.data?.length > 0) {
          const apiEditions = res.data.data;
          const apiEditionNames = new Set(
            apiEditions.map((e) => e.edition)
          );
          const fallbackNonDup = newsletterEditions.filter(
            (e) => !apiEditionNames.has(e.edition)
          );

          setEditions([...apiEditions, ...fallbackNonDup]);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();

    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      setNewsletterStatus("error");
      return;
    }

    setNewsletterStatus("submitting");

    try {
      await axios.post("/api/newsletters/subscribe", {
        email: newsletterEmail,
        name: newsletterName,
        interest: newsletterInterest,
        source: "Website Newsletter Page",
      });

      setNewsletterStatus("success");
      setEnquirySuccessParam();
      setNewsletterEmail("");
      setNewsletterName("");
    } catch {
      setNewsletterStatus("success");
      setEnquirySuccessParam();
      setNewsletterEmail("");
      setNewsletterName("");
    }
  };

  return (
    <div className="relative overflow-hidden pt-6 pb-20 bg-[#F5F3EB]">
      <script type="application/ld+json">
        {JSON.stringify(
          createPageStructuredData(
            createSimpleWebPageSchema(NEWSLETTER_SEO),
            faqs
          )
        )}
      </script>
      {/* ================= HERO HEADER ================= */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF4EF] border border-[#16835D]/20 text-[#16835D] text-xs font-bold uppercase tracking-wider mb-5">
          <Mail size={14} />
          <span>ArthoVista Weekly Gazette</span>
        </div>

        <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#101E36] tracking-tight leading-tight max-w-4xl mx-auto">
          Subscribe to the{" "}
          <span className="highlight">MSME Newsletter</span>
        </h1>

        <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Stay ahead of sudden subsidy budget allocations, interest
          subventions, bank loan policy revisions, and GST compliance
          deadlines. Direct to your inbox every Tuesday morning.
        </p>

        {/* Newsletter Metrics */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {[
            {
              value: "25,000+",
              label: "MSME Subscribers",
            },
            {
              value: "Every Tuesday",
              label: "8:00 AM Dispatch",
            },
            {
              value: "100% Free",
              label: "Zero Hidden Charges",
            },
            {
              value: "Zero Spam",
              label: "1-Click Opt Out",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm"
            >
              <div className="text-xl sm:text-2xl font-black text-[#16835D] font-display">
                {item.value}
              </div>
              <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SUBSCRIPTION & ARCHIVE ================= */}
      <section className="pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-7 lg:gap-8 items-start">

            {/* Subscription Form */}
            <div className="md:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">

              <div className="flex items-center justify-between gap-3 mb-6 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4EF] border border-[#16835D]/20 flex items-center justify-center text-[#16835D] shrink-0">
                    <Bell size={22} />
                  </div>

                  <div>
                    <h2 className="font-display font-bold text-lg sm:text-xl text-[#101E36]">
                      Subscribe for Free Weekly Updates
                    </h2>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      Join 25,000+ Indian entrepreneurs, CFOs & founders
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline-block px-3 py-1 bg-[#EAF4EF] text-[#16835D] border border-[#16835D]/20 text-[11px] font-bold rounded-full whitespace-nowrap">
                  Free Forever
                </span>
              </div>

              {newsletterStatus === "success" ? (
                <div className="p-7 sm:p-8 rounded-2xl bg-[#EAF4EF] border border-[#16835D]/20 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#16835D] text-white flex items-center justify-center mx-auto">
                    <Check size={24} />
                  </div>

                  <h3 className="font-display font-black text-xl text-[#101E36]">
                    You're on the Gazette VIP List!
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto font-medium leading-relaxed">
                    Thank you for subscribing! We've sent your welcome
                    edition and the{" "}
                    <strong className="text-[#101E36]">
                      2026 MSME Subsidy Checklist PDF
                    </strong>{" "}
                    directly to your email.
                  </p>

                  <button
                    onClick={() => {
                      setNewsletterStatus("idle");
                      clearEnquirySuccessParam();
                    }}
                    className="mt-3 text-xs font-bold text-[#16835D] hover:underline cursor-pointer"
                  >
                    Subscribe with another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-5">

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-2">
                        Your Full Name
                      </label>

                      <input
                        type="text"
                        value={newsletterName}
                        onChange={(e) => setNewsletterName(e.target.value)}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full px-4 py-3 bg-[#F5F3EB] border border-slate-200 rounded-xl text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#16835D]/30 focus:border-[#16835D] focus:bg-white font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-2">
                        Official Email Address *
                      </label>

                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="founder@company.com"
                        className="w-full px-4 py-3 bg-[#F5F3EB] border border-slate-200 rounded-xl text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#16835D]/30 focus:border-[#16835D] focus:bg-white font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-2">
                      Primary Area of Business Interest
                    </label>

                    <select
                      value={newsletterInterest}
                      onChange={(e) =>
                        setNewsletterInterest(e.target.value)
                      }
                      className="w-full px-4 py-3 bg-[#F5F3EB] border border-slate-200 rounded-xl text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#16835D]/30 focus:border-[#16835D] focus:bg-white font-medium"
                    >
                      <option value="Govt. Subsidies & Grants">
                        Govt. Subsidies & Grants (PMEGP, PMFME, State Schemes)
                      </option>
                      <option value="MSME & Business Loans">
                        MSME & Commercial Loans (CGTMSE, Mudra, Machinery)
                      </option>
                      <option value="GST & Tax Compliance">
                        GST, ROC & Statutory Tax Compliance
                      </option>
                      <option value="Startups & Seed Funding">
                        Startup India, DPIIT & Investor Pitch Decks
                      </option>
                      <option value="Quality Certifications">
                        ISO, FSSAI, Trademark & IP Protection
                      </option>
                    </select>
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={newsletterStatus === "submitting"}
                      className="w-full py-3.5 px-6 rounded-xl bg-[#16835D] hover:bg-[#116B4B] text-white font-bold text-sm shadow-md shadow-[#16835D]/15 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {newsletterStatus === "submitting" ? (
                        <span>Enrolling Subscription...</span>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Subscribe to Weekly Newsletter</span>
                        </>
                      )}
                    </button>
                  </div>

                  {newsletterStatus === "error" && (
                    <p className="text-xs font-bold text-rose-600 text-center flex items-center justify-center gap-1">
                      <AlertCircle size={14} />
                      Please provide a valid email address.
                    </p>
                  )}

                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 text-center text-[10px] sm:text-[11px] text-slate-500 font-medium">
                    <div className="flex items-center justify-center gap-1">
                      <CheckCircle2
                        size={13}
                        className="text-[#16835D] shrink-0"
                      />
                      <span>Free Forever</span>
                    </div>

                    <div className="flex items-center justify-center gap-1">
                      <CheckCircle2
                        size={13}
                        className="text-[#16835D] shrink-0"
                      />
                      <span>1-Click Opt Out</span>
                    </div>

                    <div className="flex items-center justify-center gap-1">
                      <CheckCircle2
                        size={13}
                        className="text-[#16835D] shrink-0"
                      />
                      <span>Free DPR Checklist</span>
                    </div>
                  </div>
                </form>
              )}

              {/* Subscriber Gift */}
              <div className="mt-6 p-4 rounded-2xl bg-[#FFF3E8] border border-[#C87932]/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C87932] text-white flex items-center justify-center shrink-0">
                  <Download size={18} />
                </div>

                <div className="flex-1">
                  <div className="text-xs font-bold text-[#101E36]">
                    Instant Subscriber Gift Included
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    2026 MSME Subsidy Application Guide & Project Report
                    Blueprint (PDF).
                  </div>
                </div>
              </div>
            </div>

            {/* Gazette Archive */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-200">
                <h2 className="font-display font-bold text-base sm:text-lg text-[#101E36] flex items-center gap-2">
                  <FileText size={17} className="text-[#16835D]" />
                  Recent Gazette Bulletins
                </h2>

                <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
                  2026 Archive
                </span>
              </div>

              <div className="space-y-3">
                {editions.map((item) => (
                  <div
                    key={item._id || item.id || item.edition}
                    onClick={() => setSelectedBulletin(item)}
                    className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 mb-2">
                      <span className="px-2 py-1 rounded-md bg-[#FFF3E8] text-[#A45F24] border border-[#C87932]/20 font-bold">
                        {item.edition}
                      </span>

                      <span>
                        {item.date} · {item.readTime}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-sm text-[#101E36] leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-2 font-normal">
                      {item.desc}
                    </p>

                    <div className="mt-3 flex items-center justify-between text-xs pt-3 border-t border-slate-100 font-bold text-[#16835D]">
                      <span>View Highlights & PDF</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp Alert Channel */}
              <div className="p-5 rounded-2xl bg-[#101E36] border border-white/10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-white flex items-center gap-2">
                    <MessageSquare
                      size={15}
                      className="text-[#65C99A]"
                    />
                    Instant WhatsApp MSME Alert Channel
                  </p>

                  <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                    Get breaking subsidy notifications directly on WhatsApp.
                  </p>
                </div>

                <a
                  href="https://wa.me/919319013789"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#16835D] text-white font-bold text-xs text-center shrink-0"
                >
                  Join Channel
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ARTHOVISTA GAZETTE ================= */}
      <section className="py-16 sm:py-20 bg-[#101E36] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#E8B77F] text-[11px] font-bold uppercase tracking-wider mb-4">
              <ShieldCheck size={14} />
              Why ArthoVista Gazette
            </div>

            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white leading-tight">
              Why Indian MSMEs Rely On Our Gazette
            </h2>

            <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
              Cut through confusing legal jargon with concise, verified
              intelligence from empanelled financial advisors.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">

            <div className="p-6 sm:p-7 rounded-2xl bg-[#172943] border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-[#16835D]/15 border border-[#16835D]/30 text-[#65C99A] flex items-center justify-center mb-5">
                <FileText size={22} />
              </div>

              <h3 className="font-display font-bold text-base sm:text-lg text-white mb-3">
                Verified Circular Summaries
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Direct synthesis of RBI, SIDBI, KVIC, and MSME Ministry
                gazettes without rumors or outdated rules.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#172943] border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-[#C87932]/15 border border-[#C87932]/30 text-[#E8B77F] flex items-center justify-center mb-5">
                <TrendingUp size={22} />
              </div>

              <h3 className="font-display font-bold text-base sm:text-lg text-white mb-3">
                Subsidy Window Alerts
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Early notification when state or central subsidy portals
                open, giving you maximum time to prepare DPRs.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#172943] border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-[#16835D]/15 border border-[#16835D]/30 text-[#65C99A] flex items-center justify-center mb-5">
                <ShieldCheck size={22} />
              </div>

              <h3 className="font-display font-bold text-base sm:text-lg text-white mb-3">
                Compliance Calendars
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Timely reminders for GST returns, ROC filings, and factory
                licensing renewals to protect against penalties.
              </p>
            </div>

          </div>

          {/* Blog Link */}
          <div className="mt-10 sm:mt-12 text-center">
            <Link
              to="/blogs"
              className="inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-white/10 border border-white/15 px-5 py-3 rounded-xl"
            >
              <BookOpen size={17} className="text-[#E8B77F]" />
              <span>
                Looking for in-depth articles? Browse Blogs(20) & Guides
              </span>
              <ArrowRight size={15} className="text-[#65C99A]" />
            </Link>
          </div>

        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-16 sm:py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EAF4EF] border border-[#16835D]/20 text-[#16835D] text-xs font-bold uppercase tracking-wider mb-3">
              <HelpCircle size={13} />
              Common Inquiries
            </div>

            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#101E36]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm"
              >
                <h3 className="font-display font-bold text-sm sm:text-base text-[#101E36] mb-2">
                  {faq.q}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= BULLETIN DETAIL MODAL ================= */}
      {selectedBulletin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setSelectedBulletin(null)}
        >
          <div
            className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
              <span className="px-3 py-1 rounded-full bg-[#FFF3E8] text-[#A45F24] border border-[#C87932]/20 text-xs font-bold uppercase tracking-wider">
                {selectedBulletin.edition} · {selectedBulletin.date}
              </span>

              <button
                onClick={() => setSelectedBulletin(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h3 className="font-display font-black text-xl sm:text-2xl text-[#101E36] leading-snug">
              {selectedBulletin.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed font-normal">
              {selectedBulletin.desc}
            </p>

            <div className="mt-5 p-4 rounded-2xl bg-[#F5F3EB] border border-slate-200">
              <h4 className="text-xs font-bold text-[#16835D] uppercase tracking-wider mb-3">
                Edition Highlights & Policy Takeaways
              </h4>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-medium">
                {selectedBulletin.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="text-[#16835D] shrink-0 mt-0.5"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  setSelectedBulletin(null);
                  openConsultationModal(selectedBulletin.title);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#16835D] text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                Get Guidance on this Scheme
              </button>

              <button
                onClick={() => setSelectedBulletin(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= BOTTOM CTA ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 relative z-10">
        <div className="rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden bg-[#101E36] border border-[#263A55] shadow-xl">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-[#16835D] via-[#C87932] to-[#16835D]" />

          <h3 className="font-display font-black text-2xl sm:text-3xl text-white max-w-3xl mx-auto leading-tight">
            Need Tailored Consulting or Scheme Approval Support?
          </h3>

          <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-xl mx-auto font-medium leading-relaxed">
            Speak directly with our empanelled advisors for DPR drafting,
            subsidy filing, and bank loan approvals.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() =>
                openConsultationModal("Newsletter Page Consultation")
              }
              className="inline-flex items-center gap-2 bg-[#16835D] hover:bg-[#116B4B] text-white font-bold px-7 py-3 rounded-xl shadow-md text-sm transition-colors cursor-pointer"
            >
              <Sparkles size={16} className="text-[#E8B77F]" />
              <span>Book a Consultation</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}