import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2, AlertTriangle, XCircle, HelpCircle, ExternalLink,
  FileText, Download, PhoneCall, Lock, Loader2, RotateCcw, Sparkles, X, ChevronDown
} from "lucide-react";

const PAGE_SIZE = 4;

const TABS = [
  { id: "all", label: "All Results" },
  { id: "business_loans", label: "Loans" },
  { id: "government_grants", label: "Grants" },
  { id: "equity_funding", label: "Equity" },
  { id: "subsidies_tax", label: "Subsidies & Tax Benefits" },
  { id: "other_support", label: "Other Support" },
];

const CATEGORY_NAMES = {
  business_loans: "Business Loans",
  government_grants: "Government Grants",
  equity_funding: "Equity Funding",
  subsidies_tax: "Subsidies & Tax Benefits",
  other_support: "Other Government Support",
};

const STATUS_META = {
  LIKELY_ELIGIBLE: {
    label: "Likely Eligible",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotClass: "bg-emerald-500",
    icon: CheckCircle2,
  },
  POTENTIALLY_ELIGIBLE: {
    label: "Potentially Eligible",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
    icon: AlertTriangle,
  },
  NOT_CURRENTLY_ELIGIBLE: {
    label: "Not Currently Eligible",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    dotClass: "bg-red-500",
    icon: XCircle,
  },
  VERIFICATION_REQUIRED: {
    label: "Verification Required",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300",
    dotClass: "bg-slate-500",
    icon: HelpCircle,
  },
};

function isValidIndianMobile(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith("91")) return /^[6-9]\d{9}$/.test(digits.slice(2));
  if (digits.length === 11 && digits.startsWith("0")) return /^[6-9]\d{9}$/.test(digits.slice(1));
  return false;
}

export default function EligibilityResults({ assessmentData, onStartOver }) {
  const { assessmentId, summaryCounts = {}, results = [] } = assessmentData || {};
  const [activeTab, setActiveTab] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [gateOpen, setGateOpen] = useState(false);

  // Lead Gate State
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [consentGiven, setConsentGiven] = useState(false); // Never preselected
  const [gateError, setGateError] = useState("");
  const [submittingLead, setSubmittingLead] = useState(false);

  // Unlocked report state (only populated after valid server response)
  const [unlockedReport, setUnlockedReport] = useState(null);
  const [consultationMsg, setConsultationMsg] = useState("");
  const [requestingConsult, setRequestingConsult] = useState(false);

  // Exclude NOT_CURRENTLY_ELIGIBLE schemes from displayed results
  const eligibleResults = useMemo(
    () => results.filter((r) => r.status !== "NOT_CURRENTLY_ELIGIBLE"),
    [results]
  );

  const filteredResults = useMemo(() => {
    if (activeTab === "all") return eligibleResults;
    return eligibleResults.filter((r) => r.category === activeTab);
  }, [eligibleResults, activeTab]);

  const visibleResults = useMemo(
    () => filteredResults.slice(0, visibleCount),
    [filteredResults, visibleCount]
  );

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setGateError("");

    if (!fullName.trim() || fullName.trim().length < 2) {
      setGateError("Please enter your full name.");
      return;
    }
    if (!isValidIndianMobile(mobileNumber)) {
      setGateError("Please enter a valid 10-digit Indian mobile number (with or without +91).");
      return;
    }
    if (email.trim() && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())) {
      setGateError("Please enter a valid email address.");
      return;
    }
    if (!consentGiven) {
      setGateError("Please check the consent box to proceed with downloading your report.");
      return;
    }

    setSubmittingLead(true);
    try {
      const res = await fetch("/api/eligibility/lead-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assessmentId,
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          consentGiven: true,
        }),
      });
      const rawText = await res.text();
      let data = null;
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch {
        data = null;
      }
      if (!res.ok || !data?.success) {
        if (res.status >= 502 && res.status <= 504) {
          throw new Error("Backend API server is not reachable. Please ensure the API server is running.");
        }
        throw new Error(data?.message || `Failed to unlock report (HTTP ${res.status}).`);
      }
      setUnlockedReport(data);
    } catch (err) {
      setGateError(err.message || "Unable to submit details. Please try again.");
    } finally {
      setSubmittingLead(false);
    }
  };

  const handleConsultationRequest = async () => {
    if (!unlockedReport) {
      setGateOpen(true);
      return;
    }
    setRequestingConsult(true);
    try {
      const res = await fetch("/api/eligibility/consultation-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assessmentId }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setConsultationMsg(data.message);
      }
    } catch {
      setConsultationMsg("Consultation request noted. You can also call +91 98999 02568.");
    } finally {
      setRequestingConsult(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Results Header & Summary */}
      <div className="bg-white rounded-3xl border border-[#E8EDF4] shadow-card-3d p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles size={13} />
              Assessment Complete · {assessmentId}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#091E42]">
              Your Business Funding Eligibility Report Is Ready
            </h2>
            <p className="text-sm text-[#52647A] mt-2 max-w-2xl">
              These results are preliminary matches based on the business information you provided. Each scheme is evaluated independently against verified eligibility rules.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {!unlockedReport ? (
              <button
                type="button"
                onClick={() => setGateOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white text-sm font-bold shadow-orange-glow hover:opacity-95 transition-all cursor-pointer"
              >
                <Lock size={15} />
                Download PDF Report
              </button>
            ) : (
              <a
                href={unlockedReport.downloadUrl}
                download={unlockedReport.filename}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-bold shadow-teal-glow transition-all"
              >
                <Download size={16} />
                Download PDF Report
              </a>
            )}
            <button
              type="button"
              onClick={handleConsultationRequest}
              disabled={requestingConsult}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#091E42] text-[#091E42] hover:bg-[#F8FAFC] text-sm font-bold transition-colors cursor-pointer"
            >
              <PhoneCall size={15} />
              Request Expert Consultation
            </button>
            <button
              type="button"
              onClick={onStartOver}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#E2E8F0] text-[#52647A] hover:text-[#091E42] text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              New Assessment
            </button>
          </div>
        </div>

        {consultationMsg && (
          <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            {consultationMsg}
          </div>
        )}

        {/* Summary Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-7">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-2xl font-display font-black text-[#091E42]">{summaryCounts.totalEvaluated || 0}</div>
            <div className="text-xs font-semibold text-[#52647A] mt-0.5">Schemes Evaluated</div>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <div className="text-2xl font-display font-black text-emerald-700">{summaryCounts.likelyEligible || 0}</div>
            <div className="text-xs font-semibold text-emerald-800 mt-0.5">Likely Eligible</div>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
            <div className="text-2xl font-display font-black text-amber-700">{summaryCounts.potentiallyEligible || 0}</div>
            <div className="text-xs font-semibold text-amber-800 mt-0.5">Potentially Eligible</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-100 border border-slate-300">
            <div className="text-2xl font-display font-black text-slate-700">{summaryCounts.verificationRequired || 0}</div>
            <div className="text-xs font-semibold text-slate-700 mt-0.5">Verification Required</div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const count = tab.id === "all"
            ? eligibleResults.length
            : eligibleResults.filter((r) => r.category === tab.id).length;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                active
                  ? "bg-[#091E42] text-white border-[#091E42] shadow-sm"
                  : "bg-white text-[#52647A] border-[#E2E8F0] hover:border-[#091E42]/40"
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Scheme Result Cards */}
      <div className="space-y-5">
        {filteredResults.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8EDF4] p-8 text-center text-sm text-[#52647A]">
            No matching schemes found in this category for your selected profile. Try selecting &quot;All Results&quot; or &quot;New Assessment&quot;.
          </div>
        ) : (
          visibleResults.map((item) => {
            const meta = STATUS_META[item.status] || STATUS_META.VERIFICATION_REQUIRED;
            const StatusIcon = meta.icon;
            return (
              <article
                key={item.schemeCode}
                className="bg-white rounded-2xl border border-[#E8EDF4] shadow-xs hover:shadow-md transition-shadow p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#F1F5F9]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                        {CATEGORY_NAMES[item.category] || item.category}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-medium text-[#64748B]">{item.department}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#091E42]">
                      {item.schemeName}
                    </h3>
                  </div>

                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${meta.badgeClass}`}>
                    <StatusIcon size={14} />
                    {meta.label}
                  </span>
                </div>

                <p className="text-sm text-[#475569] mt-4 leading-relaxed">
                  {item.shortDescription}
                </p>

                {item.isIndirectFundOfFunds && item.fundOfFundsNote && (
                  <div className="mt-3 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 font-medium">
                    {item.fundOfFundsNote}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4 mt-5">
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                      Published Benefit (Indicative)
                    </div>
                    <div className="text-sm font-bold text-[#091E42]">{item.maxBenefitDisplay}</div>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{item.benefitDescription}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                      Why It Matches Your Profile
                    </div>
                    <ul className="space-y-1 text-xs text-[#334155]">
                      {(item.reasonsForMatching || []).map((r, idx) => (
                        <li key={idx}>• {r}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mt-4 text-xs">
                  {item.criteriaSatisfied?.length > 0 && (
                    <div>
                      <div className="font-bold text-emerald-700 mb-1.5">Criteria Satisfied</div>
                      <ul className="space-y-1 text-[#475569]">
                        {item.criteriaSatisfied.map((c, i) => <li key={i}>✓ {c}</li>)}
                      </ul>
                    </div>
                  )}

                  {(item.failureReasons?.length > 0 || item.missingRequirements?.length > 0 || item.criteriaNeedingVerification?.length > 0) && (
                    <div>
                      <div className="font-bold text-amber-700 mb-1.5">
                        {item.failureReasons?.length > 0 ? "Unmet / Missing Requirements" : "Verification Needed"}
                      </div>
                      <ul className="space-y-1 text-[#475569]">
                        {(item.failureReasons || []).map((f, i) => <li key={`f-${i}`} className="text-red-700">✕ {f}</li>)}
                        {(item.missingRequirements || []).map((m, i) => <li key={`m-${i}`}>• Missing: {m}</li>)}
                        {(item.criteriaNeedingVerification || []).map((v, i) => <li key={`v-${i}`}>• {v}</li>)}
                      </ul>
                    </div>
                  )}

                  {item.requiredDocuments?.length > 0 && (
                    <div>
                      <div className="font-bold text-[#091E42] mb-1.5">Required Documents</div>
                      <ul className="space-y-1 text-[#475569]">
                        {item.requiredDocuments.map((d, i) => <li key={i}>• {d}</li>)}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
                  <div>
                    Last verified:{" "}
                    <strong className="text-[#334155]">
                      {item.lastVerifiedAt ? new Date(item.lastVerifiedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A"}
                    </strong>
                  </div>
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#0D9488] hover:underline"
                    >
                      Official Scheme Portal <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </article>
            );
          })
        )}

        {visibleCount < filteredResults.length && (
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#CBD5E1] bg-white hover:border-[#091E42] text-[#091E42] font-bold text-sm shadow-xs transition-all cursor-pointer"
            >
              Show More Schemes ({filteredResults.length - visibleCount} remaining)
              <ChevronDown size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Inline Lead Capture & PDF Download Gate Section */}
      <div className="rounded-3xl bg-gradient-to-br from-[#091E42] via-[#0E2D63] to-[#071733] text-white p-7 sm:p-10 shadow-navy-glow">
        {!unlockedReport ? (
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3">
                <FileText size={13} />
                Personalized A4 PDF Report
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                Download Your Personalized Eligibility Report
              </h3>
              <p className="text-slate-200 text-sm sm:text-base mt-2.5 leading-relaxed">
                Enter your details to receive your report and connect with an Artho Vista funding consultant.
              </p>
              <ul className="mt-5 space-y-2 text-xs sm:text-sm text-slate-200">
                <li>✓ Complete scheme-by-scheme eligibility breakdown & benefit summary</li>
                <li>✓ Document readiness checklist & next-step roadmap</li>
                <li>✓ Optional 1-on-1 review with an empanelled Artho Vista advisor</li>
              </ul>
            </div>

            <form onSubmit={handleLeadSubmit} className="bg-white text-[#101E36] rounded-2xl p-6 shadow-xl space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:border-[#0D9488] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:border-[#0D9488] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:border-[#0D9488] outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#0D9488] shrink-0"
                />
                <span>
                  I agree to be contacted by Artho Vista regarding my eligibility assessment and related consultancy services. I have read the{" "}
                  <Link to="/privacy-policy" className="text-[#0D9488] font-bold underline">
                    Privacy Policy
                  </Link>.
                </span>
              </label>

              {gateError && <p className="text-xs font-semibold text-red-600">{gateError}</p>}

              <button
                type="submit"
                disabled={submittingLead}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white font-bold text-sm shadow-orange-glow hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {submittingLead ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Generating Report...
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    Unlock & Download PDF Report
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center max-w-2xl mx-auto py-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={28} className="text-emerald-300" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
              Your Eligibility Report Is Ready!
            </h3>
            <p className="text-slate-200 text-sm mt-2">
              Report ID: <strong className="text-white">{unlockedReport.reportId}</strong> · Saved securely for your assessment.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <a
                href={unlockedReport.downloadUrl}
                download={unlockedReport.filename}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm shadow-teal-glow transition-all"
              >
                <Download size={17} />
                Download PDF Report
              </a>
              <button
                type="button"
                onClick={handleConsultationRequest}
                disabled={requestingConsult}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#091E42] hover:bg-slate-100 font-bold text-sm transition-all cursor-pointer"
              >
                <PhoneCall size={17} />
                Request Expert Consultation
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal Gate if user clicked top Download button */}
      {gateOpen && !unlockedReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setGateOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
            >
              <X size={18} />
            </button>
            <h3 className="font-display text-xl font-bold text-[#091E42]">
              Download Your Personalized Eligibility Report
            </h3>
            <p className="text-xs text-[#52647A] mt-1 mb-5">
              Enter your details to receive your report and connect with an Artho Vista funding consultant.
            </p>
            <form onSubmit={handleLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-[#101E36]">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-[#101E36]">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-[#101E36]">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                />
              </div>
              <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#0D9488] shrink-0"
                />
                <span>
                  I agree to be contacted by Artho Vista regarding my eligibility assessment and related consultancy services. I have read the{" "}
                  <Link to="/privacy-policy" className="text-[#0D9488] font-bold underline">
                    Privacy Policy
                  </Link>.
                </span>
              </label>
              {gateError && <p className="text-xs font-semibold text-red-600">{gateError}</p>}
              <button
                type="submit"
                disabled={submittingLead}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white font-bold text-sm cursor-pointer disabled:opacity-60"
              >
                {submittingLead ? "Generating Report..." : "Unlock & Download PDF Report"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
