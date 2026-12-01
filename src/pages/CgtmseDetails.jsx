import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  Landmark,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";

const API_URL = "/api/contact";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Collateral-free support",
    description:
      "Eligible credit facilities may receive collateral-free support, subject to scheme rules and lender conditions.",
  },
  {
    icon: Building2,
    title: "For eligible businesses",
    description:
      "New and existing micro and small enterprises may be considered under the applicable scheme guidelines.",
  },
  {
    icon: Landmark,
    title: "Credit guarantee for lenders",
    description:
      "The scheme provides guarantee support to participating lending institutions for eligible credit facilities.",
  },
];

const steps = [
  "Submit your enquiry.",
  "Discuss eligibility and funding requirements.",
  "Connect with a participating lending institution.",
];

const faqs = [
  {
    question: "What is CGTMSE?",
    answer:
      "CGTMSE is a credit guarantee scheme that supports eligible credit facilities extended to micro and small enterprises by participating lending institutions.",
  },
  {
    question: "Is collateral required?",
    answer:
      "Eligible facilities may be considered without collateral or third-party guarantee under the scheme. The lender assesses each application and its applicable conditions.",
  },
  {
    question: "Who can apply?",
    answer:
      "Eligible micro and small enterprises may approach a participating lender. The business and proposed credit facility must meet current scheme and lender requirements.",
  },
  {
    question: "Does CGTMSE directly provide loans?",
    answer:
      "No. A participating lending institution provides and assesses the loan. CGTMSE provides eligible guarantee support to that institution; it does not assure approval.",
  },
];

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/15";

function isValidIndianMobile(value) {
  const compactNumber = value.trim().replace(/[\s()-]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(compactNumber);
}

export default function CgtmseDetails() {
  useDocumentMetadata(
    "CGTMSE Scheme | ArthoVista",
    "Understand CGTMSE credit guarantee support for eligible micro and small enterprises and send an enquiry to ArthoVista."
  );

  const [formData, setFormData] = useState({
    phone: "",
    name: "",
    businessName: "",
    email: "",
    loanAmount: "",
    businessType: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback("");

    if (!isValidIndianMobile(formData.phone)) {
      setStatus("error");
      setFeedback("Enter a valid 10-digit Indian mobile number, optionally with +91.");
      return;
    }

    setStatus("loading");
    const enquiryDetails = [
      `Business name: ${formData.businessName.trim() || "Not provided"}`,
      `Required loan amount: ${formData.loanAmount.trim() || "Not provided"}`,
      `Business type: ${formData.businessType || "Not provided"}`,
      `Message: ${formData.message.trim() || "Not provided"}`,
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim() || "Not provided",
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "CGTMSE",
          message: enquiryDetails,
          source: "cgtmse-scheme-page",
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "We couldn't send your enquiry. Please try again.");
      }

      setStatus("success");
      setFeedback(data.message || "Your enquiry was received.");
      setFormData({
        phone: "",
        name: "",
        businessName: "",
        email: "",
        loanAmount: "",
        businessType: "",
        message: "",
      });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "We couldn't send your enquiry. Please try again."
      );
    }
  };

  return (
    <div>
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-br from-teal-50 via-white to-blue-50 px-6 py-12 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-teal-300/25 blur-3xl" />
          <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute right-[38%] top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full border border-teal-900/5 lg:block" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/government-schemes"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-teal-700"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-teal-800 shadow-sm sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                CGTMSE Credit Guarantee Scheme
              </span>
              <h1
                aria-label="Grow Your Business. Not Your Collateral."
                className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,6.5vw,4.75rem)] font-black leading-[1.06] tracking-tight text-slate-950"
              >
                Grow Your Business.
                <span className="block text-[var(--primary)]">Not Your Collateral.</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                Get access to eligible business credit without collateral
                security or third-party guarantees through the CGTMSE scheme.
              </p>

              <div className="mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-teal-100 bg-white/85 px-4 py-3 shadow-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <ShieldCheck size={19} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-slate-800">No Collateral Security</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white/85 px-4 py-3 shadow-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Landmark size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      Credit Facilities Up to
                    </span>
                    <span className="block font-display text-lg font-black text-teal-800">
                      ₹10 Cr
                    </span>
                  </span>
                </div>
              </div>

              <a
                href="#enquiry"
                className="btn-3d mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-700 to-teal-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-teal-800/20 hover:from-teal-800 hover:to-teal-700 sm:w-auto sm:text-base"
              >
                Check Your Eligibility
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-slate-500">
                Share your details and our team will help you understand your
                eligibility.
              </p>
              <p className="mt-2 max-w-lg text-[11px] leading-relaxed text-slate-500">
                Eligibility, credit appraisal and sanction depend on the
                participating lender and applicable scheme conditions.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-teal-400/20 via-blue-300/10 to-amber-300/20 blur-xl" aria-hidden="true" />
              <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-br from-[#0d172e] via-[#10334a] to-[#0f766e] p-6 text-white shadow-2xl shadow-teal-950/25 sm:p-9">
                <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-2 -top-10 h-48 w-48 rounded-full border border-white/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-teal-300/10 blur-2xl" aria-hidden="true" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200/20 bg-emerald-300/15 text-emerald-200 shadow-lg shadow-emerald-950/15">
                        <ShieldCheck size={26} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-teal-100 sm:text-sm">
                        CGTMSE Support
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-white/55">
                      Eligible facilities
                    </span>
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-teal-100/80 sm:mt-9">
                    Credit facilities up to
                  </p>
                  <p className="mt-2 font-display text-[clamp(3.75rem,11vw,6.75rem)] font-black leading-[0.9] tracking-[-0.06em] text-white drop-shadow-lg">
                    ₹10
                    <span className="mt-1 block text-[0.48em] tracking-[0.16em] text-teal-200">
                      CRORE
                    </span>
                  </p>

                  <h2 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                    Eligible Credit Facilities
                  </h2>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-300/30 bg-emerald-300/10 px-3.5 py-2 text-xs font-extrabold tracking-[0.12em] text-emerald-100 sm:text-sm">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    WITHOUT COLLATERAL
                  </div>
                  <p className="mt-5 max-w-md text-xs leading-6 text-slate-200/80 sm:text-sm">
                    For eligible Micro and Small Enterprises under CGTMSE,
                    subject to scheme and lender conditions.
                  </p>

                  <div className="mt-6 flex items-start gap-3 border-t border-white/15 pt-5">
                    <Landmark
                      size={17}
                      className="mt-0.5 shrink-0 text-teal-200"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] leading-relaxed text-white/65">
                      CGTMSE provides credit guarantee support to participating
                      lenders; it does not directly provide loans or assure
                      sanction.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <span className="eyebrow">Key Benefits</span>
            <h2 className="section-title mt-2">Understand the support</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              A straightforward overview of how credit guarantee support can
              work for eligible businesses.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon size={21} aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-teal-700">
                  0{index + 1}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <span className="eyebrow">How It Works</span>
            <h2 className="section-title mt-2">Three clear next steps</h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-700 font-display text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-1.5 text-sm font-semibold leading-relaxed text-slate-800">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="eyebrow">Enquiry</span>
            <h2 className="section-title mt-2">Let’s discuss your requirements</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your mobile number and our team can help you understand
              possible next steps. Other details are optional.
            </p>
            <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50/70 p-5">
              <p className="text-sm font-semibold leading-relaxed text-slate-800">
                Enquiries are subject to review. A lending institution makes
                the final credit decision; approval or funding is not assured.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8">
            {status === "success" ? (
              <div
                className="flex min-h-72 flex-col items-center justify-center text-center"
                role="status"
                aria-live="polite"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 size={30} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                  Enquiry received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                  {feedback}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                  }}
                  className="mt-5 text-sm font-bold text-teal-700 underline underline-offset-4"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    CGTMSE enquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-rose-600">*</span> Required
                    · Other fields optional
                  </p>
                </div>

                {status === "error" && (
                  <div
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    role="alert"
                  >
                    <AlertCircle
                      size={17}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cgtmse-phone"
                      className="mb-1.5 block text-sm font-bold text-slate-800"
                    >
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="cgtmse-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={updateField("phone")}
                      placeholder="+91 98765 43210"
                      aria-describedby="cgtmse-phone-help"
                      className={inputClassName}
                    />
                    <p id="cgtmse-phone-help" className="mt-1.5 text-xs text-slate-500">
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="cgtmse-name" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Full Name <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgtmse-name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={updateField("name")}
                      placeholder="Your name"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="cgtmse-business" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business Name <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgtmse-business"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={updateField("businessName")}
                      placeholder="Business or enterprise"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="cgtmse-email" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Email Address <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgtmse-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      placeholder="you@business.com"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="cgtmse-loan-amount" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Required Loan Amount <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgtmse-loan-amount"
                      type="text"
                      inputMode="decimal"
                      value={formData.loanAmount}
                      onChange={updateField("loanAmount")}
                      placeholder="e.g. ₹10,00,000"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="cgtmse-business-type" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business Type <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="cgtmse-business-type"
                      value={formData.businessType}
                      onChange={updateField("businessType")}
                      className={inputClassName}
                    >
                      <option value="">Select a business type</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Services">Services</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="cgtmse-message" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Message <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="cgtmse-message"
                      rows={4}
                      value={formData.message}
                      onChange={updateField("message")}
                      placeholder="Briefly tell us about your funding requirements."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-3d flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                      Sending enquiry…
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs leading-relaxed text-slate-500">
                  We’ll use your details to respond to this enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white/70 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="eyebrow">Quick Answers</span>
            <h2 className="section-title mt-2">CGTMSE FAQs</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-teal-700 transition group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 pr-7 text-sm leading-relaxed text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/government-schemes"
              className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 transition hover:text-teal-900"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Explore other schemes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
