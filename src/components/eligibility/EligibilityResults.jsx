import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { setEnquirySuccessParam } from "../../utils/enquirySuccessUrl";
import { trackGoogleAdsConversion, ELIGIBILITY_LEAD_CONVERSION_SEND_TO } from "../../utils/analytics";
import {
  CheckCircle2, AlertTriangle, XCircle, HelpCircle, ExternalLink,
  FileText, Download, PhoneCall, Loader2, RotateCcw, Sparkles, ChevronDown,
  CheckCheck, ShieldAlert, Eye, Lock,
} from "lucide-react";
import "./eligibility.css";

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

const STATUS_ACCENT = {
  LIKELY_ELIGIBLE: "bg-emerald-500",
  POTENTIALLY_ELIGIBLE: "bg-amber-500",
  NOT_CURRENTLY_ELIGIBLE: "bg-red-500",
  VERIFICATION_REQUIRED: "bg-slate-400",
};

const CONFETTI_COLORS = ["#087F32", "#64B021", "#FFA126", "#EA580C", "#083F9B"];

// Counts up from 0 to the value once it appears.
function CountUp({ value }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return undefined;
    }
    let frame;
    let start;
    const step = (time) => {
      start ??= time;
      const progress = Math.min((time - start) / 900, 1);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return shown;
}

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
          <div className="h-3 w-28 rounded-full bg-slate-200" />
          <div className="h-5 w-64 rounded-full bg-slate-200" />
        </div>
        <div className="h-7 w-32 rounded-full bg-slate-200" />
      </div>
      <div className="mt-4 space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-3 ${widths[(index + i) % widths.length]} rounded-full bg-slate-100`} />
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-5">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
          <div className="h-3 w-24 rounded-full bg-slate-200" />
          <div className="h-4 w-32 rounded-full bg-slate-200" />
          <div className="h-3 w-full rounded-full bg-slate-100" />
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
          <div className="h-3 w-28 rounded-full bg-slate-200" />
          {[0, 1].map((i) => (
            <div key={i} className="h-3 w-full rounded-full bg-slate-100" />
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
  const [consultFailed, setConsultFailed] = useState(false);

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
          throw new Error("Our service is temporarily unavailable. Please try again in a few minutes.");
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
    setConsultationMsg("");
    try {
      const res = await fetch("/api/eligibility/consultation-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assessmentId }),
      });
      const data = await res.json();
      const ok = res.ok && Boolean(data?.success);
      if (ok) {
        setEnquirySuccessParam();
      }
      setConsultFailed(!ok);
      setConsultationMsg(ok ? data.message || "Request received. Our team will contact you." : "We couldn't send your request. Please try again or call +91 93190 13789.");
    } catch {
      setConsultFailed(true);
      setConsultationMsg("We couldn't send your request. Please try again or call +91 93190 13789.");
    } finally {
      setRequestingConsult(false);
    }
  };

  // ── Summary strip (always visible) ──
  const renderSummaryStrip = () => (
    <div className="bg-white rounded-3xl border border-[#E2DCCB] shadow-[0_18px_40px_rgba(16,30,54,0.08)] p-4 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F5E5] border border-[#C3E5C3] text-[#087F32] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles size={13} />
            Assessment Complete · {assessmentId}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#101E36] tracking-tight">
            Your Funding Eligibility Results Are Ready
          </h2>
          <p className="text-sm text-[#52647A] mt-2 max-w-2xl leading-relaxed">
            {phase === "locked"
              ? "Enter your name and mobile number below to view your personalized scheme matches."
              : "These are your preliminary scheme matches based on the business information you provided."}
          </p>
        </div>
        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D8E0EB] bg-[#FAFBFD] hover:bg-white hover:border-[#101E36]/35 text-[#334155] hover:text-[#101E36] text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101E36] cursor-pointer"
        >
          <RotateCcw size={14} />
          New Assessment
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mt-5 sm:mt-7">
        <div style={{ animationDelay: "0ms" }} className="el-rise p-3 sm:p-4 rounded-2xl bg-[#F5F3EB] border border-[#E2DCCB]">
          <div className="text-2xl sm:text-3xl font-display font-black text-[#101E36] tabular-nums"><CountUp value={summaryCounts.totalEvaluated || 0} /></div>
          <div className="text-xs font-semibold text-[#52647A] mt-1">Schemes Evaluated</div>
        </div>
        <div style={{ animationDelay: "90ms" }} className="el-rise p-3 sm:p-4 rounded-2xl bg-[#E5F5E5]/70 border border-[#C3E5C3]">
          <div className="text-2xl sm:text-3xl font-display font-black text-[#087F32] tabular-nums"><CountUp value={summaryCounts.likelyEligible || 0} /></div>
          <div className="text-xs font-semibold text-[#087F32] mt-1">Likely Eligible</div>
        </div>
        <div style={{ animationDelay: "180ms" }} className="el-rise p-3 sm:p-4 rounded-2xl bg-[#FFF0DC]/80 border border-[#F5CBA0]">
          <div className="text-2xl sm:text-3xl font-display font-black text-[#C94B13] tabular-nums"><CountUp value={summaryCounts.potentiallyEligible || 0} /></div>
          <div className="text-xs font-semibold text-[#C94B13] mt-1">Potentially Eligible</div>
        </div>
        <div style={{ animationDelay: "270ms" }} className="el-rise p-3 sm:p-4 rounded-2xl bg-slate-100 border border-slate-200">
          <div className="text-2xl sm:text-3xl font-display font-black text-slate-700 tabular-nums"><CountUp value={summaryCounts.verificationRequired || 0} /></div>
          <div className="text-xs font-semibold text-slate-700 mt-1">Needs Verification</div>
        </div>
      </div>

      {/* Match mix: share of each status at a glance */}
      <div className="el-grow flex h-2.5 mt-4 rounded-full overflow-hidden bg-slate-100" aria-hidden="true">
        <span className="bg-[#087F32]" style={{ flexGrow: summaryCounts.likelyEligible || 0 }} />
        <span className="bg-[#FFA126]" style={{ flexGrow: summaryCounts.potentiallyEligible || 0 }} />
        <span className="bg-slate-400" style={{ flexGrow: summaryCounts.verificationRequired || 0 }} />
      </div>
    </div>
  );

  // ── LOCKED phase: blurred preview + gate form ──
  if (phase === "locked") {
    return (
      <div className="space-y-6">
        {renderSummaryStrip()}

        {/* Blurred preview + overlay gate */}
        <div key="gate" className="relative min-h-[540px] sm:min-h-[520px] rounded-3xl overflow-hidden border border-[#E2DCCB] bg-[#F5F3EB]">
          {/* Blurred placeholder cards */}
          <div className="absolute inset-0 space-y-5 pointer-events-none select-none p-3 sm:p-5 overflow-hidden" aria-hidden="true">
            {Array.from({ length: Math.min(eligibleResults.length || 3, 3) }).map((_, i) => (
              <PlaceholderCard key={i} index={i} />
            ))}
          </div>

          {/* Blur overlay */}
          <div
            className="absolute inset-0"
            style={{ backdropFilter: "blur(7px)", WebkitBackdropFilter: "blur(7px)", background: "rgba(245,243,235,0.62)" }}
          />

          {/* Gate card — centred over blur without clipping on short result lists */}
          <div className="relative z-10 flex items-center justify-center min-h-[540px] sm:min-h-[520px] p-3 sm:p-8">
            <div className="el-rise bg-white rounded-3xl shadow-[0_24px_54px_rgba(16,30,54,0.16)] border border-[#E2DCCB] w-full max-w-md p-5 sm:p-8">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#101E36] flex items-center justify-center mx-auto mb-3.5 shadow-sm el-wiggle">
                  <Lock size={21} className="text-[#FFA126]" />
                </div>
                <h3 className="font-display text-xl font-black text-[#101E36] tracking-tight">
                  View Your Results
                </h3>
                <p className="text-xs sm:text-sm text-[#52647A] mt-1.5 leading-relaxed">
                  Enter your details to unlock{" "}
                  <strong className="text-[#101E36]">{eligibleResults.length} scheme matches</strong>{" "}
                  and download your free PDF report.
                </p>
              </div>

              <form onSubmit={handleLeadSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="elig-gate-name" className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="elig-gate-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ravi Kumar"
                    className="w-full px-3.5 py-3 rounded-xl border border-[#D8E0EB] bg-[#FAFBFD] focus:bg-white text-base sm:text-sm text-[#101E36] focus:border-[#087F32] focus:ring-4 focus:ring-[#087F32]/10 outline-none transition-all"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="elig-gate-mobile" className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#52647A] select-none pointer-events-none">
                      +91
                    </span>
                    <input
                      id="elig-gate-mobile"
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
                      className={`w-full pl-11 pr-10 py-3 rounded-xl border text-base sm:text-sm text-[#101E36] outline-none transition-all ${mobileVerifyStatus === "verified"
                          ? "border-emerald-500 focus:border-emerald-600 bg-emerald-50/40 focus:ring-4 focus:ring-emerald-500/10"
                          : mobileVerifyStatus === "failed"
                            ? "border-red-400 focus:border-red-500 bg-red-50/30 focus:ring-4 focus:ring-red-500/10"
                            : "border-[#D8E0EB] bg-[#FAFBFD] focus:bg-white focus:border-[#087F32] focus:ring-4 focus:ring-[#087F32]/10"
                        }`}
                    />
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                      {mobileVerifyStatus === "checking" && (
                        <Loader2 size={15} className="animate-spin text-slate-400" />
                      )}
                      {mobileVerifyStatus === "verified" && (
                        <CheckCheck size={16} className="el-pop text-[#087F32]" />
                      )}
                      {mobileVerifyStatus === "failed" && (
                        <ShieldAlert size={16} className="text-red-600" />
                      )}
                    </div>
                  </div>
                  {/* Reserved line, so the consent box does not jump when the message appears */}
                  <div className="min-h-[22px]">
                    {mobileVerifyMsg && (
                      <p className={`text-xs font-medium mt-1.5 ${mobileVerifyStatus === "verified" ? "text-[#087F32]" : "text-red-600"}`}>
                        {mobileVerifyMsg}
                      </p>
                    )}
                  </div>
                </div>

                {/* Consent */}
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#087F32] shrink-0"
                  />
                  <span className="text-[11px] text-[#52647A] leading-relaxed">
                    I agree to be contacted by Artho Vista regarding my eligibility and consultancy services. I have read the{" "}
                    <Link to="/privacy-policy" className="text-[#083F9B] font-bold underline">Privacy Policy</Link>.
                  </span>
                </label>

                {gateError && (
                  <p role="alert" className="el-shake text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    {gateError}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submittingLead || mobileVerifyStatus === "checking"}
                  className="el-shine w-full py-3.5 active:scale-[0.98] touch-manipulation rounded-xl bg-[#087F32] hover:bg-[#066929] text-white font-display font-bold text-sm shadow-[0_8px_20px_rgba(8,127,50,0.22)] transition-all flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F32] cursor-pointer disabled:opacity-60"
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
    <div className="space-y-5 sm:space-y-8">
      {renderSummaryStrip()}

      {/* Success banner */}
      <div key="banner" className="el-rise relative overflow-hidden flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-4 rounded-2xl bg-[#E5F5E5] border border-[#C3E5C3]">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="el-confetti"
            style={{
              "--x": `${Math.cos((i / 24) * 2 * Math.PI) * (90 + (i % 3) * 45)}px`,
              "--y": `${Math.sin((i / 24) * 2 * Math.PI) * (45 + (i % 4) * 14)}px`,
              background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            }}
          />
        ))}
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#087F32]">
          <CheckCircle2 size={18} className="el-pop text-[#087F32] shrink-0" />
          Results unlocked for <strong>{fullName}</strong>
        </div>
        <div className="grid w-full sm:w-auto sm:flex gap-2">
          {unlockedReport?.downloadUrl && (
            <a
              href={unlockedReport.downloadUrl}
              download={unlockedReport.filename}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-[#087F32] hover:bg-[#066929] text-white text-xs font-bold transition-colors"
            >
              <Download size={14} />
              Download PDF Report
            </a>
          )}
          <button
            type="button"
            onClick={handleConsultationRequest}
            disabled={requestingConsult}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-white border border-[#101E36]/25 text-[#101E36] hover:border-[#101E36] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
          >
            <PhoneCall size={14} />
            Request Expert Consultation
          </button>
        </div>
      </div>

      {consultationMsg && (
        <div
          role={consultFailed ? "alert" : "status"}
          className={`el-rise p-3.5 rounded-xl border text-xs font-semibold ${consultFailed ? "bg-red-50 border-red-200 text-red-700" : "bg-[#E5F5E5] border-[#C3E5C3] text-[#087F32]"
            }`}
        >
          {consultationMsg}
        </div>
      )}

      {/* Category tabs */}
      <div className="el-scroll flex overflow-x-auto -mx-3 px-3 py-1 sm:mx-0 sm:px-0 sm:flex-wrap gap-2">
        {TABS.map((tab) => {
          const count = tab.id === "all"
            ? eligibleResults.length
            : eligibleResults.filter((r) => r.category === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => { setActiveTab(tab.id); setVisibleCount(PAGE_SIZE); }}
              className={`shrink-0 active:scale-95 touch-manipulation px-4 py-2.5 rounded-full sm:rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${activeTab === tab.id
                  ? "bg-[#101E36] text-white border-[#101E36] shadow-xs"
                  : "bg-white text-[#52647A] border-[#E2DCCB] hover:border-[#101E36]/40 hover:text-[#101E36]"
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
          <div className="bg-white rounded-2xl border border-[#E2DCCB] p-8 text-center text-sm text-[#52647A]">
            No matching schemes in this category. Try &quot;All Results&quot; or start a new assessment.
          </div>
        ) : (
          visibleResults.map((item, index) => {
            const meta = STATUS_META[item.status] || STATUS_META.VERIFICATION_REQUIRED;
            const StatusIcon = meta.icon;
            return (
              <article
                key={item.schemeCode}
                style={{ animationDelay: `${(index % PAGE_SIZE) * 80}ms` }}
                className="el-rise relative overflow-hidden bg-white rounded-2xl border border-[#E2DCCB] shadow-[0_6px_22px_rgba(16,30,54,0.04)] hover:shadow-[0_14px_30px_rgba(16,30,54,0.08)] transition-shadow duration-200 p-4 pl-5 sm:p-7"
              >
                <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 ${STATUS_ACCENT[item.status] || STATUS_ACCENT.VERIFICATION_REQUIRED}`} />
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EFECE1]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#083F9B]">
                        {CATEGORY_NAMES[item.category] || item.category}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-medium text-[#64748B]">{item.department}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#101E36] tracking-tight">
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
                  <div className="mt-3 p-3.5 rounded-xl bg-[#DCEBFA]/70 border border-[#B9D6F2] text-xs text-[#083F9B] font-medium">
                    {item.fundOfFundsNote}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4 mt-5">
                  <div className="p-4 rounded-xl bg-[#F5F3EB] border border-[#E2DCCB]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">Published Benefit (Indicative)</div>
                    <div className="text-sm font-bold text-[#101E36]">{item.maxBenefitDisplay}</div>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{item.benefitDescription}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F5F3EB] border border-[#E2DCCB]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1">Why It Matches Your Profile</div>
                    <ul className="space-y-1 text-xs text-[#334155]">
                      {(item.reasonsForMatching || []).map((r, idx) => <li key={idx}>• {r}</li>)}
                    </ul>
                  </div>
                </div>

                <details className="group mt-4 rounded-xl border border-[#E2DCCB]">
                  <summary className="flex items-center justify-between gap-3 min-h-12 px-4 py-2.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-xs font-bold text-[#101E36] rounded-xl focus-visible:outline-2 focus-visible:outline-[#087F32]">
                    Eligibility criteria and documents
                    <ChevronDown size={16} className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="grid md:grid-cols-3 gap-4 px-4 pb-4 pt-1 text-xs">
                    {item.criteriaSatisfied?.length > 0 && (
                      <div>
                        <div className="font-bold text-[#087F32] mb-1.5">Criteria Satisfied</div>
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
                        <div className="font-bold text-[#101E36] mb-1.5">Required Documents</div>
                        <ul className="space-y-1 text-[#475569]">
                          {item.requiredDocuments.map((d, i) => <li key={i}>• {d}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </details>

                <div className="mt-5 pt-4 border-t border-[#EFECE1] flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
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
                      className="inline-flex items-center gap-1 font-bold text-[#083F9B] hover:underline"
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
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#D8E0EB] bg-white hover:border-[#101E36] text-[#101E36] font-bold text-sm shadow-xs transition-all cursor-pointer"
            >
              Show More Schemes ({filteredResults.length - visibleCount} remaining)
              <ChevronDown size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Bottom PDF CTA */}
      {unlockedReport?.downloadUrl && (
        <div
          className="rounded-3xl text-white p-5 sm:p-10"
          style={{
            background: "radial-gradient(120% 90% at 100% 0%, #083F9B 0%, #101E36 65%)",
          }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#E5F5E5] text-xs font-bold uppercase tracking-wider mb-3">
              <FileText size={13} className="text-[#FFA126]" />
              Personalized A4 PDF Report
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
              Download Your Full Eligibility Report
            </h3>
            <p className="text-slate-200 text-sm mt-2 leading-relaxed">
              Scheme-by-scheme breakdown, document checklist, and next-step roadmap — all in one PDF.
            </p>
            <div className="grid sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 mt-6">
              <a
                href={unlockedReport.downloadUrl}
                download={unlockedReport.filename}
                className="el-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#087F32] hover:bg-[#066929] text-white font-bold text-sm shadow-sm transition-all"
              >
                <Download size={17} />
                Download PDF Report
              </a>
              <button
                type="button"
                onClick={handleConsultationRequest}
                disabled={requestingConsult}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#101E36] hover:bg-slate-100 font-bold text-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <PhoneCall size={17} />
                Request Expert Consultation
              </button>
            </div>
            {consultationMsg && (
              <p className={`el-rise mt-4 text-xs font-semibold ${consultFailed ? "text-[#FFA126]" : "text-[#E5F5E5]"}`}>
                {consultationMsg}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}