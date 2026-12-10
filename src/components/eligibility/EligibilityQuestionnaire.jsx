import { useState, useEffect } from "react";
import {
  ArrowRight, CheckCircle2, ChevronDown, Loader2, ShieldCheck, RotateCcw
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
          throw new Error("Backend API server is not running on port 5000. Please start it with 'npm run dev:attendance' or 'npm run dev:all'.");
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

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-[#E8EDF4] shadow-card-3d overflow-hidden"
    >
      {/* Top Bar */}
      <div className="bg-[#091E42] text-white px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-teal-300">
            Quick Eligibility Check
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
            Answer a few basic details to see matching schemes
          </h3>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw size={13} />
          Reset
        </button>
      </div>

      {/* Main Simple Form */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="grid sm:grid-cols-2 gap-5">
          {/* Business / Applicant Name */}
          <div>
            <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
              Business / Applicant Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.businessName}
              onChange={(e) => updateField("businessName", e.target.value)}
              placeholder="e.g., Apex Agro Foods or Rajesh Sharma"
              className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:border-[#0D9488] focus:ring-2 focus:ring-teal-500/20 outline-none text-sm text-[#101E36]"
            />
            {errors.businessName && <p className="text-xs text-red-600 mt-1 font-medium">{errors.businessName}</p>}
          </div>

          {/* Entity Type */}
          <div>
            <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
              Business / Entity Type
            </label>
            <select
              value={form.applicantType}
              onChange={(e) => updateField("applicantType", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:border-[#0D9488] outline-none text-sm text-[#101E36] bg-white"
            >
              {APPLICANT_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* Sector */}
          <div>
            <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
              Business Sector <span className="text-red-500">*</span>
            </label>
            <select
              value={form.sector}
              onChange={(e) => updateField("sector", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:border-[#0D9488] outline-none text-sm text-[#101E36] bg-white"
            >
              <option value="">Select Sector</option>
              {BUSINESS_SECTORS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
            {errors.sector && <p className="text-xs text-red-600 mt-1 font-medium">{errors.sector}</p>}
          </div>

          {/* State */}
          <div>
            <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
              State / UT <span className="text-red-500">*</span>
            </label>
            <select
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:border-[#0D9488] outline-none text-sm text-[#101E36] bg-white"
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
            {errors.state && <p className="text-xs text-red-600 mt-1 font-medium">{errors.state}</p>}
          </div>

          {/* Business Stage */}
          <div>
            <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
              Business Stage
            </label>
            <select
              value={form.businessStage}
              onChange={(e) => updateField("businessStage", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:border-[#0D9488] outline-none text-sm text-[#101E36] bg-white"
            >
              {BUSINESS_STAGES.map((st) => (
                <option key={st.value} value={st.value}>{st.label}</option>
              ))}
            </select>
          </div>

          {/* Approximate Funding Needed */}
          <div>
            <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-1.5">
              Funding Required (₹, Optional)
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={form.fundingRequired}
              onChange={(e) => handleNumericChange("fundingRequired", e.target.value)}
              placeholder="e.g., 1500000"
              className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:border-[#0D9488] outline-none text-sm text-[#101E36]"
            />
            {form.fundingRequired && (
              <p className="text-[11px] font-semibold text-[#0D9488] mt-1">
                {formatINRCurrency(form.fundingRequired)}
              </p>
            )}
          </div>
        </div>

        {/* Support Type Pills */}
        <div>
          <label className="block text-xs font-bold text-[#101E36] uppercase tracking-wider mb-2">
            What type of support are you looking for?
          </label>
          <div className="flex flex-wrap gap-2">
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
                  onClick={() => toggleSupportType(opt.value)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    selected
                      ? "bg-[#F0FDFA] border-[#0D9488] text-[#0F766E]"
                      : "bg-white border-[#E2E8F0] text-[#475569] hover:border-[#0D9488]/50"
                  }`}
                >
                  {selected && <CheckCircle2 size={13} />}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Advanced Details Accordion */}
        <div className="border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#091E42] hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            <ChevronDown size={15} className={`transition-transform ${showAdvanced ? "rotate-180" : ""}`} />
            {showAdvanced ? "Hide Optional Registration & Category Filters" : "Add Optional Registration & Category Details (Udyam, DPIIT, Women/SC/ST)"}
          </button>

          {showAdvanced && (
            <div className="mt-4 grid sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-[#F5F3EB] border border-[#E2E8F0]">
              <div>
                <label className="block text-xs font-bold text-[#101E36] mb-1">Location Area</label>
                <select
                  value={form.ruralUrban}
                  onChange={(e) => updateField("ruralUrban", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs"
                >
                  <option value="urban">Urban</option>
                  <option value="rural">Rural</option>
                  <option value="semi_urban">Semi-Urban</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#101E36] mb-1">Udyam Registration</label>
                <select
                  value={form.udyamRegistration}
                  onChange={(e) => updateField("udyamRegistration", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs"
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                  <option value="applied">Applied</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#101E36] mb-1">DPIIT Startup Recognition</label>
                <select
                  value={form.dpiitRecognition}
                  onChange={(e) => updateField("dpiitRecognition", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs"
                >
                  <option value="not_applicable">Not Applicable</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="applied">Applied</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#101E36] mb-1">Annual Turnover</label>
                <select
                  value={form.annualTurnover}
                  onChange={(e) => updateField("annualTurnover", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs"
                >
                  {ANNUAL_TURNOVERS.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#101E36] mb-1">Promoter Category</label>
                <select
                  value={form.specialCategory}
                  onChange={(e) => updateField("specialCategory", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs"
                >
                  <option value="general">General</option>
                  <option value="sc">SC</option>
                  <option value="st">ST</option>
                  <option value="obc">OBC</option>
                  <option value="minority">Minority</option>
                </select>
              </div>
              <div className="flex items-center pt-4">
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#101E36]">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isWomenOwned)}
                    onChange={(e) => updateField("isWomenOwned", e.target.checked)}
                    className="w-4 h-4 accent-[#0D9488]"
                  />
                  Women-owned (51%+)
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#64748B]">
          <ShieldCheck size={15} className="text-[#0D9488] shrink-0" />
          <span>No Aadhaar, PAN, or bank details required. Instant preliminary scheme matching.</span>
        </div>

        {submitError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] hover:opacity-95 text-white font-bold text-sm sm:text-base shadow-orange-glow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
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
