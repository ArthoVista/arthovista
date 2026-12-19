
import { useState, useEffect } from "react";
import { setEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import {
  X,
  CheckCircle,
  Sparkles,
  PhoneCall,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useConsultation } from "../context/ConsultationContext";
import useFormTracking from "../hooks/useFormTracking";
import { useMobileVerification, isValidIndianMobile } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "./MobileVerifyStatus";

export default function ConsultationModal() {
  const { isOpen, presetService, closeConsultationModal } =
    useConsultation();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
  });

  const [status, setStatus] = useState("idle");
  const [errMsg, setErrMsg] = useState("");
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(false);
  const [newsletterNote, setNewsletterNote] = useState("");
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "global_consultation_modal",
      formName: "consultation_modal_form",
      serviceName: form.service || presetService || "General Consultation",
      isActive: isOpen,
    });

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: "",
        phone: "",
        email: "",
        service: presetService || "General Consultation",
      });

      setStatus("idle");
      setErrMsg("");
      setSubscribeNewsletter(false);
      setNewsletterNote("");
      resetVerification();
      resetFormTracking();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, presetService, resetFormTracking, resetVerification]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        closeConsultationModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeConsultationModal]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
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
      setErrMsg(verifyMessage || "Your mobile number could not be verified. Please use an active Indian number.");
      return;
    }
    if (subscribeNewsletter && !form.email.trim()) {
      setStatus("error");
      setErrMsg("Please enter your email address to subscribe to the ArthoVista Gazette.");
      return;
    }
    setStatus("loading");
    setErrMsg("");
    setNewsletterNote("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: form.service || "General Consultation",
          source: "global-consultation-modal",
        }),
      });

      const data = await res.json();

      if (data.success) {
        if (subscribeNewsletter && form.email.trim()) {
          try {
            const nlRes = await fetch("/api/newsletter/subscribe", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: form.name.trim(),
                email: form.email.trim(),
              }),
            });
            const nlData = await nlRes.json().catch(() => ({}));
            if (nlRes.ok && nlData?.ok) {
              setNewsletterNote(
                nlData.alreadyConfirmed
                  ? "You are already subscribed to the ArthoVista Gazette."
                  : "We also sent a confirmation link to your email for the ArthoVista Gazette."
              );
            } else {
              setNewsletterNote(
                nlData?.error || "Note: We couldn't send the newsletter confirmation email right now."
              );
            }
          } catch {
            setNewsletterNote(
              "Note: We couldn't send the newsletter confirmation email right now."
            );
          }
        }
        setStatus("success");
        setEnquirySuccessParam();
        trackFormSubmit(form.service || presetService || "General Consultation");
      } else {
        setErrMsg(
          data.message || "Unable to send request. Please try again."
        );
        setStatus("error");
      }
    } catch {
      setErrMsg("Network error. Please check connection and try again.");
      setStatus("error");
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-[#FAF9F6] text-[#26332B] border border-[#E8E5DE] focus:outline-none focus:border-[#E87532] focus:ring-2 focus:ring-[#E87532]/10 placeholder:text-[#A4A49C] text-sm transition-all";

  const labelClass =
    "text-[12px] font-semibold text-[#39443B] block mb-2";

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-[#17241D]/65 backdrop-blur-sm animate-fade-in"
      onClick={(e) =>
        e.target === e.currentTarget && closeConsultationModal()
      }
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-[510px] max-h-[92vh] overflow-y-auto bg-white border border-[#EAE7DF] rounded-[24px] shadow-[0_25px_80px_rgba(0,0,0,0.18)] text-[#26332B] animate-scale-in">

        {/* Top accent */}
        <div className="h-[4px] bg-gradient-to-r from-[#E87532] via-[#E99A60] to-[#245B45]" />

        {/* Close button */}
        <button
          onClick={closeConsultationModal}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F4F0] hover:bg-[#EEECE5] flex items-center justify-center text-[#657067] hover:text-[#26332B] transition-all cursor-pointer z-10"
          aria-label="Close modal"
        >
          <X size={17} />
        </button>

        <div className="p-6 sm:p-9">

          {/* Header */}
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[#FFF0E5] flex items-center justify-center text-[#D96B2D]">
              <Sparkles size={17} />
            </div>

            <span className="text-[11px] font-bold text-[#D96B2D] uppercase tracking-[1.5px]">
              Let's Build Your Business
            </span>
          </div>

          <h3 className="font-display font-bold text-[26px] sm:text-[30px] leading-tight text-[#24372B] pr-8">
            Let's Discuss Your
            <span className="text-[#E87532]"> Business Goals.</span>
          </h3>

          <p className="text-[#747B72] text-sm mt-2 mb-7 leading-relaxed max-w-[390px]">
            Tell us what you need. Our team will connect with you
            to explore the right solutions for your business.
          </p>

          {status === "success" ? (
            <div className="py-9 text-center">
              <div className="w-[68px] h-[68px] rounded-full bg-[#EAF3EC] flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={34} className="text-[#34744F]" />
              </div>

              <h4 className="font-display font-bold text-2xl text-[#24372B]">
                Thank You!
              </h4>

              <p className="text-[#747B72] text-sm mt-2 leading-relaxed max-w-[330px] mx-auto">
                Your enquiry has been submitted successfully.
                Our team will get in touch with you soon.
              </p>

              {newsletterNote && (
                <p className="text-xs font-medium text-[#245B45] bg-[#EAF3EC] border border-[#CFE4D5] rounded-xl px-4 py-2.5 mt-4 max-w-[360px] mx-auto">
                  {newsletterNote}
                </p>
              )}

              <button
                onClick={closeConsultationModal}
                className="mt-7 px-8 py-3 rounded-xl bg-[#E87532] hover:bg-[#D76526] text-white font-semibold text-sm transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              onChange={(e) => {
                const target = e.target;
                trackFieldInteraction(
                  target.name || target.placeholder || target.tagName.toLowerCase(),
                  target.value
                );
              }}
              className="space-y-4"
            >

              <div>
                <label className={labelClass}>
                  Full Name <span className="text-[#E87532]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    Phone Number <span className="text-[#E87532]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (verifyStatus !== "idle") resetVerification();
                      }}
                      onBlur={() => verifyMobile(form.phone)}
                      className={`${inputClass} pr-10 ${
                        verifyStatus === "verified"
                          ? "!border-emerald-400 bg-emerald-50/40"
                          : verifyStatus === "failed"
                          ? "!border-red-400 bg-red-50/30"
                          : ""
                      }`}
                    />
                    <MobileVerifyIcon status={verifyStatus} />
                  </div>
                  <MobileVerifyMessage status={verifyStatus} message={verifyMessage} />
                </div>

                <div>
                  <label className={labelClass}>
                    Email Address {subscribeNewsletter && <span className="text-[#E87532]">*</span>}
                  </label>
                  <input
                    type="email"
                    required={subscribeNewsletter}
                    placeholder="Your email address"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  How Can We Help You?
                </label>

                <select
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className={`${inputClass} cursor-pointer`}
                >
                  <optgroup label="Government Schemes & Subsidies">
                    <option value="PMEGP Subsidy Scheme Leads">
                      PMEGP Subsidy
                    </option>
                    <option value="CGTMSE Collateral-Free Loans Leads">
                      CGTMSE Collateral-Free Loan
                    </option>
                    <option value="Mudra Loans Leads">
                      Mudra Loan
                    </option>
                    <option value="PM-FME Food Processing Subsidy Leads">
                      PM-FME Food Processing Subsidy
                    </option>
                    <option value="MSME Sustainable (ZED) Certification Leads">
                      MSME ZED Certification
                    </option>
                    <option value="Startup India Seed Fund Leads">
                      Startup India Seed Fund
                    </option>
                  </optgroup>

                  <optgroup label="Loans & Financial Solutions">
                    <option value="Business & MSME Loan Leads">
                      Business & MSME Loan
                    </option>
                    <option value="Machinery & Equipment Financing Leads">
                      Machinery & Equipment Financing
                    </option>
                    <option value="Working Capital / CC Limit Leads">
                      Working Capital / CC / OD
                    </option>
                    <option value="Home Loan & LAP Leads">
                      Home Loan & Loan Against Property
                    </option>
                    <option value="Invoice Discounting Leads">
                      Invoice Discounting
                    </option>
                  </optgroup>

                  <optgroup label="Business Registration & Compliance">
                    <option value="Business Registration Leads">
                      Business Registration
                    </option>
                    <option value="Private Limited Company Leads">
                      Private Limited Company
                    </option>
                    <option value="LLP Registration Leads">
                      LLP Registration
                    </option>
                    <option value="ISO Certification Leads">
                      ISO Certification
                    </option>
                    <option value="FSSAI License Leads">
                      FSSAI License
                    </option>
                    <option value="GST & Tax Compliance Leads">
                      GST & Tax Compliance
                    </option>
                    <option value="Trademark & IP Protection Leads">
                      Trademark & IP Protection
                    </option>
                  </optgroup>

                  <optgroup label="Other">
                    <option value="General Consultation Leads">
                      General Business Consultation
                    </option>
                  </optgroup>
                </select>
              </div>

              <label className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF9F6] border border-[#E8E5DE] cursor-pointer hover:border-[#E87532]/50 transition-colors">
                <input
                  type="checkbox"
                  checked={subscribeNewsletter}
                  onChange={(e) => setSubscribeNewsletter(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#D5D2CA] text-[#E87532] focus:ring-[#E87532] cursor-pointer accent-[#E87532]"
                />
                <span className="text-xs text-[#39443B] leading-relaxed">
                  Subscribe to the <strong className="font-semibold text-[#24372B]">ArthoVista Gazette</strong> for weekly MSME funding &amp; government scheme updates (confirmation link sent via email).
                </span>
              </label>

              {status === "error" && (
                <p className="text-red-700 text-xs bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  {errMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-[#E87532] hover:bg-[#D76526] text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-60 cursor-pointer shadow-[0_5px_15px_rgba(232,117,50,0.18)]"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 pt-2 text-[11px] text-[#858A81]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#34744F]" />
                  Your information is secure
                </span>

                <span className="hidden sm:block text-[#D5D2CA]">|</span>

                <a
                  href="tel:+919319013789"
                  className="flex items-center gap-1.5 hover:text-[#D96B2D] transition-colors"
                >
                  <PhoneCall size={13} className="text-[#E87532]" />
                  +91 93190 13789
                </a>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}
