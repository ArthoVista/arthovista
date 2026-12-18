import { useRef, useState } from "react";
import {
  ArrowDown, Briefcase, CheckCircle2, Clock, FileText, GraduationCap, Lightbulb, Loader2, Mail, MapPin, Upload, Users, X,
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam, clearEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import { careerJobs, experienceLevels } from "../utils/careerJobs";
import { useMobileVerification, isValidIndianMobile } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "../components/MobileVerifyStatus";
import {
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const CAREERS_SEO = publicSeoPages.careers;
const careersStructuredData = createPageStructuredData(
  createSimpleWebPageSchema(CAREERS_SEO)
);

const whyJoinPillars = [
  {
    icon: GraduationCap,
    title: "Learning and Professional Growth",
    description: "Gain practical exposure to MSME consulting, government funding frameworks, regulatory compliance, and business advisory workflows.",
  },
  {
    icon: Users,
    title: "Collaborative Working Environment",
    description: "Work alongside analysts, compliance specialists, and client advisors who share knowledge and support clear, accountable execution.",
  },
  {
    icon: Lightbulb,
    title: "Meaningful Business Solutions",
    description: "Contribute directly to helping entrepreneurs and growing enterprises secure registrations, certifications, and structured financing.",
  },
];

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  position: careerJobs[0]?.title || "General Application",
  experienceLevel: experienceLevels[0],
  currentLocation: "",
  coverLetter: "",
};

export default function Careers() {
  useDocumentMetadata(CAREERS_SEO.title, CAREERS_SEO.description, {
    canonical: CAREERS_SEO.canonical,
    image: CAREERS_SEO.image,
    imageAlt: CAREERS_SEO.imageAlt,
  });

  const [form, setForm] = useState(initialFormState);
  const [resumeFile, setResumeFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const [errorMsg, setErrorMsg] = useState("");

  const formSectionRef = useRef(null);
  const openingsRef = useRef(null);
  const fileInputRef = useRef(null);
  const nameInputRef = useRef(null);

  const handleExploreClick = () => {
    openingsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleApplyForJob = (jobTitle) => {
    setForm((prev) => ({ ...prev, position: jobTitle }));
    setSubmitResult(null);
    setErrorMsg("");
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setErrorMsg("");
    if (!file) {
      setResumeFile(null);
      return;
    }

    const allowedExtensions = /\.(pdf|doc|docx)$/i;
    if (!allowedExtensions.test(file.name)) {
      setErrorMsg("Please upload a PDF, DOC, or DOCX resume (PDF preferred).");
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Resume file size must be 5 MB or less.");
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
  };

  const clearResumeFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitResult(null);

    if (!isValidIndianMobile(form.phone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (verifyStatus === "checking") {
      setErrorMsg("Please wait while we verify your mobile number.");
      return;
    }
    if (verifyStatus === "failed") {
      setErrorMsg(verifyMessage || "Your mobile number could not be verified. Please use an active Indian number.");
      return;
    }

    if (!resumeFile) {
      setErrorMsg("Please attach your resume (PDF preferred) before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", form.fullName.trim());
      formData.append("email", form.email.trim());
      formData.append("phone", form.phone.trim());
      formData.append("position", form.position);
      formData.append("experienceLevel", form.experienceLevel);
      formData.append("currentLocation", form.currentLocation.trim());
      formData.append("coverLetter", form.coverLetter.trim());
      formData.append("resume", resumeFile);

      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        setErrorMsg(
          data?.message ||
          "Unable to submit your application right now. Please try again or email hr@arthovista.com."
        );
        return;
      }

      setEnquirySuccessParam();
      setSubmitResult({
        message: data.message,
        resumeStored: Boolean(data.resumeStored),
        resumeStorageStatus: data.resumeStorageStatus || (data.resumeStored ? "stored_in_drive" : "disabled"),
        appliedPosition: form.position,
      });
      setForm(initialFormState);
      resetVerification();
      clearResumeFile();
    } catch {
      setErrorMsg(
        "Network error while submitting your application. Please try again or reach out to hr@arthovista.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F3EB] text-[#52647A]">
      <script type="application/ld+json">
        {JSON.stringify(careersStructuredData)}
      </script>
      {/*  HERO SECTION  */}
      <section className="bg-[#F5F3EB] border-b border-[#E8EDF4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 md:pt-8 md:pb-20">
          {/* Top-right HR contact bar */}
          <div className="flex justify-end mb-8">
            <a href="mailto:hr@arthovista.com" className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF0DC] border border-[#FFA126]/40 text-[#101E36] hover:border-[#F65408] text-xs sm:text-sm font-semibold transition-colors">
              <Mail size={15} className="text-[#F65408] shrink-0" />
              <span className="text-[#52647A] font-medium">HR Desk:</span>
              <span className="text-[#101E36] font-bold">hr@arthovista.com</span>
            </a>
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF0DC] text-[#F65408] text-xs font-bold uppercase tracking-wider mb-5">
              <Briefcase size={13} />
              <span>Careers at Artho Vista</span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#101E36] leading-tight tracking-tight">
              Build Your Career With Artho Vista
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-[#52647A] leading-relaxed max-w-2xl mx-auto">
              Join a focused advisory team supporting MSMEs, startups, and growing enterprises across India with registrations, compliance, government schemes, and financial guidance.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button type="button" onClick={handleExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#087F32] hover:bg-[#066829] text-white font-bold text-sm transition-colors shadow-sm cursor-pointer">
                <span>Explore Opportunities</span>
                <ArrowDown size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/*  WHY JOIN US  */}
      <section className="py-14 md:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F65408] mb-2">Why Join Us</p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#101E36]">Grow With Purpose and Practical Impact</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyJoinPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="bg-white rounded-2xl border border-[#E8EDF4] p-6 shadow-xs">
                <div className="w-11 h-11 rounded-xl bg-[#FFF0DC] text-[#F65408] flex items-center justify-center mb-4">
                  <Icon size={21} />
                </div>
                <h3 className="font-display font-bold text-lg text-[#101E36] mb-2">{pillar.title}</h3>
                <p className="text-sm text-[#52647A] leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/*  CURRENT OPENINGS  */}
      <section id="openings" ref={openingsRef} className="py-14 md:py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-b border-[#E8EDF4] scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F65408] mb-2">Open Positions</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#101E36]">Current Openings</h2>
            </div>
            <p className="text-sm text-[#52647A]">
              {careerJobs.length} open {careerJobs.length === 1 ? "role" : "roles"} · Select a position to apply
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {careerJobs.map((job) => (
              <article key={job.id} className="bg-[#F5F3EB] rounded-2xl border border-[#E8EDF4] p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FFF0DC] text-[#F65408] text-xs font-bold">
                      {job.department}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52647A]">
                      <Clock size={13} className="text-[#F65408]" />
                      {job.employmentType}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#101E36] mb-2">{job.title}</h3>

                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#52647A] mb-3">
                    <MapPin size={14} className="text-[#087F32] shrink-0" />
                    <span>{job.location}</span>
                  </div>

                  <p className="text-sm text-[#52647A] leading-relaxed">{job.description}</p>
                </div>

                <div className="pt-4 border-t border-[#E8EDF4] flex items-center justify-between">
                  <button type="button" onClick={() => handleApplyForJob(job.title)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#087F32] hover:bg-[#066829] text-white font-bold text-sm transition-colors cursor-pointer">
                    Apply Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/*  APPLICATION FORM  */}
      <section id="application-form" ref={formSectionRef}
        className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-24">
        <div className="bg-white rounded-2xl border border-[#E8EDF4] p-6 sm:p-10 shadow-xs">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F65408] mb-2">Submit Application</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#101E36]">Apply to Artho Vista</h2>
            <p className="mt-2 text-sm text-[#52647A]">
              Fill out the form below to apply for an open role or submit your profile for upcoming opportunities. Questions? Write to{" "}
              <a href="mailto:hr@arthovista.com" className="font-semibold text-[#F65408] hover:underline">
                hr@arthovista.com
              </a>
            </p>
          </div>

          {submitResult ? (
            <div className="rounded-2xl bg-[#E5F5E5] border border-[#087F32]/25 p-6 sm:p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#087F32] text-white flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="font-display font-bold text-xl text-[#101E36]">Application Received</h3>
              <p className="mt-2 text-sm text-[#52647A] max-w-lg mx-auto">{submitResult.message}</p>
              {!submitResult.resumeStored && (
                <p className="mt-3 text-xs font-medium text-[#101E36] bg-[#FFF0DC] border border-[#FFA126]/40 rounded-lg px-3.5 py-2 inline-block">
                  Note: Your application details were recorded, while Google Drive resume storage is currently{" "}
                  {submitResult.resumeStorageStatus === "disabled" ? "disabled" : "not configured"} on the server. You may also share your PDF resume at{" "}
                  <a href="mailto:hr@arthovista.com" className="font-bold text-[#F65408] underline">hr@arthovista.com</a>
                  .
                </p>
              )}
              <div className="mt-6">
                <button type="button" onClick={() => { setSubmitResult(null); clearEnquirySuccessParam(); }}
                  className="px-5 py-2.5 rounded-xl bg-[#087F32] hover:bg-[#066829] text-white text-sm font-bold transition-colors cursor-pointer">
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="career-full-name" className="block text-xs font-bold text-[#101E36] mb-1.5">
                    Full Name *
                  </label>
                  <input ref={nameInputRef} id="career-full-name" type="text" required value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF4] text-sm text-[#101E36] placeholder:text-slate-400 focus:outline-none focus:border-[#087F32] focus:ring-1 focus:ring-[#087F32]" />
                </div>

                <div> <label htmlFor="career-email" className="block text-xs font-bold text-[#101E36] mb-1.5">
                  Email Address *
                </label>
                  <input id="career-email" type="email" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF4] text-sm text-[#101E36] placeholder:text-slate-400 focus:outline-none focus:border-[#087F32] focus:ring-1 focus:ring-[#087F32]" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="career-phone" className="block text-xs font-bold text-[#101E36] mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <input
                      id="career-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (verifyStatus !== "idle") resetVerification();
                      }}
                      onBlur={() => verifyMobile(form.phone)}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 pr-10 py-3 rounded-xl bg-white border text-sm text-[#101E36] placeholder:text-slate-400 focus:outline-none focus:ring-1 ${
                        verifyStatus === "verified"
                          ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500 bg-emerald-50/30"
                          : verifyStatus === "failed"
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500 bg-red-50/30"
                          : "border-[#E8EDF4] focus:border-[#087F32] focus:ring-[#087F32]"
                      }`}
                    />
                    <MobileVerifyIcon status={verifyStatus} />
                  </div>
                  <MobileVerifyMessage status={verifyStatus} message={verifyMessage} />
                </div>

                <div>
                  <label htmlFor="career-location" className="block text-xs font-bold text-[#101E36] mb-1.5">
                    Current Location *
                  </label>
                  <input id="career-location" type="text" required value={form.currentLocation}
                    onChange={(e) => setForm({ ...form, currentLocation: e.target.value })}
                    placeholder="City, State" className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF4] text-sm text-[#101E36] placeholder:text-slate-400 focus:outline-none focus:border-[#087F32] focus:ring-1 focus:ring-[#087F32]" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="career-position" className="block text-xs font-bold text-[#101E36] mb-1.5">
                    Position Applying For *
                  </label>
                  <select id="career-position" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF4] text-sm text-[#101E36] focus:outline-none focus:border-[#087F32] focus:ring-1 focus:ring-[#087F32] cursor-pointer">
                    {careerJobs.map((job) => (
                      <option key={job.id} value={job.title}>{job.title}</option>
                    ))}
                    <option value="General Application">General Application</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="career-experience" className="block text-xs font-bold text-[#101E36] mb-1.5">
                    Experience Level *
                  </label>
                  <select id="career-experience" required value={form.experienceLevel}
                    onChange={(e) =>
                      setForm({ ...form, experienceLevel: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF4] text-sm text-[#101E36] focus:outline-none focus:border-[#087F32] focus:ring-1 focus:ring-[#087F32] cursor-pointer">
                    {experienceLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="career-resume" className="block text-xs font-bold text-[#101E36] mb-1.5">
                  Resume Upload (PDF preferred) *
                </label>

                <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F5F3EB] p-4">
                  <input ref={fileInputRef} id="career-resume" type="file" accept=".pdf,.doc,.docx,application/pdf" onChange={handleFileChange}
                    className="sr-only"
                  />

                  {resumeFile ? (
                    <div className="flex items-center justify-between gap-3 bg-white border border-[#E8EDF4] rounded-lg px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText size={18} className="text-[#087F32] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#101E36] truncate">{resumeFile.name}</p>
                          <p className="text-xs text-[#52647A]">{(resumeFile.size / 1024).toFixed(0)} KB</p>
                        </div>
                      </div>
                      <button type="button" onClick={clearResumeFile}
                        className="p-1.5 rounded-lg text-[#52647A] hover:text-[#101E36] hover:bg-[#F5F3EB] cursor-pointer"
                        aria-label="Remove selected resume"><X size={16} />
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="career-resume"
                      className="flex flex-col sm:flex-row items-center justify-center gap-2.5 py-3 text-center cursor-pointer">
                      <Upload size={18} className="text-[#F65408] shrink-0" />
                      <span className="text-sm font-semibold text-[#101E36]">Choose your resume file</span>
                      <span className="text-xs text-[#52647A]">
                        (PDF preferred, DOC/DOCX accepted · Max 5 MB)
                      </span>
                    </label>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="career-cover-letter" className="block text-xs font-bold text-[#101E36] mb-1.5">
                  Cover Letter <span className="font-normal text-[#52647A]">(Optional)</span>
                </label>
                <textarea id="career-cover-letter" rows={4} value={form.coverLetter}
                  onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                  placeholder="Share a brief note about your background and interest in this role..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF4] text-sm text-[#101E36] placeholder:text-slate-400 focus:outline-none focus:border-[#087F32] focus:ring-1 focus:ring-[#087F32] resize-y"
                />
              </div>

              {errorMsg && (
                <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="pt-2">
                <button type="submit" disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#087F32] hover:bg-[#066829] disabled:opacity-70 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <span>Submit Application</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
