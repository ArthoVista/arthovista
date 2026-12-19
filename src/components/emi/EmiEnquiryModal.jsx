import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, RefreshCw, Send, X } from "lucide-react";
import { formatINR } from "../../utils/emiCalculator";
import { isValidIndianMobile, useMobileVerification } from "../../hooks/useMobileVerification";
import { trackEmiEvent } from "../../utils/analytics";

export default function EmiEnquiryModal({
  isOpen,
  onClose,
  emiResult,
  businessInfo,
  recommendedSchemes,
  defaultPreferredScheme = "",
}) {
  const [step, setStep] = useState("form"); // "form" | "submitting" | "retry" | "success"
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [preferredScheme, setPreferredScheme] = useState(defaultPreferredScheme);
  const [consent, setConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [createdLeadId, setCreatedLeadId] = useState("");

  // Reuse existing Twilio Lookup v2 hook (phone validation & reachability, NOT OTP)
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();

  useEffect(() => {
    if (isOpen) {
      setPreferredScheme(defaultPreferredScheme);
    }
  }, [isOpen, defaultPreferredScheme]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setError("");
    if (step === "success") {
      setStep("form");
      setFullName("");
      setMobileNumber("");
      setEmail("");
      setBusinessName("");
      setConsent(false);
      setCreatedLeadId("");
      resetVerification();
    }
    onClose();
  };

  const validateForm = () => {
    if (!fullName.trim()) return "Please enter your full name.";
    if (!isValidIndianMobile(mobileNumber)) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!consent) {
      return "Please confirm consent to receive calls or messages from ArthoVista.";
    }
    return "";
  };

  const handleMobileBlur = async () => {
    if (!mobileNumber.trim() || !isValidIndianMobile(mobileNumber)) return;
    const res = await verifyMobile(mobileNumber);
    if (!res?.skipped) {
      trackEmiEvent("phone_lookup_checked", {
        lookup_ok: Boolean(res?.ok),
      });
    }
  };

  const submitEnquiry = async () => {
    const formError = validateForm();
    if (formError) {
      setError(formError);
      return;
    }

    // If Lookup already flagged the number as unreachable, stop early.
    if (verifyStatus === "failed") {
      setError(
        verifyMessage ||
          "This number appears to be unreachable. Please use an active Indian mobile number."
      );
      return;
    }

    setStep("submitting");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/emi-calculator/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          businessName: businessName.trim(),
          consent: true,
          requestedLoanAmount: emiResult.principal,
          interestRate: emiResult.annualRate,
          loanTenure: emiResult.tenure,
          tenureUnit: emiResult.tenureUnit,
          monthlyEmi: emiResult.monthlyEmi,
          totalInterestPayable: emiResult.totalInterest,
          totalRepaymentAmount: emiResult.totalRepayment,
          businessCategory: businessInfo.businessCategory,
          businessStage: businessInfo.businessStage,
          applicantCategory: businessInfo.applicantCategory,
          recommendedSchemes: recommendedSchemes.map((s) => ({
            schemeCode: s.schemeCode,
            schemeName: s.schemeName,
            assistanceType: s.assistanceType,
            maxBenefitDisplay: s.maxBenefitDisplay,
            matchScore: s.matchScore,
          })),
          preferredScheme,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.persisted) {
        if (res.status === 400 && data.phoneValidationStatus === "unreachable") {
          setError(data.message || "This number appears to be unreachable.");
          setStep("form");
          return;
        }
        setError(
          data.message ||
            "We could not save your enquiry right now due to a temporary issue. Please retry."
        );
        setStep("retry");
        return;
      }

      setCreatedLeadId(data.leadId || "");
      setStep("success");
      trackEmiEvent("emi_lead_submitted", {
        scheme_count: recommendedSchemes.length,
        has_preferred_scheme: Boolean(preferredScheme),
        lookup_status: data.phoneValidationStatus || "unavailable",
      });
    } catch {
      setError(
        "A network issue occurred while saving your enquiry. Please click Retry."
      );
      setStep("retry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emi-enquiry-modal-title"
    >
      <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-xl w-full max-w-lg max-h-[92vh] overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2 id="emi-enquiry-modal-title" className="text-lg font-bold text-[#0F172A]">
              Get Expert Assistance
            </h2>
            <p className="text-sm text-[#475569] mt-0.5">
              Loan Estimate: <strong className="text-[#0F766E]">{formatINR(emiResult?.principal)}</strong> • EMI{" "}
              <strong className="text-[#0F172A]">{formatINR(emiResult?.monthlyEmi)}/mo</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close enquiry modal"
            className="p-1.5 rounded-lg text-[#475569] hover:bg-[#F0FDFA] hover:text-[#0F766E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div
            className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            role="alert"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {step === "form" && (
          <form
            className="mt-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              submitEnquiry();
            }}
          >
            <div>
              <label htmlFor="emi-full-name" className="block text-sm font-medium text-[#0F172A] mb-1">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="emi-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
              />
            </div>

            <div>
              <label htmlFor="emi-mobile" className="block text-sm font-medium text-[#0F172A] mb-1">
                Mobile Number (India) <span className="text-red-600">*</span>
              </label>
              <input
                id="emi-mobile"
                type="tel"
                required
                value={mobileNumber}
                onChange={(e) => {
                  setMobileNumber(e.target.value);
                  if (verifyStatus !== "idle") resetVerification();
                }}
                onBlur={handleMobileBlur}
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
              />
              {verifyStatus === "checking" && (
                <p className="text-xs text-[#475569] mt-1 flex items-center gap-1.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0D9488]" />
                  <span>Checking mobile number format &amp; reachability...</span>
                </p>
              )}
              {verifyStatus === "verified" && verifyMessage && (
                <p className="text-xs text-[#0F766E] mt-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{verifyMessage}</span>
                </p>
              )}
              {verifyStatus === "failed" && verifyMessage && (
                <p className="text-xs text-red-600 mt-1 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{verifyMessage}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="emi-business-name" className="block text-sm font-medium text-[#0F172A] mb-1">
                  Business Name <span className="text-[#475569] font-normal">(Optional)</span>
                </label>
                <input
                  id="emi-business-name"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your company / firm"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
                />
              </div>
              <div>
                <label htmlFor="emi-email" className="block text-sm font-medium text-[#0F172A] mb-1">
                  Email <span className="text-[#475569] font-normal">(Optional)</span>
                </label>
                <input
                  id="emi-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
                />
              </div>
            </div>

            {recommendedSchemes.length > 0 && (
              <div>
                <label htmlFor="emi-preferred-scheme" className="block text-sm font-medium text-[#0F172A] mb-1">
                  Preferred Scheme <span className="text-[#475569] font-normal">(Optional)</span>
                </label>
                <select
                  id="emi-preferred-scheme"
                  value={preferredScheme}
                  onChange={(e) => setPreferredScheme(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0F172A] bg-white focus:border-[#0D9488] focus:ring-2 focus:ring-[#14B8A6]/30 outline-none"
                >
                  <option value="">Not sure — guide me</option>
                  {recommendedSchemes.map((s) => (
                    <option key={s.schemeCode} value={s.schemeName}>
                      {s.schemeName} ({s.assistanceType})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded border-[#E2E8F0] text-[#0D9488] focus:ring-[#14B8A6]"
              />
              <span>
                I consent to receive calls, SMS, or WhatsApp messages from ArthoVista regarding my loan estimate and government scheme guidance.
              </span>
            </label>

            <button
              type="submit"
              disabled={loading || verifyStatus === "checking"}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold py-3 px-4 text-sm transition-colors disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{loading ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
            </button>
          </form>
        )}

        {step === "submitting" && (
          <div className="py-10 text-center space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#0D9488] mx-auto" />
            <p className="text-sm font-medium text-[#0F172A]">
              Validating mobile number &amp; saving your enquiry to ArthoVista CRM...
            </p>
          </div>
        )}

        {step === "retry" && (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-[#475569]">
              Your details are preserved. Click Retry to save your enquiry to ArthoVista CRM.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="flex-1 rounded-xl border border-[#E2E8F0] py-3 px-4 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                Edit Details
              </button>
              <button
                type="button"
                onClick={submitEnquiry}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold py-3 px-4 text-sm transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry</span>
              </button>
            </div>
          </div>
        )}

        {step === "success" && (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#0D9488] mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-[#0F172A]">Enquiry Submitted Successfully</h3>
              <p className="text-sm text-[#475569] mt-1">
                Your loan estimate and enquiry details have been saved in our CRM.
                {createdLeadId ? ` Reference ID: ${createdLeadId}.` : ""} Our advisory team will reach out shortly.
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold py-2.5 px-6 text-sm transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
