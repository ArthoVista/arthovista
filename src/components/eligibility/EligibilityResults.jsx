import { useState, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { setEnquirySuccessParam } from "../../utils/enquirySuccessUrl";
import { trackGoogleAdsConversion, ELIGIBILITY_LEAD_CONVERSION_SEND_TO } from "../../utils/analytics";
import {
  CheckCircle2, AlertTriangle, XCircle, HelpCircle, ExternalLink,
  FileText, Download, PhoneCall, Loader2, RotateCcw, Sparkles, ChevronDown,
  CheckCheck, ShieldAlert, Eye, Lock,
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
    icon: CheckCircle2,
  },
  POTENTIALLY_ELIGIBLE: {
    label: "Potentially Eligible",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    icon: AlertTriangle,
  },
  NOT_CURRENTLY_ELIGIBLE: {
    label: "Not Currently Eligible",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    icon: XCircle,
  },
  VERIFICATION_REQUIRED: {
    label: "Verification Required",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300",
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

// ── Blurred placeholder card shown before unlock ──
function PlaceholderCard({ index }) {
  const widths = ["w-48", "w-56", "w-40", "w-52", "w-44", "w-36"];
  return (
    <div className="bg-white rounded-2xl border border-[#E8EDF4] p-6 sm:p-7 select-none">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#F1F5F9]">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded-full bg-slate-200 animate-pulse" />
          <div className="h-5 w-64 rounded-full bg-slate-200 animate-pulse" />
        </div>
        <div className="h-7 w-32 rounded-full bg-slate-200 animate-pulse" />
      </div>
      <div className="mt-4 space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-3 ${widths[(index + i) % widths.length]} rounded-full bg-slate-100 animate-pulse`} />
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-5">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
          <div className="h-3 w-24 rounded-full bg-slate-200 animate-pulse" />
          <div className="h-4 w-32 rounded-full bg-slate-200 animate-pulse" />
          <div className="h-3 w-full rounded-full bg-slate-100 animate-pulse" />
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
          <div className="h-3 w-28 rounded-full bg-slate-200 animate-pulse" />
          {[0, 1].map((i) => (
            <div key={i} className="h-3 w-full rounded-full bg-slate-100 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EligibilityResults({ assessmentData, onStartOver }) {
  const { assessmentId, summaryCounts = {}, results = [] } = assessmentData || {};

  // ── Gate state ──
  // Phase: 'locked' → 'unlocked'
  const [phase, setPhase] = useState("locked");

  // Lead form
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [gateError, setGateError] = useState("");
  const [submittingLead, setSubmittingLead] = useState(false);

  // Mobile verification
  const [mobileVerifyStatus, setMobileVerifyStatus] = useState("idle"); // idle | checking | verified | failed
  const [mobileVerifyMsg, setMobileVerifyMsg] = useState("");
  const lastCheckedRef = useRef("");

  // Unlocked state
  const [unlockedReport, setUnlockedReport] = useState(null);
  const [consultationMsg, setConsultationMsg] = useState("");
  const [requestingConsult, setRequestingConsult] = useState(false);

  // Results display
  const [activeTab, setActiveTab] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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

  // ── Mobile verification on blur ──
  const handleMobileBlur = async () => {
    const raw = mobileNumber.trim();
    if (!raw || !isValidIndianMobile(raw)) {
      if (mobileVerifyStatus !== "idle") {
        setMobileVerifyStatus("idle");
        setMobileVerifyMsg("");
      }
      return;
    }
    if (raw === lastCheckedRef.current && mobileVerifyStatus !== "idle") return;
    lastCheckedRef.current = raw;
    setMobileVerifyStatus("checking");
    setMobileVerifyMsg("");

    try {
      const res = await fetch("/api/eligibility/verify-mobile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobileNumber: raw }),
      });
      const data = await res.json();
      if (data.success && data.reachable !== false) {
        setMobileVerifyStatus("verified");
        setMobileVerifyMsg("Number verified — reachable");
      } else {
        setMobileVerifyStatus("failed");
        setMobileVerifyMsg(data.message || "This number is not reachable. Please use an active Indian mobile number.");
      }
    } catch {
      // Degrade gracefully on network error
      setMobileVerifyStatus("verified");
      setMobileVerifyMsg("Verification unavailable — number accepted.");
    }
  };

  // ── Lead submit → unlock results ──
  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setGateError("");

    if (!fullName.trim() || fullName.trim().length < 2) {
      setGateError("Please enter your full name.");
      return;
    }
    if (!isValidIndianMobile(mobileNumber)) {
      setGateError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (mobileVerifyStatus === "checking") {
      setGateError("Please wait while we verify your mobile number.");
      return;
    }
    if (mobileVerifyStatus === "failed") {
      setGateError(mobileVerifyMsg || "Your mobile number could not be verified. Please use a reachable number.");
      return;
    }
    if (!consentGiven) {
      setGateError("Please accept the consent checkbox to proceed.");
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
          email: "",
          consentGiven: true,
        }),
      });
      const rawText = await res.text();
      let data = null;
      try { data = rawText ? JSON.parse(rawText) : null; } catch { data = null; }

      if (!res.ok || !data?.success) {
        if (res.status >= 502 && res.status <= 504) {
          throw new Error("API server is not reachable. Please ensure the backend is running.");
        }
        throw new Error(data?.message || `Submission failed (HTTP ${res.status}).`);
      }
      setUnlockedReport(data);
      setPhase("unlocked");
      setEnquirySuccessParam();
      // Google Ads conversion: eligibility-checker lead confirmed saved.
      trackGoogleAdsConversion({ sendTo: ELIGIBILITY_LEAD_CONVERSION_SEND_TO });
    } catch (err) {
      setGateError(err.message || "Unable to submit details. Please try again.");
    } finally {
      setSubmittingLead(false);
    }
  };

  const handleConsultationRequest = async () => {
    setRequestingConsult(true);
    try {
      const res = await fetch("/api/eligibility/consultation-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assessmentId }),
      });
      const data = await res.json();
      if (data.success) {
        setEnquirySuccessParam();
      }
      setConsultationMsg(data.success ? data.message : "Consultation request noted. You can also call +91 93190 13789.");
    } catch {
      setConsultationMsg("Consultation request noted. You can also call +91 93190 13789.");
    } finally {
      setRequestingConsult(false);
    }
  };

  // ── Summary strip (always visible) ──
  const SummaryStrip = () => (
    <div className="bg-white rounded-3xl border border-[#E8EDF4] shadow-card-3d p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles size={13} />
            Assessment Complete · {assessmentId}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#091E42]">
            Your Funding Eligibility Results Are Ready
          </h2>
          <p className="text-sm text-[#52647A] mt-2 max-w-2xl">
            {phase === "locked"
              ? "Enter your name and mobile number below to view your personalized scheme matches."
              : "These are your preliminary scheme matches based on the business information you provided."}
          </p>
        </div>
        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-[#52647A] hover:text-[#091E42] text-xs font-bold transition-colors cursor-pointer"
        >
          <RotateCcw size={14} />
          New Assessment
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-7">
        <div className="p-4 rounded-2xl bg-[#F5F3EB] border border-[#E2E8F0]">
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
          <div className="text-xs font-semibold text-slate-700 mt-0.5">Needs Verification</div>
        </div>
      </div>
    </div>
  );

  // ── LOCKED phase: blurred preview + gate form ──
  if (phase === "locked") {
    return (
      <div className="space-y-6">
        <SummaryStrip />

        {/* Blurred preview + overlay gate */}
        <div className="relative">
          {/* Blurred placeholder cards */}
          <div className="space-y-5 pointer-events-none select-none" aria-hidden="true">
            {Array.from({ length: Math.min(eligibleResults.length || 3, 3) }).map((_, i) => (
              <PlaceholderCard key={i} index={i} />
            ))}
          </div>

          {/* Blur overlay */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", background: "rgba(245,243,235,0.55)" }}
          />

          {/* Gate card — centred over blur */}
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl border border-[#E8EDF4] w-full max-w-md p-6 sm:p-8">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#091E42] to-[#0E2D63] flex items-center justify-center mx-auto mb-3">
                  <Lock size={22} className="text-teal-300" />
                </div>
                <h3 className="font-display text-xl font-black text-[#091E42]">
                  View Your Results
                </h3>
                <p className="text-xs text-[#52647A] mt-1.5">
                  Enter your details to unlock{" "}
                  <strong className="text-[#091E42]">{eligibleResults.length} scheme matches</strong>{" "}
                  and download your free PDF report.
                </p>
              </div>

              <form onSubmit={handleLeadSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ravi Kumar"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:border-[#0D9488] focus:ring-2 focus:ring-teal-500/20 outline-none"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#52647A] select-none pointer-events-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => {
                        setMobileNumber(e.target.value);
                        if (mobileVerifyStatus !== "idle") {
                          setMobileVerifyStatus("idle");
                          setMobileVerifyMsg("");
                          lastCheckedRef.current = "";
                        }
                      }}
                      onBlur={handleMobileBlur}
                      placeholder="98XXXXXXXX"
                      maxLength={13}
                      className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                        mobileVerifyStatus === "verified"
                          ? "border-emerald-400 focus:border-emerald-500 bg-emerald-50/40"
                          : mobileVerifyStatus === "failed"
                          ? "border-red-400 focus:border-red-500 bg-red-50/30"
                          : "border-[#CBD5E1] focus:border-[#0D9488] focus:ring-2 focus:ring-teal-500/20"
                      }`}
                    />
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                      {mobileVerifyStatus === "checking" && (
                        <Loader2 size={15} className="animate-spin text-slate-400" />
                      )}
                      {mobileVerifyStatus === "verified" && (
                        <CheckCheck size={16} className="text-emerald-600" />
                      )}
                      {mobileVerifyStatus === "failed" && (
                        <ShieldAlert size={16} className="text-red-600" />
                      )}
                    </div>
                  </div>
                  {mobileVerifyMsg && (
                    <p className={`text-xs font-medium mt-1 ${mobileVerifyStatus === "verified" ? "text-emerald-700" : "text-red-600"}`}>
                      {mobileVerifyMsg}
                    </p>
                  )}
                </div>

                {/* Consent */}
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#0D9488] shrink-0"
                  />
                  <span className="text-[11px] text-[#52647A] leading-relaxed">
                    I agree to be contacted by Artho Vista regarding my eligibility and consultancy services. I have read the{" "}
                    <Link to="/privacy-policy" className="text-[#0D9488] font-bold underline">Privacy Policy</Link>.
                  </span>
                </label>

                {gateError && (
                  <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    {gateError}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submittingLead || mobileVerifyStatus === "checking"}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#091E42] to-[#0E2D63] text-white font-bold text-sm shadow-sm hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {submittingLead ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Unlocking Results...
                    </>
                  ) : (
                    <>
                      <Eye size={16} />
                      View My Results
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── UNLOCKED phase: full results ──
  return (
    <div className="space-y-8">
      <SummaryStrip />

      {/* Success banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-emerald-50 border border-emerald-200">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-800">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          Results unlocked for <strong>{fullName}</strong>
        </div>
        <div className="flex flex-wrap gap-2">
          {unlockedReport?.downloadUrl && (
            <a
              href={unlockedReport.downloadUrl}
              download={unlockedReport.filename}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors"
            >
              <Download size={14} />
              Download PDF Report
            </a>
          )}
          <button
            type="button"
            onClick={handleConsultationRequest}
            disabled={requestingConsult}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#091E42] text-[#091E42] hover:bg-[#F8FAFC] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
          >
            <PhoneCall size={14} />
            Request Expert Consultation
          </button>
        </div>
      </div>

      {consultationMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
          {consultationMsg}
        </div>
      )}

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const count = tab.id === "all"
            ? eligibleResults.length
            : eligibleResults.filter((r) => r.category === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => { setActiveTab(tab.id); setVisibleCount(PAGE_SIZE); }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                activeTab === tab.id
                  ? "bg-[#091E42] text-white border-[#091E42] shadow-sm"
                  : "bg-white text-[#52647A] border-[#E2E8F0] hover:border-[#091E42]/40"
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Scheme result cards */}
      <div className="space-y-5">
        {filteredResults.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8EDF4] p-8 text-center text-sm text-[#52647A]">
            No matching schemes in this category. Try &quot;All Results&quot; or start a new assessment.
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

                <p className="text-sm text-[#475569] mt-4 leading-relaxed">{item.shortDescription}</p>

                {item.isIndirectFundOfFunds && item.fundOfFundsNote && (
                  <div className="mt-3 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 font-medium">
                    {item.fundOfFundsNote}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4 mt-5">
                  <div className="p-4 rounded-xl bg-[#F5F3EB] border border-[#E2E8F0]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">Published Benefit (Indicative)</div>
                    <div className="text-sm font-bold text-[#091E42]">{item.maxBenefitDisplay}</div>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{item.benefitDescription}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F5F3EB] border border-[#E2E8F0]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">Why It Matches Your Profile</div>
                    <ul className="space-y-1 text-xs text-[#334155]">
                      {(item.reasonsForMatching || []).map((r, idx) => <li key={idx}>• {r}</li>)}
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
                        {item.failureReasons?.length > 0 ? "Unmet Requirements" : "Verification Needed"}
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
                      {item.lastVerifiedAt
                        ? new Date(item.lastVerifiedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                        : "N/A"}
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

      {/* Bottom PDF CTA */}
      {unlockedReport?.downloadUrl && (
        <div className="rounded-3xl bg-gradient-to-br from-[#091E42] via-[#0E2D63] to-[#071733] text-white p-7 sm:p-10">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3">
              <FileText size={13} />
              Personalized A4 PDF Report
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
              Download Your Full Eligibility Report
            </h3>
            <p className="text-slate-200 text-sm mt-2 leading-relaxed">
              Scheme-by-scheme breakdown, document checklist, and next-step roadmap — all in one PDF.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <a
                href={unlockedReport.downloadUrl}
                download={unlockedReport.filename}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm shadow-sm transition-all"
              >
                <Download size={17} />
                Download PDF Report
              </a>
              <button
                type="button"
                onClick={handleConsultationRequest}
                disabled={requestingConsult}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#091E42] hover:bg-slate-100 font-bold text-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <PhoneCall size={17} />
                Request Expert Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
