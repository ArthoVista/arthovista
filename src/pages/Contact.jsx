import { useState } from "react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import useFormTracking from "../hooks/useFormTracking";
import { useMobileVerification } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "../components/MobileVerifyStatus";
import { Phone, Mail, MapPin, Send, Clock, PhoneCall, CheckCircle, ArrowRight, Star } from "lucide-react";
import {
  createLocalBusinessSchema,
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const CONTACT_SEO = publicSeoPages.contact;
const contactStructuredData = createPageStructuredData(
  createSimpleWebPageSchema(CONTACT_SEO, { pageType: "ContactPage" }),
  [],
  [createLocalBusinessSchema()]
);

const stats = [
  { value: "120+", label: "Businesses Helped" },
  { value: "< 24h", label: "First Response" },
  { value: "98%", label: "Success Rate" },
  { value: "4.9/5", label: "Customer Rating" },
];

const WhatsAppIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20.52 3.48A11.87 11.87 0 0 0 12.04 0C5.46 0 .11 5.35.11 11.93c0 2.1.55 4.16 1.6 5.98L0 24l6.25-1.64a11.9 11.9 0 0 0 5.78 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.18-1.24-6.17-3.45-8.42ZM12.04 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.46 4.45-9.91 9.92-9.91a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.45 9.91-9.92 9.91Zm5.44-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

const channels = [
  {
    icon: Phone,
    title: "Call Us Directly",
    desc: "Speak with an expert immediately. No IVR, no waiting.",
    action: "Call Now",
    href: "tel:+919319013789",
    meta: "+91 93190 13789",
    badge: "Fastest",
  },
  {
    icon: WhatsAppIcon,
    title: "WhatsApp Chat",
    desc: "Send documents, ask questions — get replies fast.",
    action: "Open WhatsApp",
    href: "https://wa.me/919319013789",
    meta: "Avg. reply: 10 mins",
    badge: "Popular",
  },
  {
    icon: Mail,
    title: "Email Us",
    desc: "For detailed queries, proposals, and document sharing.",
    action: "Contact Us",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=support@arthovista.com",
    meta: "support@arthovista.com",
    badge: "Official",
  },
];

export default function Contact() {
  useDocumentMetadata(CONTACT_SEO.title, CONTACT_SEO.description, {
    canonical: CONTACT_SEO.canonical,
    image: CONTACT_SEO.image,
    imageAlt: CONTACT_SEO.imageAlt,
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { verifyStatus, verifyMessage, verifyMobile, resetVerification } = useMobileVerification();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } = useFormTracking({
    formId: "contact_page_form",
    formName: "contact_page_form",
    serviceName: formData.service || "General Consultation",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (verifyStatus === "checking") {
      setError("Please wait while we verify your mobile number.");
      return;
    }
    if (verifyStatus === "failed") {
      setError(verifyMessage || "Your mobile number could not be verified. Please use an active Indian number.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
      setEnquirySuccessParam();
      trackFormSubmit(formData.service || "General Consultation");

      if (typeof window !== "undefined" && Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: "lead_form_success",
          form_name: "contact_page_form",
          service_name: formData.service || "General Consultation",
        });
      }

      setFormData({ name: "", phone: "", email: "", service: "", message: "" });
      resetVerification();
      resetFormTracking();
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F5F3EB]">
      <script type="application/ld+json">
        {JSON.stringify(contactStructuredData)}
      </script>

      {/* HERO — Google Map as background */}
      <section className="relative overflow-hidden border-b border-slate-200" style={{ minHeight: "340px" }}>

        {/* Map iframe — full bleed background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <iframe
            title="ArthoVista Office Location"
            src="https://maps.google.com/maps?q=Logix%20Cyber%20Park%2C%20Sector%2062%2C%20Noida&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-[#101E36]/75" />

        {/* Hero content */}
        <div className="relative z-10 py-16 px-6 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 text-emerald-300 border border-emerald-400/30 text-xs font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Experts Are Online — Available Now
          </span>

          <h1 className="font-display font-black text-white" style={{ fontSize: "clamp(30px, 5vw, 54px)" }}>
            Get In <span style={{ color: "#4ade80" }}>Touch</span>
          </h1>

          <p className="text-slate-200 mt-4 max-w-xl mx-auto font-normal leading-relaxed">
            Our experts are ready to help you take your business to the next level. Dedicated consultation, tailored guidance.
          </p>

          <p className="text-sm text-slate-300 mt-3 flex items-center justify-center gap-2 font-medium">
            <Clock size={14} className="text-emerald-400" />
            Mon-Sat, 9:30 AM – 6:00 PM IST · Consultation
          </p>

          {/* Office address pill */}
          <a
            href="https://maps.google.com/?q=Logix+Cyber+Park+Noida+Sector+62"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-6 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
          >
            <MapPin size={13} className="text-emerald-400 shrink-0" />
            Logix Cyber Park, Sector 62, Noida, UP – 201309
            <ArrowRight size={12} className="opacity-70" />
          </a>
        </div>
      </section>

      {/* STATS BAR */}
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

      {/* CONTACT CHANNELS */}
      <section className="py-14 px-6 bg-[#F5F3EB] border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-9">
            <div className="eyebrow">Connect With Us</div>
            <h2 className="section-title mt-2">
              We're Just a <span className="highlight">Message Away</span>
            </h2>
            <p className="text-slate-600 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Choose the way that works best for you. Our team is ready to help with your business and funding requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {channels.map((c, index) => {
              const Icon = c.icon;
              const iconStyles = [
                "bg-[#EAF4EF] text-[#16835D] border-[#D5E9DD]",
                "bg-[#EAF4EF] text-[#16835D] border-[#D5E9DD]",
                "bg-[#FFF3E8] text-[#C87932] border-[#F4DFC9]",
              ];
              const badgeStyles = [
                "bg-[#EAF4EF] text-[#16835D]",
                "bg-[#EAF4EF] text-[#16835D]",
                "bg-[#FFF3E8] text-[#B96D2C]",
              ];
              return (
                <a
                  key={c.title}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group relative bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-[#B9D9C8] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${iconStyles[index]}`}>
                      <Icon size={21} />
                    </div>
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full ${badgeStyles[index]}`}>
                      {c.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-[#101E36] text-lg mt-5">{c.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-2 min-h-[42px]">{c.desc}</p>

                  <div className="border-t border-slate-100 mt-5 pt-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wide">
                        {c.title === "WhatsApp Chat" ? "Availability" : c.title === "Email Us" ? "Email Address" : "Phone Number"}
                      </p>
                      <p className="text-sm font-bold text-slate-800 mt-1 truncate">{c.meta}</p>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-2 text-sm font-bold text-[#16835D] group-hover:text-[#116747] transition-colors">
                      {c.action}
                      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-10 md:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[1fr_1.3fr] gap-8 lg:gap-10">

            {/* Left — office details */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="eyebrow">We're Here to Help</div>
                <h2 className="section-title mb-3">
                  Let's <span className="highlight">Talk Business</span>
                </h2>
                <p className="text-slate-600 text-base font-normal mb-8">
                  Reach out through any channel or fill the form — our MSME experts will respond within 24 hours.
                </p>

                {/* Contact details */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-[#F5F3EB]">
                    <div className="w-10 h-10 shrink-0 bg-[#EAF4EF] border border-[#D5E9DD] rounded-xl flex items-center justify-center text-[#16835D]">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Office Address</p>
                      <p className="text-sm font-semibold text-slate-800 mt-1 leading-relaxed">
                        Logix Cyber Park, Sector 62, Noida, UP – 201309
                      </p>
                      <p className="text-xs text-slate-500 font-medium mt-1 flex items-center gap-1">
                        <Clock size={11} className="text-[#16835D]" />
                        Mon–Sat, 9:30 AM – 6:00 PM IST
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-[#F5F3EB]">
                    <div className="w-10 h-10 shrink-0 bg-[#EAF4EF] border border-[#D5E9DD] rounded-xl flex items-center justify-center text-[#16835D]">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Phone</p>
                      <a href="tel:+919319013789" className="text-sm font-semibold text-slate-800 mt-1 inline-block hover:text-[#16835D] transition-colors">
                        +91 93190 13789
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-[#F5F3EB]">
                    <div className="w-10 h-10 shrink-0 bg-[#FFF3E8] border border-[#F4DFC9] rounded-xl flex items-center justify-center text-[#C87932]">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email</p>
                      <a href="mailto:support@arthovista.com" className="text-sm font-semibold text-slate-800 mt-1 inline-block hover:text-[#16835D] transition-colors">
                        support@arthovista.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3 mt-8">
                <a href="tel:+919319013789" className="btn-primary-3d">
                  <PhoneCall size={14} /> Call Now
                </a>
                <a
                  href="https://wa.me/919319013789"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#16835D] border border-[#B9D9C8] hover:bg-[#EAF4EF] font-bold text-sm px-5 py-3 rounded-xl transition-colors"
                >
                  <WhatsAppIcon size={14} /> WhatsApp
                </a>
              </div>

              <p className="text-xs text-slate-600 font-semibold flex items-center gap-2 mt-6">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
                </span>
                3 experts online — Ready to assist you right now
              </p>
            </div>

            {/* Right — Form */}
            <div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white">
                <div className="p-5 flex items-center justify-between bg-[#101E36] text-white border-b border-[#263B59]">
                  <div>
                    <h2 className="font-display font-bold text-white text-lg">Send Us a Message</h2>
                    <p className="text-slate-300 text-xs font-medium mt-0.5">We'll get back to you within 24 hours</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="text-amber-300 fill-amber-300" />
                    ))}
                  </div>
                </div>

                <div className="bg-white p-7">
                  {submitted ? (
                    <div className="py-12 text-center">
                      <div className="w-16 h-16 bg-[#EAF4EF] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#D5E9DD]">
                        <CheckCircle size={32} className="text-[#16835D]" />
                      </div>
                      <h3 className="font-display font-bold text-[#101E36] text-xl">Message Sent!</h3>
                      <p className="text-slate-600 mt-2 text-sm font-medium">Our expert will call you within 24 hours.</p>
                    </div>
                  ) : (
                    <form
                      className="space-y-4"
                      onSubmit={handleSubmit}
                      onChange={(e) => {
                        const target = e.target;
                        trackFieldInteraction(
                          target.name || target.placeholder || target.tagName.toLowerCase(),
                          target.value
                        );
                      }}
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            placeholder="Ramesh Kumar"
                            required
                            value={formData.name}
                            className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all shadow-2xs"
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>

                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1.5">Phone Number *</label>
                          <div className="relative">
                            <input
                              type="tel"
                              placeholder="93190 13789"
                              required
                              value={formData.phone}
                              className={`w-full px-4 pr-10 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border text-sm font-medium focus:outline-none focus:ring-2 transition-all shadow-2xs ${
                                verifyStatus === "verified"
                                  ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/15 bg-emerald-50/30"
                                  : verifyStatus === "failed"
                                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/15 bg-red-50/30"
                                  : "border-slate-300 focus:border-[#16835D] focus:ring-[#16835D]/10"
                              }`}
                              onChange={(e) => {
                                setFormData({ ...formData, phone: e.target.value });
                                if (verifyStatus !== "idle") resetVerification();
                              }}
                              onBlur={() => verifyMobile(formData.phone)}
                            />
                            <MobileVerifyIcon status={verifyStatus} />
                          </div>
                          <MobileVerifyMessage status={verifyStatus} message={verifyMessage} />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">Email Address</label>
                        <input
                          type="email"
                          placeholder="ramesh@example.com"
                          value={formData.email}
                          className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all shadow-2xs"
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">Service Interested In</label>
                        <select
                          value={formData.service}
                          className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all shadow-2xs"
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        >
                          <option value="">Select service</option>
                          <option>Business Registration</option>
                          <option>Government Schemes</option>
                          <option>Loan Products</option>
                          <option>Certifications</option>
                          <option>GST & Tax</option>
                          <option>NGO Services</option>
                          <option>Digital Marketing</option>
                          <option>DPR & Pitch Deck</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">Tell Us About Your Business</label>
                        <textarea
                          rows={4}
                          placeholder="Tell us what you need help with — business stage, industry, funding requirements..."
                          value={formData.message}
                          className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all resize-none shadow-2xs"
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm font-semibold">
                          <span className="shrink-0">⚠️</span>
                          <span>{error}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary-3d w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed shadow-md cursor-pointer"
                      >
                        {loading ? (
                          <>
                            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>Send Message <Send size={15} /></>
                        )}
                      </button>

                      <p className="text-center text-xs font-medium text-slate-500">
                        Your information is secure · No hidden fees · 100% Confidential
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
