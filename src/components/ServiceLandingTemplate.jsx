import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Layers,
  LoaderCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { useConsultation } from "../context/ConsultationContext";
import { setEnquirySuccessParam, clearEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import { isValidIndianMobile } from "../utils/validation";
import { useMobileVerification } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "./MobileVerifyStatus";
import { serviceLandingData } from "../data/serviceLandingData";

export default function ServiceLandingTemplate({ serviceKey }) {
  const service = serviceLandingData[serviceKey];
  const { openConsultationModal } = useConsultation();
  const [openFaq, setOpenFaq] = useState(0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subService: service?.subServices?.[0]?.title || "",
  });
  const [status, setStatus] = useState("idle");
  const [errMsg, setErrMsg] = useState("");
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();

  useDocumentMetadata(
    service?.seo?.title || `${service?.title} | ArthoVista`,
    service?.seo?.description || service?.description,
    {
      canonical: service?.seo?.canonical,
      imageAlt: service?.seo?.imageAlt,
    }
  );

  if (!service) return null;

  const Icon = service.icon;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus("error");
      setErrMsg("Please enter your full name.");
      return;
    }
    if (!isValidIndianMobile(form.phone)) {
      setStatus("error");
      setErrMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (verifyStatus === "checking") {
      setStatus("error");
      setErrMsg("Please wait while we verify your mobile number.");
      return;
    }
    if (verifyStatus === "failed") {
      setStatus("error");
      setErrMsg(
        verifyMessage ||
          "Your mobile number could not be verified. Please use an active Indian number."
      );
      return;
    }

    setStatus("loading");
    setErrMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          service: `${service.title} - ${form.subService || "General"}`,
          source: `service-landing-${service.slug}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.success) {
        setStatus("success");
        setEnquirySuccessParam();
        setForm({
          name: "",
          phone: "",
          email: "",
          subService: service.subServices[0]?.title || "",
        });
        resetVerification();
      } else {
        setStatus("error");
        setErrMsg(data.message || "Unable to submit your enquiry. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrMsg("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="w-full bg-[#F5F3EB] text-[#101E36]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101E36] text-white">
        <img
          src={service.heroImage}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1426]/95 via-[#101E36]/90 to-[#083F9B]/80 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={14} />
            Back to All Services
          </Link>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-orange-300">
                <Icon size={14} />
                <span>
                  Service {service.num} · {service.badge}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[46px] leading-[1.15] text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed max-w-2xl">
                {service.tagline}. {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold text-sm shadow-lg shadow-green-900/30 transition-all"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight size={16} />
                </a>

                <a
                  href="tel:+919319013789"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all"
                >
                  <PhoneCall size={15} className="text-orange-300" />
                  <span>+91 93190 13789</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 max-w-xl">
                {service.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl bg-white/[0.08] border border-white/15 p-3 backdrop-blur-sm"
                  >
                    <div className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
                      {h.label}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      {h.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT INLINE ENQUIRY CARD */}
            <div
              id="service-enquiry"
              className="lg:col-span-5 bg-white text-[#101E36] rounded-2xl p-6 sm:p-7 shadow-2xl border border-[#E8EDF4]"
            >
              {status === "success" ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h2 className="font-display font-bold text-xl text-[#101E36]">
                    Enquiry Submitted!
                  </h2>
                  <p className="text-sm text-[#52647A] leading-relaxed">
                    Thank you! Our {service.title} specialist will reach out to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      clearEnquirySuccessParam();
                    }}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-[#0961C8] hover:bg-[#083F9B] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F65408]">
                      <Sparkles size={12} /> Expert Advisory
                    </span>
                    <h2 className="font-display font-bold text-xl text-[#101E36] mt-1">
                      Get Started with {service.title}
                    </h2>
                    <p className="text-xs text-[#52647A] mt-1">
                      Share your details and our specialist will guide you step-by-step.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#101E36] mb-1.5">
                      Full Name <span className="text-[#F65408]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FC] border border-[#E8EDF4] text-sm focus:outline-none focus:ring-2 focus:ring-[#0961C8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#101E36] mb-1.5">
                      Mobile Number <span className="text-[#F65408]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (verifyStatus !== "idle") resetVerification();
                        }}
                        onBlur={() => verifyMobile(form.phone)}
                        placeholder="+91 98765 43210"
                        className={`w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#F7F9FC] border text-sm focus:outline-none focus:ring-2 focus:ring-[#0961C8] ${
                          verifyStatus === "verified"
                            ? "border-emerald-400 bg-emerald-50/40"
                            : verifyStatus === "failed"
                              ? "border-red-400 bg-red-50/30"
                              : "border-[#E8EDF4]"
                        }`}
                      />
                      <MobileVerifyIcon status={verifyStatus} />
                    </div>
                    <MobileVerifyMessage status={verifyStatus} message={verifyMessage} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#101E36] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="founder@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FC] border border-[#E8EDF4] text-sm focus:outline-none focus:ring-2 focus:ring-[#0961C8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#101E36] mb-1.5">
                      Requirement
                    </label>
                    <select
                      value={form.subService}
                      onChange={(e) => setForm({ ...form, subService: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FC] border border-[#E8EDF4] text-sm focus:outline-none focus:ring-2 focus:ring-[#0961C8] cursor-pointer"
                    >
                      {service.subServices.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5"
                    >
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{errMsg}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 transition-all"
                  >
                    {status === "loading" ? (
                      <>
                        <LoaderCircle size={16} className="animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Callback</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#52647A]">
                    <ShieldCheck size={13} className="text-[#087F32]" />
                    <span>100% confidential · No spam</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SCOPE & SUB-SERVICES */}
      <section className="py-14 sm:py-18 px-4 sm:px-6 bg-[#F5F3EB]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F65408]">
              <Layers size={14} /> Scope &amp; Solutions
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#101E36] mt-2">
              What We Offer Under {service.title}
            </h2>
            <p className="text-[#52647A] text-sm sm:text-base leading-relaxed mt-3">
              {service.longDesc}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {service.subServices.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#E8EDF4] rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-[#F65408]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#E5F5E5] text-[#087F32] flex items-center justify-center shrink-0">
                      <CheckCircle size={18} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#101E36]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#52647A] leading-relaxed mt-2">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8EDF4] flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#083F9B] bg-[#DCEBFA]/60 px-3 py-1 rounded-full">
                    Ideal for: {item.idealFor}
                  </span>
                  <button
                    type="button"
                    onClick={() => openConsultationModal(`${service.title} - ${item.title}`)}
                    className="text-xs font-bold text-[#F65408] hover:text-[#C94308] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="py-14 px-4 sm:px-6 bg-white border-y border-[#E8EDF4]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F65408]">
              How It Works
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#101E36] mt-2">
              Simple 3-Step Execution
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-[#F7F9FC] border border-[#E8EDF4] p-6 relative"
              >
                <span className="font-display font-black text-3xl text-[#0961C8]/20">
                  {step.step}
                </span>
                <h3 className="font-display font-bold text-lg text-[#101E36] mt-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#52647A] leading-relaxed mt-2">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS & DELIVERABLES */}
      <section className="py-14 px-4 sm:px-6 bg-[#F5F3EB]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E8EDF4] rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-display font-bold text-lg text-[#101E36] flex items-center gap-2">
                <Clock size={18} className="text-[#F65408]" />
                Documents Required
              </h3>
              <span className="text-xs font-bold text-[#087F32] bg-[#E5F5E5] px-3 py-1 rounded-full">
                {service.timeline}
              </span>
            </div>
            <ul className="space-y-3">
              {service.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-sm text-[#52647A]">
                  <span className="w-2 h-2 rounded-full bg-[#F65408] mt-1.5 shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E8EDF4] rounded-2xl p-6 sm:p-7">
            <h3 className="font-display font-bold text-lg text-[#101E36] flex items-center gap-2 mb-4">
              <FileText size={18} className="text-[#0961C8]" />
              Official Deliverables
            </h3>
            <ul className="space-y-3">
              {service.deliverables.map((del) => (
                <li key={del} className="flex items-start gap-2.5 text-sm text-[#52647A]">
                  <CheckCircle2 size={16} className="text-[#087F32] mt-0.5 shrink-0" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-14 px-4 sm:px-6 bg-white border-t border-[#E8EDF4]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F65408]">
              FAQs
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#101E36] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="border border-[#E8EDF4] rounded-2xl bg-[#F7F9FC] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-[#101E36] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#52647A] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#52647A] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
