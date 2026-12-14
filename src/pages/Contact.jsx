import { useState } from "react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import useFormTracking from "../hooks/useFormTracking";
import { useMobileVerification } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "../components/MobileVerifyStatus";
import { Phone, Mail, MapPin,Send,Building2,HandCoins, Landmark,  Clock, PhoneCall, CheckCircle, ArrowRight, Star,
} from "lucide-react";

const stats = [
  { value: "120+", label: "Businesses Helped" },
  { value: "< 24h", label: "First Response" },
  { value: "98%", label: "Success Rate" },
  { value: "4.9/5", label: "Customer Rating" },
];
const WhatsAppIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}xmlns="http://www.w3.org/2000/svg">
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

const quickLinks = [
  {
    icon: Building2,
    title: "Business Registration",
    desc: "Private Limited, OPC, LLP, Partnership, Section 8",
    color: "text-[#16835D] bg-[#EAF4EF]",
  },
  {
    icon: HandCoins,
    title: "MSME Loans",
    desc: "Working capital, term loan, Mudra, Stand-Up India",
    color: "text-[#16835D] bg-[#EAF4EF]",
  },
  {
    icon: Landmark,
    title: "Government Schemes",
    desc: "PMEGP, CGTMSE, Startup India, Subsidies",
    color: "text-[#C87932] bg-[#FFF3E8]",
  },
];

export default function Contact() {
  useDocumentMetadata(
    "Contact ArthoVista | MSME & Business Consultants",
    "Contact ArthoVista for MSME consulting, government schemes, business loans, funding assistance and business support."
  );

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
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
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
        throw new Error(
          data.message || "Something went wrong. Please try again."
        );
      }

      setSubmitted(true);
      setEnquirySuccessParam();
      trackFormSubmit(formData.service || "General Consultation");

      if (
        typeof window !== "undefined" &&
        Array.isArray(window.dataLayer)
      ) {
        window.dataLayer.push({
          event: "lead_form_success",
          form_name: "contact_page_form",
          service_name: formData.service || "General Consultation",
        });
      }
      setFormData({name: "",phone: "",email: "",service: "",message: "",});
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

      {/*  HERO  */}
      <section className="relative py-16 px-6 overflow-hidden border-b border-slate-200 bg-[#F5F3EB]">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-[#EAF4EF] text-[#16835D] border border-[#D5E9DD] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16835D] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16835D]" />
            </span>Experts Are Online — Available Now</span>

          <h1 className="font-display font-black text-[#101E36]" style={{ fontSize: "clamp(30px, 5vw, 54px)" }}>
            Get In <span className="text-[#16835D]">Touch</span>
          </h1>

          <p className="text-slate-600 mt-4 max-w-xl mx-auto font-normal leading-relaxed">
            Our experts are ready to help you take your business to the next
            level. Dedicated consultation, tailored guidance.
          </p>

          <p className="text-sm text-slate-500 mt-3 flex items-center justify-center gap-2 font-medium">
            <Clock size={14} className="text-[#16835D]" />
            Mon-Sat, 9:30 AM - 6:00 PM IST · Consultation
          </p>
        </div>
      </section>

      {/*  STATS BAR  */}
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

      {/*  CONTACT CHANNELS  */}
      <section className="py-14 px-6 bg-[#F5F3EB] border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-9">
            <div className="eyebrow">Connect With Us</div>

            <h2 className="section-title mt-2">
              We're Just a <span className="highlight">Message Away</span>
            </h2>

            <p className="text-slate-600 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Choose the way that works best for you. Our team is ready to
              help with your business and funding requirements.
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
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center ${iconStyles[index]}`}
                    >
                      <Icon size={21} />
                    </div>

                    <span
                      className={`text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full ${badgeStyles[index]}`}
                    >
                      {c.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-[#101E36] text-lg mt-5">
                    {c.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mt-2 min-h-[42px]">
                    {c.desc}
                  </p>

                  <div className="border-t border-slate-100 mt-5 pt-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wide">
                        {c.title === "WhatsApp Chat"
                          ? "Availability"
                          : c.title === "Email Us"
                            ? "Email Address"
                            : "Phone Number"}
                      </p>

                      <p className="text-sm font-bold text-slate-800 mt-1 truncate">
                        {c.meta}
                      </p>
                    </div>

                    <span className="shrink-0 inline-flex items-center gap-2 text-sm font-bold text-[#16835D] group-hover:text-[#116747] transition-colors">
                      {c.action}
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/*  MAIN CONTACT SECTION  */}
      <section className="py-10 md:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[1fr_1.3fr] gap-8 lg:gap-10">

            {/* Left Side */}
            <div>
              <div className="eyebrow">We're Here to Help</div>

              <h2 className="section-title mb-3">
                Let's <span className="highlight">Talk Business</span>
              </h2>

              <p className="text-slate-600 text-base font-normal mb-8">
                Choose your preferred way to connect with our MSME experts.
              </p>

              {/* Office Info */}
              <div className="bg-white rounded-2xl p-6 mb-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#EAF4EF] rounded-xl flex items-center justify-center shrink-0 border border-[#D5E9DD]">
                    <MapPin size={20} className="text-[#16835D]" />
                  </div>

                  <div>
                    <p className="font-bold text-[#101E36] text-base">
                      Visit Our Office in Noida
                    </p>

                    <p className="text-sm font-normal text-slate-600 mt-1 leading-relaxed">
                      Logix Cyber Park, Sector 62, Noida, UP - 201309
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {[
                        "Business Registration",
                        "MSME Loans",
                        "Govt. Schemes",
                        "PMEGP",
                      ].map((t) => (
                        <span
                          key={t}
                          className="text-[11px] bg-slate-50 border border-slate-200 rounded-full px-2.5 py-1 text-slate-700 font-bold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-slate-500 font-semibold mt-3 flex items-center gap-1.5">
                      <Clock size={12} className="text-[#16835D]" />
                      Mon-Sat 9:30 AM - 6:00 PM · 500+ approved visits
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="grid grid-cols-1 gap-3 mb-6">
                {quickLinks.map((q) => (
                  <div
                    key={q.title}
                    className="bg-white rounded-xl p-4 flex items-center gap-3 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#B9D9C8] transition-all duration-300 group"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${q.color}`}
                    >
                      <q.icon size={18} />
                    </div>

                    <div className="flex-1">
                      <p className="font-bold text-[#101E36] text-sm">
                        {q.title}
                      </p>

                      <p className="text-xs font-medium text-slate-600 mt-0.5">
                        {q.desc}
                      </p>
                    </div>

                    <ArrowRight
                      size={14}
                      className="text-[#16835D] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-600 font-semibold flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
                </span>
                3 experts online — Ready to assist you right now
              </p>
            </div>

            {/* Right - Form */}
            <div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white">
                <div className="p-5 flex items-center justify-between bg-[#101E36] text-white border-b border-[#263B59]">
                  <div>
                    <h2 className="font-display font-bold text-white text-lg">
                      Send Us a Message
                    </h2>

                    <p className="text-slate-300 text-xs font-medium mt-0.5">
                      We'll get back to you within 24 hours
                    </p>
                  </div>

                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        className="text-amber-300 fill-amber-300"
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-white p-7">
                  {submitted ? (
                    <div className="py-12 text-center">
                      <div className="w-16 h-16 bg-[#EAF4EF] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#D5E9DD]">
                        <CheckCircle size={32} className="text-[#16835D]" />
                      </div>

                      <h3 className="font-display font-bold text-[#101E36] text-xl">
                        Message Sent!
                      </h3>

                      <p className="text-slate-600 mt-2 text-sm font-medium">
                        Our expert will call you within 24 hours.
                      </p>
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
                          <label className="text-xs font-bold text-slate-700 block mb-1.5">
                            Full Name *
                          </label>

                          <input type="text" placeholder="Ramesh Kumar" required value={formData.name}
                            className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all shadow-2xs"
                            onChange={(e) =>
                              setFormData({...formData,name: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1.5">
                            Phone Number *
                          </label>

                          <div className="relative">
                            <input type="tel" placeholder="93190 13789"required value={formData.phone}
                              className={`w-full px-4 pr-10 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border text-sm font-medium focus:outline-none focus:ring-2 transition-all shadow-2xs ${
                                verifyStatus === "verified"
                                  ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/15 bg-emerald-50/30"
                                  : verifyStatus === "failed"
                                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/15 bg-red-50/30"
                                  : "border-slate-300 focus:border-[#16835D] focus:ring-[#16835D]/10"
                              }`}
                              onChange={(e) => {
                                setFormData({...formData,phone: e.target.value,});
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
                        <input type="email" placeholder="ramesh@example.com" value={formData.email}
                          className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all shadow-2xs"
                          onChange={(e) =>setFormData({...formData,email: e.target.value,})}/>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">Service Interested In</label>

                        <select
                          value={formData.service}
                          className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all shadow-2xs"
                          onChange={(e) =>setFormData({...formData,service: e.target.value,})}>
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

                        <textarea rows={4}
                          placeholder="Tell us what you need help with — business stage, industry, funding requirements..."
                          value={formData.message}
                          className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 transition-all resize-none shadow-2xs"
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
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
                          <>Send Message
                            <Send size={15} />
                          </>
                        )}
                      </button>

                      <p className="text-center text-xs font-medium text-slate-500">
                        Your information is secure · No hidden fees · 100%
                        Confidential
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  MAP + ADDRESS  */}
      <section className="py-16 px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="eyebrow">Find Us</div>

            <h2 className="section-title mt-2">Visit Our <span className="highlight">Office</span></h2>

            <p className="text-slate-600 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Meet our team at our Noida office and discuss how we can
              support your business growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-[0.85fr_1.5fr] rounded-2xl overflow-hidden border border-slate-200 shadow-md">

            {/* Office Information */}
            <div className="relative p-7 sm:p-9 bg-[#F5F3EB] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF4EF] border border-[#D5E9DD] text-[#16835D] text-xs font-bold">
                  <MapPin size={13} />
                  Our Office
                </div>

                <h3 className="font-display font-black text-[#101E36] text-2xl mt-5">
                  Let's Meet in Person
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mt-3">
                  Visit us for business consultation, MSME funding guidance
                  and assistance with your business requirements.
                </p>

                <div className="space-y-5 mt-8">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#16835D]">
                      <MapPin size={18} />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Office Address
                      </p>

                      <p className="text-sm font-semibold text-slate-800 leading-relaxed mt-1">
                        Logix Cyber Park, Sector 62, Noida, UP - 201309
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#16835D]">
                      <Phone size={18} />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Phone</p>

                      <a href="tel:+919319013789"
                        className="text-sm font-semibold text-slate-800 mt-1 inline-block hover:text-[#16835D] transition-colors"
                      >+91 93190 13789</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#C87932]">
                      <Mail size={18} />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Email
                      </p>

                      <a
                        href="mailto:support@arthovista.com"
                        className="text-sm font-semibold text-slate-800 mt-1 inline-block hover:text-[#16835D] transition-colors"
                      >
                        support@arthovista.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#C87932]">
                      <Clock size={18} />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Working Hours
                      </p>

                      <p className="text-sm font-semibold text-slate-800 mt-1">
                        Mon-Sat, 9:30 AM - 6:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-9">
                <a href="tel:+919319013789" className="btn-primary-3d">
                  <PhoneCall size={14} />
                  Call Now
                </a>

                <a
                  href="https://wa.me/919319013789"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#16835D] border border-[#B9D9C8] hover:bg-[#EAF4EF] font-bold text-sm px-5 py-3 rounded-xl transition-colors"
                >
                  <WhatsAppIcon size={14} />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Google Map */}
            <div className="relative min-h-[380px] lg:min-h-[540px] bg-slate-100 group overflow-hidden">
              <iframe
                title="ArthoVista Office - Logix Cyber Park, Noida"
                src="https://maps.google.com/maps?q=Logix%20Cyber%20Park%2C%20Sector%2062%2C%20Noida&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 transition-transform duration-500 group-hover:scale-[1.01]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              <a
                href="https://maps.google.com/?q=Logix+Cyber+Park+Noida+Sector+62"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-5 right-5 z-10 inline-flex items-center gap-2 bg-white text-[#101E36] border border-slate-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300"
              >
                <MapPin size={14} className="text-[#16835D]" />
                Get Directions
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}