import { useState, useEffect } from "react";
import {
  ArrowRight, CheckCircle2, ChevronDown, Loader2, ShieldCheck, RotateCcw,
  Building2, Target
} from "lucide-react";
import {
  APPLICANT_TYPES,
  BUSINESS_SECTORS,
  BUSINESS_STAGES,
  ANNUAL_TURNOVERS,
  SUPPORT_TYPES,
  INDIAN_STATES,
  formatINRCurrency,
} from "../../data/eligibilityOptions";
import "./eligibility.css";

const STORAGE_KEY = "arthovista_eligibility_draft_v2";

const INITIAL_FORM = {
  businessName: "",
  applicantType: "proprietorship",
  sector: "",
  state: "",
  ruralUrban: "urban",
  businessStage: "newly_registered",
  fundingRequired: "",
  supportTypes: ["not_sure"],
  preselectedCategory: "",

  // Optional advanced fields (collapsed by default)
  udyamRegistration: "no",
  dpiitRecognition: "not_applicable",
  gstRegistration: "no",
  annualTurnover: "no_revenue",
  totalProjectCost: "",
  specialCategory: "general",
  isWomenOwned: false,
};

export default function EligibilityQuestionnaire({
  preselectedSupportType = "",
  preselectedCategory = "",
  onAssessmentComplete,
}) {
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...INITIAL_FORM, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return INITIAL_FORM;
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (preselectedSupportType || preselectedCategory) {
      setForm((prev) => ({
        ...prev,
        preselectedCategory: preselectedCategory || prev.preselectedCategory,
        supportTypes: preselectedSupportType ? [preselectedSupportType] : prev.supportTypes,
      }));
    }
  }, [preselectedSupportType, preselectedCategory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {
      // ignore
    }
  }, [form]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const toggleSupportType = (val) => {
    setForm((prev) => {
      const current = prev.supportTypes || [];
      if (val === "not_sure") {
        return { ...prev, supportTypes: ["not_sure"] };
      }
      const withoutNotSure = current.filter((t) => t !== "not_sure");
      const exists = withoutNotSure.includes(val);
      const next = exists ? withoutNotSure.filter((t) => t !== val) : [...withoutNotSure, val];
      return { ...prev, supportTypes: next.length ? next : ["not_sure"] };
    });
  };

  const handleNumericChange = (field, raw) => {
    updateField(field, raw.replace(/[^0-9]/g, ""));
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.businessName.trim()) nextErrors.businessName = "Please enter your business or applicant name.";
    if (!form.sector) nextErrors.sector = "Please select your business sector.";
    if (!form.state) nextErrors.state = "Please select your state.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const payload = {
        ...form,
        totalProjectCost: form.totalProjectCost ? Number(form.totalProjectCost) : null,
        fundingRequired: form.fundingRequired ? Number(form.fundingRequired) : null,
      };

      const res = await fetch("/api/eligibility/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
          throw new Error("Our service is temporarily unavailable. Please try again in a few minutes.");
        }
        throw new Error(data?.message || `Unable to evaluate eligibility (HTTP ${res.status}).`);
      }
      localStorage.removeItem(STORAGE_KEY);
      onAssessmentComplete(data, payload);
    } catch (err) {
      setSubmitError(err.message || "Unable to complete check. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Display only: drives the progress bar and the button shine.
  const requiredDone = [form.businessName.trim(), form.sector, form.state].filter(Boolean).length;
  const tick = (filled) =>
    filled ? <CheckCircle2 size={14} aria-hidden="true" className="el-pop inline-block ml-1 -mt-0.5 text-[#087F32]" /> : null;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-[#E2DCCB] shadow-[0_22px_50px_rgba(16,30,54,0.10)] overflow-hidden"
    >
      <div aria-hidden="true" className="h-1.5 bg-[#F65408]" />

      {/* Header + progress on the three required fields */}
      <div className="px-4 pt-5 sm:px-8 sm:pt-7">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E5F5E5] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#087F32]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087F32]" aria-hidden="true" />
            Quick Eligibility Check
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="shrink-0 inline-flex items-center gap-1.5 min-h-10 px-2 text-xs font-bold text-[#52647A] hover:text-[#101E36] rounded-lg focus-visible:outline-2 focus-visible:outline-[#101E36] cursor-pointer"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-black text-[#101E36] mt-3 leading-snug tracking-tight">
          Answer a few basic details to see matching schemes
        </h3>
        <div className="grid grid-cols-3 gap-1.5 mt-4" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 overflow-hidden rounded-full bg-[#EFECE1]">
              <span
                className="block h-full origin-left bg-[#087F32] transition-transform duration-500 ease-out"
                style={{ transform: `scaleX(${i < requiredDone ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>
        <p className="mt-2 text-xs font-semibold text-[#52647A]" aria-live="polite">
          {requiredDone === 3 ? "All set, check your matches!" : `${requiredDone} of 3 required details done`}
        </p>
      </div>

      {/* Main Simple Form */}
      <div className="p-4 sm:p-8 space-y-6">
        <h4 className="flex items-center gap-2.5 font-display text-base font-bold text-[#101E36]">
          <span className="flex w-9 h-9 items-center justify-center rounded-xl bg-[#101E36] text-[#FFA126]">
            <Building2 size={17} />
          </span>
          About your business
        </h4>
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {/* Business / Applicant Name */}
          <div>
            <label htmlFor="elig-business-name" className="block text-[13px] font-bold text-[#101E36] mb-1.5">
              Business / Applicant Name <span className="text-red-500">*</span>{tick(form.businessName.trim())}
            </label>
            <input
              id="elig-business-name"
              type="text"
              value={form.businessName}
              onChange={(e) => updateField("businessName", e.target.value)}
              aria-invalid={Boolean(errors.businessName)}
              placeholder="e.g., Apex Agro Foods or Rajesh Sharma"
              className={`w-full px-4 py-3 rounded-xl border text-base sm:text-sm text-[#101E36] placeholder:text-slate-400 bg-[#F4F6FA] hover:border-[#94A3B8] focus:bg-white focus:outline-none focus:ring-4 transition-all duration-200 ${errors.businessName
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                  : "border-transparent focus:border-[#087F32] focus:ring-[#087F32]/10"
                }`}
            />
            {errors.businessName && <p role="alert" className="el-shake text-xs text-red-600 mt-1.5 font-medium">{errors.businessName}</p>}
          </div>

          {/* Entity Type */}
          <div>
            <label htmlFor="elig-applicant-type" className="block text-[13px] font-bold text-[#101E36] mb-1.5">
              Business / Entity Type
            </label>
            <select
              id="elig-applicant-type"
              value={form.applicantType}
              onChange={(e) => updateField("applicantType", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-transparent hover:border-[#94A3B8] focus:border-[#087F32] focus:ring-4 focus:ring-[#087F32]/10 outline-none text-base sm:text-sm text-[#101E36] bg-[#F4F6FA] focus:bg-white transition-all duration-200"
            >
              {APPLICANT_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* Sector */}
          <div>
            <label htmlFor="elig-sector" className="block text-[13px] font-bold text-[#101E36] mb-1.5">
              Business Sector <span className="text-red-500">*</span>{tick(form.sector)}
            </label>
            <select
              id="elig-sector"
              value={form.sector}
              onChange={(e) => updateField("sector", e.target.value)}
              aria-invalid={Boolean(errors.sector)}
              className={`w-full px-4 py-3 rounded-xl border text-base sm:text-sm text-[#101E36] bg-[#F4F6FA] hover:border-[#94A3B8] focus:bg-white focus:outline-none focus:ring-4 transition-all duration-200 ${errors.sector
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                  : "border-transparent focus:border-[#087F32] focus:ring-[#087F32]/10"
                }`}
            >
              <option value="">Select Sector</option>
              {BUSINESS_SECTORS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
            {errors.sector && <p role="alert" className="el-shake text-xs text-red-600 mt-1.5 font-medium">{errors.sector}</p>}
          </div>

          {/* State */}
          <div>
            <label htmlFor="elig-state" className="block text-[13px] font-bold text-[#101E36] mb-1.5">
              State / UT <span className="text-red-500">*</span>{tick(form.state)}
            </label>
            <select
              id="elig-state"
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              aria-invalid={Boolean(errors.state)}
              className={`w-full px-4 py-3 rounded-xl border text-base sm:text-sm text-[#101E36] bg-[#F4F6FA] hover:border-[#94A3B8] focus:bg-white focus:outline-none focus:ring-4 transition-all duration-200 ${errors.state
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                  : "border-transparent focus:border-[#087F32] focus:ring-[#087F32]/10"
                }`}
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
            {errors.state && <p role="alert" className="el-shake text-xs text-red-600 mt-1.5 font-medium">{errors.state}</p>}
          </div>

          {/* Business Stage */}
          <div>
            <label htmlFor="elig-business-stage" className="block text-[13px] font-bold text-[#101E36] mb-1.5">
              Business Stage
            </label>
            <select
              id="elig-business-stage"
              value={form.businessStage}
              onChange={(e) => updateField("businessStage", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-transparent hover:border-[#94A3B8] focus:border-[#087F32] focus:ring-4 focus:ring-[#087F32]/10 outline-none text-base sm:text-sm text-[#101E36] bg-[#F4F6FA] focus:bg-white transition-all duration-200"
            >
              {BUSINESS_STAGES.map((st) => (
                <option key={st.value} value={st.value}>{st.label}</option>
              ))}
            </select>
          </div>

          {/* Approximate Funding Needed */}
          <div>
            <label htmlFor="elig-funding-required" className="block text-[13px] font-bold text-[#101E36] mb-1.5">
              Funding Required (₹, Optional)
            </label>
            <input
              id="elig-funding-required"
              type="text"
              inputMode="numeric"
              value={form.fundingRequired}
              onChange={(e) => handleNumericChange("fundingRequired", e.target.value)}
              placeholder="e.g., 1500000"
              className="w-full px-4 py-3 rounded-xl border border-transparent hover:border-[#94A3B8] focus:border-[#087F32] focus:ring-4 focus:ring-[#087F32]/10 outline-none text-base sm:text-sm text-[#101E36] placeholder:text-slate-400 bg-[#F4F6FA] focus:bg-white tabular-nums transition-all duration-200"
            />
            {form.fundingRequired && (
              <p className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#E5F5E5] text-[11px] font-bold text-[#087F32] mt-1.5 tabular-nums">
                {formatINRCurrency(form.fundingRequired)}
              </p>
            )}
          </div>
        </div>

        {/* Support Type Pills */}
        <div className="pt-1">
          <span className="flex items-center gap-2.5 font-display text-base font-bold text-[#101E36] mb-3.5 leading-snug">
            <span className="flex w-9 h-9 shrink-0 items-center justify-center rounded-xl bg-[#101E36] text-[#FFA126]">
              <Target size={17} />
            </span>
            What type of support are you looking for?
          </span>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {SUPPORT_TYPES.filter((t) =>
              [
                "not_sure",
                "business_loan",
                "government_grant",
                "equity_investment",
                "capital_subsidy",
                "tax_benefits",
                "infrastructure_support",
              ].includes(t.value)
            ).map((opt) => {
              const selected = (form.supportTypes || []).includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleSupportType(opt.value)}
                  className={`inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-12 sm:min-h-0 px-3 sm:px-3.5 py-2 rounded-xl text-xs leading-tight font-bold border transition-all duration-150 active:scale-95 touch-manipulation ${opt.value === "not_sure" ? "col-span-2" : ""} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F32] cursor-pointer ${selected
                      ? "bg-[#101E36] border-[#101E36] text-white shadow-[0_8px_18px_rgba(16,30,54,0.22)]"
                      : "bg-[#F4F6FA] border-[#E2E8F0] text-[#475569] hover:border-[#087F32]/45 hover:bg-white hover:text-[#101E36]"
                    }`}
                >
                  {selected && <CheckCircle2 size={14} className="el-pop shrink-0" />}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Advanced Details Accordion */}
        <div className="border-t border-[#EFECE1] pt-5">
          <button
            type="button"
            aria-expanded={showAdvanced}
            onClick={() => setShowAdvanced((v) => !v)}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#F5F3EB]/80 hover:bg-[#F5F3EB] border border-[#E2DCCB] text-left text-xs font-bold text-[#101E36] hover:text-[#087F32] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F32] cursor-pointer"
          >
            <span>
              {showAdvanced ? "Hide Optional Registration & Category Filters" : "Add Optional Registration & Category Details (Udyam, DPIIT, Women/SC/ST)"}
            </span>
            <ChevronDown size={15} className={`shrink-0 transition-transform duration-200 ${showAdvanced ? "rotate-180" : ""}`} />
          </button>

          {showAdvanced && (
            <div className="el-rise mt-3.5 grid sm:grid-cols-3 gap-4 p-4 sm:p-5 rounded-2xl bg-[#F5F3EB] border border-[#E2DCCB]">
              <div>
                <label htmlFor="elig-rural-urban" className="block text-xs font-bold text-[#101E36] mb-1.5">Location Area</label>
                <select
                  id="elig-rural-urban"
                  value={form.ruralUrban}
                  onChange={(e) => updateField("ruralUrban", e.target.value)}
                  className="w-full px-3 py-3 sm:py-2.5 rounded-xl border border-transparent focus:border-[#087F32] focus:ring-2 focus:ring-[#087F32]/15 outline-none bg-white text-base sm:text-xs text-[#101E36]"
                >
                  <option value="urban">Urban</option>
                  <option value="rural">Rural</option>
                  <option value="semi_urban">Semi-Urban</option>
                </select>
              </div>
              <div>
                <label htmlFor="elig-udyam" className="block text-xs font-bold text-[#101E36] mb-1.5">Udyam Registration</label>
                <select
                  id="elig-udyam"
                  value={form.udyamRegistration}
                  onChange={(e) => updateField("udyamRegistration", e.target.value)}
                  className="w-full px-3 py-3 sm:py-2.5 rounded-xl border border-transparent focus:border-[#087F32] focus:ring-2 focus:ring-[#087F32]/15 outline-none bg-white text-base sm:text-xs text-[#101E36]"
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                  <option value="applied">Applied</option>
                </select>
              </div>
              <div>
                <label htmlFor="elig-dpiit" className="block text-xs font-bold text-[#101E36] mb-1.5">DPIIT Startup Recognition</label>
                <select
                  id="elig-dpiit"
                  value={form.dpiitRecognition}
                  onChange={(e) => updateField("dpiitRecognition", e.target.value)}
                  className="w-full px-3 py-3 sm:py-2.5 rounded-xl border border-transparent focus:border-[#087F32] focus:ring-2 focus:ring-[#087F32]/15 outline-none bg-white text-base sm:text-xs text-[#101E36]"
                >
                  <option value="not_applicable">Not Applicable</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="applied">Applied</option>
                </select>
              </div>
              <div>
                <label htmlFor="elig-turnover" className="block text-xs font-bold text-[#101E36] mb-1.5">Annual Turnover</label>
                <select
                  id="elig-turnover"
                  value={form.annualTurnover}
                  onChange={(e) => updateField("annualTurnover", e.target.value)}
                  className="w-full px-3 py-3 sm:py-2.5 rounded-xl border border-transparent focus:border-[#087F32] focus:ring-2 focus:ring-[#087F32]/15 outline-none bg-white text-base sm:text-xs text-[#101E36]"
                >
                  {ANNUAL_TURNOVERS.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="elig-special-category" className="block text-xs font-bold text-[#101E36] mb-1.5">Promoter Category</label>
                <select
                  id="elig-special-category"
                  value={form.specialCategory}
                  onChange={(e) => updateField("specialCategory", e.target.value)}
                  className="w-full px-3 py-3 sm:py-2.5 rounded-xl border border-transparent focus:border-[#087F32] focus:ring-2 focus:ring-[#087F32]/15 outline-none bg-white text-base sm:text-xs text-[#101E36]"
                >
                  <option value="general">General</option>
                  <option value="sc">SC</option>
                  <option value="st">ST</option>
                  <option value="obc">OBC</option>
                  <option value="minority">Minority</option>
                </select>
              </div>
              <div className="flex items-center sm:pt-5">
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#101E36]">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isWomenOwned)}
                    onChange={(e) => updateField("isWomenOwned", e.target.checked)}
                    className="w-4 h-4 accent-[#087F32] rounded"
                  />
                  Women-owned (51%+)
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F4F6FA] border border-[#E8EDF4] text-xs text-[#52647A]">
          <ShieldCheck size={16} className="text-[#087F32] shrink-0" />
          <span>No Aadhaar, PAN, or bank details required. Instant preliminary scheme matching.</span>
        </div>

        {submitError && (
          <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`${requiredDone === 3 && !submitting ? "el-shine" : "relative"} w-full py-4 px-6 rounded-xl bg-[#F65408] hover:bg-[#EA580C] text-white font-display font-bold text-sm sm:text-base shadow-[0_10px_24px_rgba(246,84,8,0.28)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F65408] cursor-pointer disabled:opacity-60 disabled:hover:translate-y-0 active:scale-[0.98] touch-manipulation`}
        >
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Checking Eligibility...
            </>
          ) : (
            <>
              Check Eligibility Now
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}