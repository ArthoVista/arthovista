import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, CheckCircle2, Info, ShieldCheck, Sparkles } from "lucide-react";
import {
  EMI_LIMITS,
  calculateEmi,
  formatCompactINR,
  formatINR,
  validateEmiInputs,
} from "../utils/emiCalculator";
import {
  APPLICANT_CATEGORIES,
  BUSINESS_CATEGORIES,
  BUSINESS_STAGES,
  recommendSchemes,
} from "../utils/schemeRecommendations";
import EmiDonutChart from "../components/emi/EmiDonutChart";
import EmiEnquiryModal from "../components/emi/EmiEnquiryModal";
import { trackEmiEvent } from "../utils/analytics";

function getAssistanceBadgeClass(type = "") {
  const t = type.toLowerCase();
  if (t.includes("grant")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (t.includes("subsidy")) return "bg-amber-50 text-amber-800 border-amber-200";
  if (t.includes("guarantee")) return "bg-sky-50 text-sky-700 border-sky-200";
  if (t.includes("subvention")) return "bg-purple-50 text-purple-700 border-purple-200";
  return "bg-[#F0FDFA] text-[#0F766E] border-[#14B8A6]/40";
}

export default function EmiCalculator() {
  const [principalText, setPrincipalText] = useState(String(EMI_LIMITS.DEFAULT_PRINCIPAL));
  const [rateText, setRateText] = useState(String(EMI_LIMITS.DEFAULT_RATE));
  const [tenureText, setTenureText] = useState(String(EMI_LIMITS.DEFAULT_TENURE_YEARS));
  const [tenureUnit, setTenureUnit] = useState("years");

  // Optional business info for scheme recommendation accuracy
  const [businessCategory, setBusinessCategory] = useState("");
  const [businessStage, setBusinessStage] = useState("");
  const [applicantCategory, setApplicantCategory] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preferredScheme, setPreferredScheme] = useState("");

  const lastCalcTrackedRef = useRef("");
  const lastSchemeTrackedRef = useRef("");

  useEffect(() => {
    document.title = "Business Loan EMI Calculator & Government Schemes | ArthoVista";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Calculate your business loan EMI and explore suitable government loan schemes, subsidies and funding opportunities with ArthoVista."
      );
    }
  }, []);

  const parsedInputs = useMemo(
    () => ({
      principal: principalText.trim() === "" ? NaN : Number(principalText),
      annualRate: rateText.trim() === "" ? NaN : Number(rateText),
      tenure: tenureText.trim() === "" ? NaN : Number(tenureText),
      tenureUnit,
    }),
    [principalText, rateText, tenureText, tenureUnit]
  );

  const validation = useMemo(() => validateEmiInputs(parsedInputs), [parsedInputs]);
  const emiResult = useMemo(
    () => (validation.valid ? calculateEmi(parsedInputs) : null),
    [parsedInputs, validation.valid]
  );

  const recommendedSchemes = useMemo(
    () =>
      recommendSchemes({
        loanAmount: emiResult?.principal || 0,
        businessCategory,
        businessStage,
        applicantCategory,
      }),
    [emiResult?.principal, businessCategory, businessStage, applicantCategory]
  );

  useEffect(() => {
    if (!emiResult) return;
    const key = `${emiResult.principal}-${emiResult.annualRate}-${emiResult.totalMonths}`;
    if (lastCalcTrackedRef.current === key) return;
    lastCalcTrackedRef.current = key;
    const timer = window.setTimeout(() => {
      trackEmiEvent("emi_calculated", {
        principal: emiResult.principal,
        annual_rate: emiResult.annualRate,
        tenure_months: emiResult.totalMonths,
      });
    }, 600);
    return () => window.clearTimeout(timer);
  }, [emiResult]);

  useEffect(() => {
    if (!recommendedSchemes.length) return;
    const key = recommendedSchemes.map((s) => s.schemeCode).join(",");
    if (lastSchemeTrackedRef.current === key) return;
    lastSchemeTrackedRef.current = key;
    trackEmiEvent("scheme_recommended", {
      scheme_count: recommendedSchemes.length,
      schemes: key,
    });
  }, [recommendedSchemes]);

  const handleTenureUnitToggle = (nextUnit) => {
    if (nextUnit === tenureUnit) return;
    const current = Number(tenureText);
    if (Number.isFinite(current) && current > 0) {
      if (nextUnit === "months") {
        setTenureText(String(Math.min(EMI_LIMITS.MAX_MONTHS, Math.max(EMI_LIMITS.MIN_MONTHS, Math.round(current * 12)))));
      } else {
        const yrs = current / 12;
        setTenureText(Number.isInteger(yrs) ? String(yrs) : String(Number(yrs.toFixed(1))));
      }
    }
    setTenureUnit(nextUnit);
  };

  const openEnquiry = (schemeName = "") => {
    setPreferredScheme(schemeName);
    setIsModalOpen(true);
    trackEmiEvent("emi_enquiry_started", {
      has_preferred_scheme: Boolean(schemeName),
    });
  };

  const tenureSliderMin = tenureUnit === "years" ? 0.5 : 6;
  const tenureSliderMax = tenureUnit === "years" ? 20 : 240;
  const tenureSliderStep = tenureUnit === "years" ? 0.5 : 1;

  return (
    <div className="w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-x-clip">
      {/* Page Heading */}
      <header className="max-w-3xl mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#F0FDFA] border border-[#14B8A6]/40 px-3.5 py-1 text-xs font-semibold text-[#0F766E] mb-3">
          <Calculator className="w-3.5 h-3.5" />
          <span>Business Loan Planning Tool</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
          Business Loan EMI Calculator &amp; Government Schemes
        </h1>
        <p className="mt-3 text-base text-[#475569] leading-relaxed">
          Estimate your monthly loan repayment, understand principal versus interest cost, and discover relevant government business loan schemes, subsidies, and grants tailored to your requirement.
        </p>
      </header>

      {/* Main Two-Column Calculator Layout */}
      <section
        aria-label="EMI Calculator"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
      >
        {/* Left: Inputs */}
        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm space-y-6">
          {/* Loan Amount */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="emi-loan-amount" className="text-sm font-semibold text-[#0F172A]">
                Loan Amount (₹)
              </label>
              <span className="text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] px-2.5 py-0.5 rounded-full border border-[#14B8A6]/30">
                {formatCompactINR(parsedInputs.principal || 0)}
              </span>
            </div>
            <input
              id="emi-loan-amount"
              type="number"
              min={EMI_LIMITS.MIN_PRINCIPAL}
              max={EMI_LIMITS.MAX_PRINCIPAL}
              step={10000}
              value={principalText}
              onChange={(e) => setPrincipalText(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-base font-semibold text-[#0F172A] tabular-nums focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
            />
            <input
              type="range"
              aria-label="Loan Amount Slider"
              min={EMI_LIMITS.MIN_PRINCIPAL}
              max={EMI_LIMITS.MAX_PRINCIPAL}
              step={50000}
              value={Math.min(EMI_LIMITS.MAX_PRINCIPAL, Math.max(EMI_LIMITS.MIN_PRINCIPAL, Number(principalText) || EMI_LIMITS.MIN_PRINCIPAL))}
              onChange={(e) => setPrincipalText(e.target.value)}
              className="w-full mt-3 accent-[#0D9488] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#475569] mt-1">
              <span>₹50,000</span>
              <span>₹10 Cr</span>
            </div>
            {validation.errors.principal && (
              <p className="text-xs text-red-600 mt-1" role="alert">{validation.errors.principal}</p>
            )}
          </div>

          {/* Annual Interest Rate */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="emi-interest-rate" className="text-sm font-semibold text-[#0F172A]">
                Annual Interest Rate (% p.a.)
              </label>
              <span className="text-xs font-semibold text-[#0F766E] tabular-nums">
                {Number.isFinite(parsedInputs.annualRate) ? `${parsedInputs.annualRate}%` : "—"}
              </span>
            </div>
            <input
              id="emi-interest-rate"
              type="number"
              min={EMI_LIMITS.MIN_RATE}
              max={EMI_LIMITS.MAX_RATE}
              step={0.1}
              value={rateText}
              onChange={(e) => setRateText(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-base font-semibold text-[#0F172A] tabular-nums focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
            />
            <input
              type="range"
              aria-label="Annual Interest Rate Slider"
              min={EMI_LIMITS.SLIDER_MIN_RATE}
              max={EMI_LIMITS.MAX_RATE}
              step={0.1}
              value={Math.min(EMI_LIMITS.MAX_RATE, Math.max(EMI_LIMITS.SLIDER_MIN_RATE, Number(rateText) || EMI_LIMITS.SLIDER_MIN_RATE))}
              onChange={(e) => setRateText(e.target.value)}
              className="w-full mt-3 accent-[#0D9488] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#475569] mt-1">
              <span>1%</span>
              <span>30%</span>
            </div>
            <p className="text-[11px] text-[#475569] mt-1">
              Default 10.5% is illustrative only, not a guaranteed lending rate.
            </p>
            {validation.errors.annualRate && (
              <p className="text-xs text-red-600 mt-1" role="alert">{validation.errors.annualRate}</p>
            )}
          </div>

          {/* Loan Tenure */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="emi-tenure" className="text-sm font-semibold text-[#0F172A]">
                Loan Tenure
              </label>
              <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => handleTenureUnitToggle("years")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    tenureUnit === "years"
                      ? "bg-[#0D9488] text-white"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  Years
                </button>
                <button
                  type="button"
                  onClick={() => handleTenureUnitToggle("months")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    tenureUnit === "months"
                      ? "bg-[#0D9488] text-white"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  Months
                </button>
              </div>
            </div>
            <input
              id="emi-tenure"
              type="number"
              min={tenureSliderMin}
              max={tenureSliderMax}
              step={tenureSliderStep}
              value={tenureText}
              onChange={(e) => setTenureText(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-base font-semibold text-[#0F172A] tabular-nums focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
            />
            <input
              type="range"
              aria-label="Loan Tenure Slider"
              min={tenureSliderMin}
              max={tenureSliderMax}
              step={tenureSliderStep}
              value={Math.min(tenureSliderMax, Math.max(tenureSliderMin, Number(tenureText) || tenureSliderMin))}
              onChange={(e) => setTenureText(e.target.value)}
              className="w-full mt-3 accent-[#0D9488] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#475569] mt-1">
              <span>6 months</span>
              <span>20 years</span>
            </div>
            {validation.errors.tenure && (
              <p className="text-xs text-red-600 mt-1" role="alert">{validation.errors.tenure}</p>
            )}
          </div>
        </div>

        {/* Right: Results & Donut Chart */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm space-y-6">
          {emiResult ? (
            <>
              <div className="rounded-2xl bg-[#F0FDFA] border border-[#14B8A6]/30 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    Estimated Monthly EMI
                  </span>
                  <div className="text-3xl sm:text-4xl font-bold text-[#0F172A] mt-1 tabular-nums">
                    {formatINR(emiResult.monthlyEmi)}
                    <span className="text-sm font-medium text-[#475569] ml-1">/ month</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiry("")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold py-3 px-5 text-sm transition-colors shrink-0"
                >
                  <span>Get Expert Assistance</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#E2E8F0] p-4">
                  <span className="text-xs font-medium text-[#475569]">Principal Loan Amount</span>
                  <div className="text-lg font-bold text-[#0F172A] mt-1 tabular-nums">
                    {formatINR(emiResult.principal)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] p-4">
                  <span className="text-xs font-medium text-[#475569]">Total Interest Payable</span>
                  <div className="text-lg font-bold text-[#0F766E] mt-1 tabular-nums">
                    {formatINR(emiResult.totalInterest)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] p-4">
                  <span className="text-xs font-medium text-[#475569]">Total Repayment Amount</span>
                  <div className="text-lg font-bold text-[#0F172A] mt-1 tabular-nums">
                    {formatINR(emiResult.totalRepayment)}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <EmiDonutChart
                  principal={emiResult.principal}
                  totalInterest={emiResult.totalInterest}
                  principalSharePct={emiResult.principalSharePct}
                  interestSharePct={emiResult.interestSharePct}
                />
              </div>

              <p className="flex items-start gap-2 text-xs text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3">
                <Info className="w-4 h-4 shrink-0 text-[#0D9488] mt-0.5" />
                <span>
                  EMI values are indicative estimates. Actual interest rates, repayment tenure, loan eligibility and terms depend on the lending institution and applicable scheme guidelines.
                </span>
              </p>
            </>
          ) : (
            <div className="py-12 text-center text-sm text-[#475569]">
              Please enter valid loan amount, interest rate, and tenure values to view your EMI estimate.
            </div>
          )}
        </div>
      </section>

      {/* Optional Business Information */}
      <section aria-label="Business Profile for Scheme Matching" className="mt-10 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Optional Business Information
          </h2>
          <p className="text-sm text-[#475569] mt-0.5">
            Share a few details to improve government scheme recommendation accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="emi-business-category" className="block text-sm font-medium text-[#0F172A] mb-1">
              Business Category
            </label>
            <select
              id="emi-business-category"
              value={businessCategory}
              onChange={(e) => setBusinessCategory(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
            >
              <option value="">Any / Not selected</option>
              {BUSINESS_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="emi-business-stage" className="block text-sm font-medium text-[#0F172A] mb-1">
              Business Stage
            </label>
            <select
              id="emi-business-stage"
              value={businessStage}
              onChange={(e) => setBusinessStage(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
            >
              <option value="">Any / Not selected</option>
              {BUSINESS_STAGES.map((stage) => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="emi-applicant-category" className="block text-sm font-medium text-[#0F172A] mb-1">
              Applicant Category
            </label>
            <select
              id="emi-applicant-category"
              value={applicantCategory}
              onChange={(e) => setApplicantCategory(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
            >
              <option value="">Any / Not selected</option>
              {APPLICANT_CATEGORIES.map((app) => (
                <option key={app} value={app}>{app}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Recommended Government Schemes */}
      <section aria-label="Recommended Government Schemes" className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rule-Based Scheme Matching</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0F172A]">
              Potentially Relevant Government Schemes
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Loans, credit guarantees, subsidies, and grants are clearly distinguished. Final eligibility depends on official guidelines and lender appraisal.
            </p>
          </div>
        </div>

        {recommendedSchemes.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-3">
            <p className="text-base font-semibold text-[#0F172A]">
              No exact scheme match found for the selected combination.
            </p>
            <p className="text-sm text-[#475569]">
              Our advisory team can still evaluate state-level subsidies and lender programs tailored to your business.
            </p>
            <button
              type="button"
              onClick={() => openEnquiry("")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold py-2.5 px-5 text-sm transition-colors"
            >
              <span>Get Expert Assistance</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedSchemes.map((scheme) => (
              <article
                key={scheme.schemeCode}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-[#14B8A6]/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${getAssistanceBadgeClass(scheme.assistanceType)}`}>
                      {scheme.assistanceType}
                    </span>
                    <span className="text-[11px] font-medium text-[#475569]">
                      {scheme.relevanceLabel === "Strong Match" ? (
                        <span className="inline-flex items-center gap-1 text-[#0F766E] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Strong Match
                        </span>
                      ) : (
                        "Verify Eligibility"
                      )}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                    {scheme.schemeName}
                  </h3>

                  <p className="text-xs font-medium text-[#0F766E] bg-[#F0FDFA] rounded-lg p-2.5 border border-[#14B8A6]/20">
                    {scheme.maxBenefitDisplay}
                  </p>

                  <div className="text-xs text-[#475569] space-y-1.5">
                    <p>
                      <strong className="text-[#0F172A]">Why it may be relevant:</strong> {scheme.whyRelevant}
                    </p>
                    <p>
                      <strong className="text-[#0F172A]">Eligibility overview:</strong> {scheme.eligibilitySummary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-[#E2E8F0]">
                  <Link
                    to={scheme.explorePath}
                    onClick={() => trackEmiEvent("scheme_clicked", { scheme_code: scheme.schemeCode })}
                    className="flex-1 text-center rounded-xl border border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0F766E] py-2 px-3 text-xs font-semibold text-[#0F172A] transition-colors"
                  >
                    Explore Scheme
                  </Link>
                  <Link
                    to={scheme.checkEligibilityPath}
                    onClick={() => trackEmiEvent("check_eligibility_clicked", { scheme_code: scheme.schemeCode })}
                    className="flex-1 text-center rounded-xl bg-[#0D9488] hover:bg-[#0F766E] py-2 px-3 text-xs font-semibold text-white transition-colors"
                  >
                    Check Eligibility
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Lead Capture CTA */}
      <section className="mt-12 rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#14B8A6]">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Expert Consultation</span>
          </div>
          <h2 className="text-2xl font-bold">Need help choosing the right financing option?</h2>
          <p className="text-sm text-slate-300">
            Submit your EMI estimate and contact details to get personalized guidance from an ArthoVista advisor on eligible schemes, documentation, and lender readiness.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEnquiry("")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#14B8A6] text-white font-semibold py-3 px-6 text-sm transition-colors shrink-0 w-full md:w-auto"
        >
          <span>Get Expert Assistance</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Enquiry + Twilio OTP Modal */}
      {emiResult && (
        <EmiEnquiryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          emiResult={emiResult}
          businessInfo={{ businessCategory, businessStage, applicantCategory }}
          recommendedSchemes={recommendedSchemes}
          defaultPreferredScheme={preferredScheme}
        />
      )}
    </div>
  );
}
