import { Link } from "react-router-dom";
import { Mail, Clock, MapPin, Phone, MessageCircle, ArrowRight, Shield } from "lucide-react";
import { useConsultation } from "../context/ConsultationContext";
import Logo from "./Logo";

const CURRENT_YEAR = new Date().getFullYear();

const SocialIcon = ({ path }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d={path} />
  </svg>
);

const FB_PATH = "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12";
const TW_PATH = "M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.1 4.1 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1";
const LI_PATH = "M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.5-2.1 2.9v5.7H9.2V9h3.4v1.6h.05c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.5 4.4 5.6v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.4H3.6V9h3.5v11.4z";
const YT_PATH = "M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9C2.4 6.6 2.2 8 2.2 8S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.3.8 1.6.2 6.7.2 6.7.2s4.2 0 7-.1c-.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM9.7 14.5V9l5.4 2.8-5.4 2.7z";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/government-schemes", label: "Government Schemes" },
  { to: "/check-eligibility", label: "Check Eligibility" },
  { to: "/loans", label: "Loans" },
  { to: "/blogs", label: "Blogs" },
  { to: "/newsletter", label: "Newsletter" },
  { to: "/about", label: "About Us" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
  // { to: "/employee", label: "Employee" }, // Migrated to Task Tracker & Sales CRM
];

const services = [
  { label: "Business Registration", to: "/services#registration" },
  { label: "Legal & Protection", to: "/services#legal" },
  { label: "Certifications", to: "/services#certifications" },
  { label: "Grants & Funding", to: "/services#grants" },
  { label: "Business Finance", to: "/services#finance" },
  { label: "Digital Services", to: "/services#digital" },
  { label: "GST Compliance", to: "/services#compliance" },
];

const schemes = [
  { label: "PMEGP Scheme", to: "/government-schemes/pmegp" },
  { label: "CGTMSE Credit Guarantee", to: "/government-schemes/cgtmse" },
  { label: "Mudra Loan (PMMY)", to: "/government-schemes/mudra" },
  { label: "Stand-Up India Scheme", to: "/government-schemes/stand-up" },
  { label: "Startup India Seed Fund", to: "/government-schemes/startup-india" },
  { label: "PM-FME Food Subsidy", to: "/government-schemes/pm-fme" },
  { label: "AHIDF Infrastructure Fund", to: "/government-schemes/ahidf" },
  { label: "BIRAC BIG Grant", to: "/government-schemes/birac" },
  { label: "NAIFF / Agri Infra Fund", to: "/government-schemes/naiff" },
  { label: "CGSS Startup Guarantee", to: "/government-schemes/cgss" },
  { label: "RKVY-RAFTAAR Agri Grant", to: "/government-schemes/rkvy-raftaar" },
];

export default function Footer() {
  const { openConsultationModal } = useConsultation();

  return (
    <footer className="footer-dark border-0">
      {/* ====== PRE-FOOTER CTA ====== */}
      <section className="relative py-20 px-6 overflow-hidden bg-[#F5F3EB] border-0">
        {/* Subtle background accents */}
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-emerald-100/40 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-orange-100/40 blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">

          <div className="eyebrow text-emerald-700">
            Get Started Today
          </div>

          <h2 className="font-display font-black text-[#142D4E] text-[30px] sm:text-4xl lg:text-[46px] leading-tight tracking-tight mt-3">
            <span className="!text-[#142D4E]">Ready to</span>{" "}
            <span className="bg-gradient-to-r from-[#E85D16] via-[#F58A35] to-[#C94B13] bg-clip-text text-transparent">
              Grow Your Business?
            </span>
          </h2>

          <p className="text-slate-600 font-medium text-base sm:text-lg mt-5 max-w-xl mx-auto leading-relaxed">
            Join 500+ businesses that chose ArthoVista as their trusted growth partner.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-9">

            <Link to="/check-eligibility" className="inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5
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
      </section>

      {/* ====== STATS STRIP ====== */}
      {/* <div className="border-b border-blue-900/40" style={{ background: "rgba(10, 27, 58, 0.65)" }}>
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { v: "MSME", l: "Business Advisory" },
            { v: "Scheme", l: "Funding Guidance" },
            { v: "Loan", l: "Enquiry Assistance" },
            { v: "Startup", l: "Business Support" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display font-black text-orange-400 text-2xl">{s.v}</div>
              <div className="text-slate-300 text-xs mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div> */}

      {/* ====== MAIN FOOTER GRID ====== */}
      <div className=" text-slate-200 max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-14 grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <Logo variant="dark" size="lg" />
          </div>
          <p className="text-sm text-slate-300 leading-relaxed mb-5">
            India's trusted MSME & startup support platform. End-to-end business support from registration and certifications to government funding and digital growth.
          </p>
          <div className="flex gap-3 mb-5">
            {[FB_PATH, TW_PATH, LI_PATH, YT_PATH].map((path, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-lg bg-blue-950/60 border border-blue-800/40 flex items-center justify-center text-slate-300 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all"
              >
                <SocialIcon path={path} />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Shield size={12} className="text-emerald-400" />
            KVIC Empanelled · MSME Certified
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-semibold text-orange-400 text-xs uppercase tracking-widest mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {navigation.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="text-slate-300 hover:text-orange-400 text-sm transition-colors flex items-center gap-2 group"
                >
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-orange-400 text-xs uppercase tracking-widest mb-5">Our Services</h4>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className="text-slate-300 hover:text-orange-400 text-sm transition-colors flex items-center gap-2 group"
                >
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-orange-400 text-xs uppercase tracking-widest mb-5">Contact Us</h4>
          <ul className="space-y-4 text-sm text-slate-300">
            <li className="flex gap-3">
              <MapPin size={16} className="shrink-0 mt-0.5 text-orange-500" />
              <span>Logix Cyber Park, Sector 62, Noida, Uttar Pradesh - 201309</span>
            </li>
            <li>
              <a href="tel:+919319013789" className="flex gap-3 hover:text-orange-400 transition-colors">
                <Phone size={16} className="shrink-0 text-orange-500" />
                +91 93190 13789
              </a>
            </li>
            <li>
              <a href="mailto:support@arthovista.com" className="flex gap-3 hover:text-orange-400 transition-colors">
                <Mail size={16} className="shrink-0 text-orange-500" />
                support@arthovista.com
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="shrink-0 mt-0.5 text-orange-500" />
              <span>Mon-Sat: 9:30 AM – 6:00 PM IST</span>
            </li>
          </ul>
          <a href="https://wa.me/919319013789" target="_blank" rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500 hover:text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.16 1.6 5.97L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 1 1 8.38 4.63Zm5.42-7.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg> Chat on WhatsApp
          </a>
        </div>
      </div>

      {/*  GOVERNMENT SCHEME LINKS  */}
      <div className="border-t border-blue-900/40 max-w-6xl mx-auto px-6 py-5">
        <p className="font-semibold text-orange-400 text-xs uppercase tracking-widest mb-3">
          Government Funding Schemes
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {schemes.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-xs text-slate-300 hover:text-orange-400 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/*  DISCLAIMER  */}
      <div className="border-t border-blue-900/40 max-w-6xl mx-auto px-6 py-6">
        <div className="grid md:grid-cols-2 gap-4 text-xs text-slate-400 leading-relaxed">
          <p>
            <span className="font-semibold text-slate-300">DISCLAIMER:</span> ArthoVista is a consulting firm providing advisory and execution support services. We do not guarantee loan or scheme approval outcomes.
          </p>
          <p>
            <span className="font-semibold text-slate-300">PAYMENT NOTE:</span> All payments must be made exclusively to the official ArthoVista bank accounts. We do not accept payments to personal accounts.
          </p>
        </div>
      </div>

      {/*  BOTTOM BAR  */}
      <div className="border-t border-blue-900/40 py-5 px-6 text-center text-xs text-slate-400">
        © {CURRENT_YEAR} ArthoVista. All rights reserved. &nbsp;·&nbsp;
        <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
        &nbsp;·&nbsp;
        <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
        &nbsp;·&nbsp; 🇮🇳 Made in India
      </div>

      {/*  WHATSAPP FAB  */}
      <div className="fixed bottom-6 right-6 z-40 group">
        <a href="https://wa.me/919319013789" target="_blank" rel="noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all"
          style={{ boxShadow: "0 8px 30px rgba(16, 185, 50, 0.4)" }} aria-label="Chat on WhatsApp">
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.16 1.6 5.97L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 1 1 8.38 4.63Zm5.42-7.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
        </a>
        <span className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all duration-300 pointer-events-none">
          Chat on WhatsApp
        </span>
      </div>
    </footer >
  );
}