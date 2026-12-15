import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  FileCheck2,
  Landmark,
  LoaderCircle,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam, clearEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import useFormTracking from "../hooks/useFormTracking";
import {
  createPageStructuredData,
  createSchemeWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";
// import SchemeGuideSection from "../components/SchemeGuideSection";
// import { schemeSeoGuides } from "../data/schemeSeoGuides";
import { getSchemeContactFieldError as getFieldError } from "../utils/validation";
import { useMobileVerification } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "../components/MobileVerifyStatus";

const API_URL = "/api/contact";
const SEO_PAGE = publicSeoPages.cgss;
const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";

function useCardTilt() {
  const cardRef = useRef(null);
  const frameRef = useRef(null);

  const scheduleStyles = (styles) => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = window.requestAnimationFrame(() => {
      const card = cardRef.current;
      if (card) {
        Object.entries(styles).forEach(([property, value]) => {
          card.style.setProperty(property, value);
        });
      }
      frameRef.current = null;
    });
  };

  const canTilt = (event) =>
    event.pointerType === "mouse" &&
    !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const onPointerEnter = (event) => {
    if (canTilt(event)) cardRef.current?.style.setProperty("--card-elevation", "14px");
  };

  const onPointerMove = (event) => {
    if (!canTilt(event)) return;

    const card = cardRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

    scheduleStyles({
      "--card-rotate-x": `${(0.5 - y) * 7}deg`,
      "--card-rotate-y": `${(x - 0.5) * 7}deg`,
      "--card-elevation": "14px",
    });
  };

  const onPointerLeave = () =>
    scheduleStyles({
      "--card-rotate-x": "0deg",
      "--card-rotate-y": "0deg",
      "--card-elevation": "0px",
    });

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    },
    []
  );

  return {
    ref: cardRef,
    onPointerEnter,
    onPointerMove,
    onPointerLeave,
  };
}

const benefits = [
  {
    icon: ShieldCheck,
    title: "Collateral-free debt support",
    description:
      "CGSS is designed to enable eligible DPIIT-recognised startups to access debt without collateral, subject to scheme terms and lender appraisal.",
  },
  {
    icon: CircleDollarSign,
    title: "Guarantee cover up to ₹20 crore",
    description:
      "Eligible debt facilities may receive guarantee cover up to the revised per-borrower ceiling through participating Member Institutions.",
  },
  {
    icon: Banknote,
    title: "Multiple debt instruments",
    description:
      "Eligible support can include term loans, working capital, venture debt and other debt obligations permitted by the scheme.",
  },
  {
    icon: Landmark,
    title: "Participating institutions",
    description:
      "Eligible banks, financial institutions, NBFCs and SEBI-registered AIFs can extend credit and seek guarantee cover.",
  },
];

const eligibilityCriteria = [
  {
    icon: BadgeCheck,
    title: "DPIIT-recognised startup",
    description:
      "The borrower must be recognised as a startup by DPIIT under the applicable notification.",
  },
  {
    icon: FileCheck2,
    title: "Meets credit conditions",
    description:
      "The startup should not be in default or classified as an NPA under RBI guidelines when assessed.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Certified by a Member Institution",
    description:
      "The lending or investing institution verifies scheme eligibility and evaluates the proposal before seeking cover.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Check startup eligibility",
    description:
      "Confirm DPIIT recognition and review the current scheme requirements for your startup and facility.",
  },
  {
    number: "02",
    title: "Approach a Member Institution",
    description:
      "Discuss your debt requirement with an eligible bank, financial institution, NBFC or venture debt provider.",
  },
  {
    number: "03",
    title: "Lender assesses and applies",
    description:
      "The institution appraises the proposal and, if eligible, seeks CGSS guarantee cover. Sanction remains its decision.",
  },
];

const faqs = [
  {
    question: "What is the Credit Guarantee Scheme for Startups (CGSS)?",
    answer:
      "CGSS supports debt financing for eligible DPIIT-recognised startups by providing guarantee cover to participating Member Institutions. The scheme is intended to enable collateral-free debt funding; it does not lend directly to startups.",
  },
  {
    question: "Does CGSS provide funding up to ₹20 crore directly to a startup?",
    answer:
      "No. ₹20 crore is the maximum debt amount per borrower eligible for guarantee cover under the revised framework, not a guaranteed loan or a direct payment. The Member Institution decides whether to lend and on what terms.",
  },
  {
    question: "Is the CGSS loan collateral-free?",
    answer:
      "CGSS is designed to facilitate collateral-free debt funding for eligible startups. The startup must meet scheme requirements, and the participating institution still evaluates creditworthiness, viability and applicable loan terms.",
  },
  {
    question: "What percentage of a loan is covered by the guarantee?",
    answer:
      "For transaction-based cover, the scheme provides 85% of the amount in default for loan amounts up to ₹10 crore and 75% for loan amounts above ₹10 crore, subject to a maximum guarantee cover of ₹20 crore per borrower. Umbrella-based cover follows separate scheme limits.",
  },
  {
    question: "Who can apply for CGSS?",
    answer:
      "DPIIT-recognised startups that meet the scheme's credit and eligibility requirements may approach an eligible Member Institution. The institution certifies eligibility and applies for guarantee cover.",
  },
  {
    question: "How do startups apply?",
    answer:
      "Startups can apply online through the Jan Samarth portal or approach a participating Member Institution directly. The lender or investing institution processes the credit application and guarantee request.",
  },
];

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

const initialFormData = {
  name: "",
  phone: "",
  email: "",
  startupName: "",
  loanAmount: "",
  facilityType: "",
  message: "",
};

export default function CgssDetails() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const submitLockRef = useRef(false);
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const heroTilt = useCardTilt();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "cgss_enquiry_form",
      formName: "cgss_scheme_enquiry",
      serviceName: "CGSS Scheme Enquiry",
    });

  useDocumentMetadata(SEO_PAGE.title, SEO_PAGE.description, {
    canonical: SEO_PAGE.canonical,
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
    heroImage: SEO_PAGE.heroImage,
  });

  useEffect(() => {
    const enquirySection = document.getElementById("enquiry");
    if (!enquirySection) return;

    const updateEnquiryVisibility = () => {
      const bounds = enquirySection.getBoundingClientRect();
      setIsEnquiryVisible(
        bounds.top < window.innerHeight && bounds.bottom > 0
      );
    };

    updateEnquiryVisibility();
    if (typeof IntersectionObserver === "undefined") {
      window.addEventListener("scroll", updateEnquiryVisibility, {
        passive: true,
      });
      window.addEventListener("resize", updateEnquiryVisibility);
      return () => {
        window.removeEventListener("scroll", updateEnquiryVisibility);
        window.removeEventListener("resize", updateEnquiryVisibility);
      };
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsEnquiryVisible(entry.isIntersecting);
    });
    observer.observe(enquirySection);
    return () => observer.disconnect();
  }, []);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    trackFieldInteraction(field, value);
    setFormData((current) => ({ ...current, [field]: value }));
    if (field === "phone" && verifyStatus !== "idle") resetVerification();
    setErrors((current) =>
      current[field]
        ? { ...current, [field]: getFieldError(field, value) }
        : current
    );
    if (status !== "loading") {
      setFeedback("");
      setStatus((current) => (current === "error" ? "idle" : current));
    }
  };

  const validateField = (field) => {
    setErrors((current) => ({
      ...current,
      [field]: getFieldError(field, formData[field]),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLockRef.current) return;

    const nextErrors = {
      name: getFieldError("name", formData.name),
      phone: getFieldError("phone", formData.phone),
      email: getFieldError("email", formData.email),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      setStatus("error");
      setFeedback("Please review the highlighted fields.");
      return;
    }
    if (verifyStatus === "checking") {
      setStatus("error");
      setFeedback("Please wait while we verify your mobile number.");
      return;
    }
    if (verifyStatus === "failed") {
      setStatus("error");
      setFeedback(verifyMessage || "Your mobile number could not be verified. Please use an active Indian number.");
      return;
    }

    submitLockRef.current = true;
    setStatus("loading");
    setFeedback("");

    const enquiryDetails = [
      `Startup name: ${formData.startupName.trim() || "Not provided"}`,
      `Required loan amount: ${formData.loanAmount.trim() || "Not provided"}`,
      `Facility type: ${formData.facilityType.trim() || "Not provided"}`,
      `Message: ${formData.message.trim() || "Not provided"}`,
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "CGSS Scheme Enquiry",
          message: enquiryDetails,
          source: "cgss-scheme-page",
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "We couldn't send your enquiry. Please try again."
        );
      }

      setStatus("success");
      setEnquirySuccessParam();
      setFeedback(data.message || "Your enquiry was received.");
      trackFormSubmit();
      resetFormTracking();
      setFormData(initialFormData);
      setErrors({ name: "", phone: "", email: "" });
      resetVerification();
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "We couldn't send your enquiry. Please try again."
      );
    } finally {
      submitLockRef.current = false;
    }
  };

  return (
    <div className="bg-[#F5F3EB] text-slate-800">
      <script type="application/ld+json">
        {JSON.stringify(
          createPageStructuredData(
            pageSchema,
            faqs.map(({ question, answer }) => ({ question, answer }))
          )
        )}
      </script>

      <section className="relative isolate overflow-hidden border-b border-navy/20 bg-navy px-6 pb-14 pt-6 text-white sm:pb-16 sm:pt-8 lg:pb-20 lg:pt-10">
        <img
          src="/cgss_bg.webp"
          alt={SEO_PAGE.imageAlt}
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(120deg, rgba(6, 11, 24, 0.84), rgba(21, 23, 28, 0.72), rgba(21, 22, 27, 0.78))",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full border border-orange-300/20"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/scheme"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                Credit Guarantee Scheme for Startups
              </span>
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.06] tracking-tight text-white">
                CGSS Scheme: Collateral-Free Debt for{" "}
                <span className="highlight">DPIIT-Recognised Startups</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                Explore the Credit Guarantee Scheme for Startups (CGSS), which
                helps eligible startups access debt through participating
                Member Institutions.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-950/30 transition hover:-translate-y-0.5 hover:from-green-700 hover:to-green-600"
                >
                  Check Your Startup Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#benefits"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Explore CGSS Benefits
                </a>
              </div>
              <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/65">
                The guarantee supports a lender's eligible credit facility; it
                is not a direct loan or a guarantee of sanction.
              </p>
            </div>

            <div
              ref={heroTilt.ref}
              onPointerEnter={heroTilt.onPointerEnter}
              onPointerMove={heroTilt.onPointerMove}
              onPointerLeave={heroTilt.onPointerLeave}
              className="group relative [perspective:1200px]"
            >
              <aside
                style={{
                  transform:
                    "rotateX(var(--card-rotate-x, 0deg)) rotateY(var(--card-rotate-y, 0deg)) translateZ(var(--card-elevation, 0px))",
                  transformStyle: "preserve-3d",
                }}
                className="relative isolate overflow-hidden rounded-3xl border border-white/15 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-6 text-white shadow-[0_30px_70px_-24px_rgba(6,11,24,0.85),0_12px_30px_-16px_rgba(34,197,94,0.35)] transition-transform duration-200 ease-out motion-reduce:transition-none sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="relative z-10"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-green-100">
                    <Rocket size={14} aria-hidden="true" />
                    Startup Credit Guarantee
                  </span>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.17em] text-green-100">
                    Maximum debt eligible for guarantee cover
                  </p>
                  <p className="mt-1 font-display text-6xl font-black tracking-tight sm:text-7xl">
                    ₹20 Cr
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-white/15 pt-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-200">
                      <ShieldCheck size={23} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        Collateral-free debt support
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/65">
                        For eligible startups through Member Institutions
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-white/60">
                    ₹20 crore is the per-borrower ceiling for debt eligible for
                    guarantee cover—not a guaranteed loan amount or direct
                    payment. Lenders assess and sanction credit.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 max-w-2xl">
            <span className="eyebrow">Key Benefits</span>
            <h2 className="section-title mt-2">Understand <span className="highlight">CGSS support</span></h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              CGSS is designed to help eligible startups access debt by
              providing guarantee cover to participating lenders.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-navy">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            The guarantee is provided to eligible Member Institutions, not
            directly to the startup. Collateral-free credit and all loan terms
            remain subject to scheme conditions and lender assessment.
          </p>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 max-w-2xl">
            <span className="eyebrow">Eligibility</span>
            <h2 className="section-title mt-2">Who may be eligible for <br /><span className="highlight">CGSS ?</span></h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              The startup and proposed debt facility must meet current scheme
              requirements, and the Member Institution certifies eligibility.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {eligibilityCriteria.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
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

      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-11 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-green-500">
              How to Get Started
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-white sm:text-4xl">
              From <span className="highlight">Startup Enquiry</span>  to <span className="highlight"> Lender Assessment </span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
              Start with an eligible Member Institution. The institution
              evaluates the proposal and requests guarantee cover if it meets
              scheme conditions.
            </p>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {processSteps.map(({ number, title, description }) => (
              <li
                key={number}
                className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 shadow-lg backdrop-blur-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/15 font-display text-sm font-black text-green-100">
                  {number}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {description}
                </p>
              </li>
            ))}
          </ol>

        </div>
      </section>

      {/* <SchemeGuideSection guide={schemeSeoGuides.cgss} /> */}

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title mt-2">CGSS scheme FAQs</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `cgss-faq-answer-${index}`;

              return (
                <article
                  key={question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-slate-900 transition hover:text-navy sm:text-base"
                    >
                      {question}
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-green-700 transition-transform ${isOpen ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                        {answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="enquiry"
        className="scroll-mt-24 border-t border-slate-200 bg-[#F5F3EB] px-6 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="eyebrow">CGSS Enquiry</span>
            <h2 className="section-title mt-2">Exploring <span className="highlight">CGSS</span> options</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your requirements and our team can help you understand
              scheme fit, information requirements and next steps.
            </p>

          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8">
            {status === "success" ? (
              <div
                className="flex min-h-72 flex-col items-center justify-center text-center"
                role="status"
                aria-live="polite"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-700">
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
                    clearEnquirySuccessParam();
                  }}
                  className="mt-5 text-sm font-bold text-navy underline underline-offset-4"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    CGSS Startup Enquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-rose-600">*</span> Name
                    and mobile required · Other fields optional
                  </p>
                </div>

                {status === "error" && (
                  <div
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    role="alert"
                  >
                    <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="cgss-phone" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="cgss-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={updateField("phone")}
                        onBlur={() => {
                          validateField("phone");
                          verifyMobile(formData.phone);
                        }}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby="cgss-phone-help cgss-phone-error"
                        className={`${inputClassName} pr-10 ${
                          verifyStatus === "verified"
                            ? "!border-emerald-400 bg-emerald-50/30"
                            : verifyStatus === "failed"
                            ? "!border-red-400 bg-red-50/30"
                            : ""
                        }`}
                      />
                      <MobileVerifyIcon status={verifyStatus} />
                    </div>
                    <MobileVerifyMessage status={verifyStatus} message={verifyMessage} />
                    <p id="cgss-phone-help" className="mt-1.5 text-xs text-slate-500">
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                    {errors.phone && (
                      <p id="cgss-phone-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cgss-name" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="cgss-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      onBlur={() => validateField("name")}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "cgss-name-error" : undefined}
                      className={inputClassName}
                    />
                    {errors.name && (
                      <p id="cgss-name-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cgss-email" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Email Address{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgss-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@startup.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "cgss-email-error" : undefined}
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p id="cgss-email-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cgss-startup" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Startup Name{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgss-startup"
                      type="text"
                      autoComplete="organization"
                      value={formData.startupName}
                      onChange={updateField("startupName")}
                      placeholder="Your startup"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="cgss-loan-amount" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Required Loan Amount{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgss-loan-amount"
                      type="text"
                      inputMode="decimal"
                      value={formData.loanAmount}
                      onChange={updateField("loanAmount")}
                      placeholder="e.g. ₹5 crore"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="cgss-facility-type" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Funding Requirement{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="cgss-facility-type"
                      type="text"
                      value={formData.facilityType}
                      onChange={updateField("facilityType")}
                      placeholder="e.g. term loan, working capital, venture debt"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="cgss-message" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Tell Us About Your Requirement{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="cgss-message"
                      rows={3}
                      value={formData.message}
                      onChange={updateField("message")}
                      placeholder="Share your startup stage or funding timeline."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-navy/15 transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                      Sending enquiry…
                    </>
                  ) : (
                    <>
                      Submit CGSS Enquiry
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

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
