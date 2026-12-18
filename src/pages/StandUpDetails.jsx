import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Landmark,
  LoaderCircle,
  ShieldCheck,
  UsersRound,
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
import { isValidIndianMobile } from "../utils/validation";
import { useMobileVerification } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "../components/MobileVerifyStatus";

const API_URL = "/api/contact";
const SEO_PAGE = publicSeoPages.standUp;
const PAGE_TITLE = SEO_PAGE.title;
const PAGE_DESCRIPTION = SEO_PAGE.description;
const CANONICAL_URL = SEO_PAGE.canonical;

const overview = [
  { icon: Banknote, title: "Loan amount", value: "₹10 Lakh – ₹1 Crore" },
  { icon: UsersRound, title: "Eligible applicants", value: "SC/ST and women entrepreneurs" },
  { icon: BriefcaseBusiness, title: "Business type", value: "Greenfield enterprises" },
  { icon: Clock3, title: "Repayment tenure", value: "Up to 7 years" },
];

const eligibility = [
  "SC/ST or women entrepreneurs above 18 years of age.",
  "The proposed business must be a new greenfield enterprise.",
  "Eligible sectors include manufacturing, services, trading and activities allied to agriculture.",
  "For non-individual enterprises, eligible SC/ST or women entrepreneurs must hold at least 51% of the shareholding and controlling stake.",
  "Applicants should not be in default to any bank or financial institution.",
];

const financialSupport = [
  {
    icon: Landmark,
    title: "Term loan or composite finance",
    description:
      "A lender may provide a term loan or a composite loan covering term loan and working capital.",
  },
  {
    icon: BadgeCheck,
    title: "Up to 85% of project cost",
    description:
      "Financing may cover up to 85% of eligible project cost, subject to scheme conditions and lender assessment.",
  },
  {
    icon: UsersRound,
    title: "Borrower contribution",
    description:
      "The borrower must contribute at least 10% of project cost. Margin money support may be available through eligible schemes.",
  },
  {
    icon: Clock3,
    title: "Repayment terms",
    description:
      "Repayment may extend up to 7 years, including a moratorium period of up to 18 months.",
  },
  {
    icon: ShieldCheck,
    title: "Credit guarantee framework",
    description:
      "Eligible loans may receive guarantee coverage under the applicable Credit Guarantee Fund Scheme.",
  },
];

const processSteps = [
  {
    icon: FileText,
    title: "Submit Your Enquiry",
    description: "Share your mobile number and basic business requirements.",
  },
  {
    icon: BadgeCheck,
    title: "Initial Eligibility Assessment",
    description: "Review basic eligibility and your proposed business requirements.",
  },
  {
    icon: BriefcaseBusiness,
    title: "DPR & Documentation",
    description: "Prepare a business plan and the required financial documents.",
  },
  {
    icon: Landmark,
    title: "Bank Application",
    description: "Submit your application to an eligible banking institution.",
  },
  {
    icon: CheckCircle2,
    title: "Bank Evaluation & Decision",
    description: "The bank evaluates the proposal and makes the lending decision.",
  },
];

const faqs = [
  {
    question: "What is the Stand-Up India Scheme?",
    answer:
      "It facilitates bank loans from ₹10 lakh to ₹1 crore for eligible SC/ST and women entrepreneurs establishing greenfield enterprises. The scheme has been continued through 31 March 2031.",
  },
  {
    question: "Who is eligible for the Stand-Up India Scheme?",
    answer:
      "Applicants must be over 18 and belong to the SC/ST category or be women entrepreneurs. They should not be in default to a bank or financial institution. Additional conditions apply to non-individual businesses.",
  },
  {
    question: "What is the minimum and maximum loan amount?",
    answer:
      "Eligible loans range from ₹10 lakh to ₹1 crore. The lending institution assesses the project and determines the amount and terms.",
  },
  {
    question: "Can I apply for a completely new business?",
    answer:
      "Yes. The scheme is for setting up a greenfield enterprise—a new venture in the chosen activity. A lender will determine whether a proposal meets the scheme requirements.",
  },
  {
    question: "Which business sectors are covered?",
    answer:
      "Eligible greenfield projects may be in manufacturing, services, trading or activities allied to agriculture.",
  },
  {
    question: "What is the repayment period?",
    answer:
      "Repayment may be scheduled for up to 7 years, including a moratorium period of up to 18 months, as assessed by the bank.",
  },
  {
    question: "Is collateral required under the scheme?",
    answer:
      "A loan may be secured by collateral or covered under the applicable credit guarantee framework, subject to the bank’s assessment and scheme rules.",
  },
  {
    question: "Can an existing business owner apply for another greenfield enterprise?",
    answer:
      "The proposal must be for a greenfield enterprise, not expansion of an existing business. The bank determines whether the applicant and new proposal meet current scheme conditions.",
  },
];

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

function getFieldError(field, value) {
  if (field === "phone" && !isValidIndianMobile(value)) {
    return "Enter a valid 10-digit Indian mobile number.";
  }
  if (
    field === "email" &&
    value.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  ) {
    return "Enter a valid email address.";
  }
  return "";
}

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

  const handlePointerEnter = (event) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    cardRef.current?.style.setProperty("--card-elevation", "14px");
  };

  const handlePointerMove = (event) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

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

  const handlePointerLeave = () => {
    scheduleStyles({
      "--card-rotate-x": "0deg",
      "--card-rotate-y": "0deg",
      "--card-elevation": "0px",
    });
  };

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
    onPointerEnter: handlePointerEnter,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
  };
}

function StandUpTimeline() {
  const timelineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      const revealFrame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(revealFrame);
    }
    const timeline = timelineRef.current;
    if (!timeline) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(timeline);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={timelineRef}
      aria-labelledby="stand-up-journey-title"
      className="relative isolate overflow-hidden border-y border-navy-mid bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 sm:py-20"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-36 h-96 w-96 rounded-full bg-green-200/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-green-500 sm:text-sm">
            <span className="h-0.5 w-6 rounded-full bg-green-500" aria-hidden="true" />
            How It Works
          </span>
          <h2
            id="stand-up-journey-title"
            className="mt-2 font-display text-[clamp(28px,4vw,44px)] font-black leading-[1.15] tracking-[-0.5px] text-white"
          >
            Your Journey to Business Funding
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
            Understand the steps from enquiry to a bank’s lending decision.
          </p>
        </div>

        <div className="relative">
          <span
            className="pointer-events-none absolute bottom-8 left-8 top-8 z-0 w-px bg-green-50/25 lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:top-10 lg:h-0.5 lg:w-auto"
            aria-hidden="true"
          >
            <span
              className={`block h-full w-full origin-top bg-gradient-to-b from-green-200 via-green-200 to-green-200 transition-transform duration-1000 ease-out motion-reduce:scale-y-100 motion-reduce:scale-x-100 lg:origin-left ${isVisible
                ? "scale-y-100 lg:scale-x-100"
                : "scale-y-0 lg:scale-y-100 lg:scale-x-0"
                }`}
            />
          </span>
          <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-0">
            {processSteps.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className={`group relative z-10 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:flex lg:flex-col lg:items-center lg:gap-0 ${isVisible
                  ? "translate-x-0 translate-y-0 opacity-100"
                  : "translate-x-4 opacity-0 lg:translate-x-0 lg:translate-y-5"
                  }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <span
                  className={`relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/70 bg-gradient-to-br from-white to-green-100 text-navy-mid transition-all duration-500 group-hover:scale-105 motion-reduce:transition-none lg:h-20 lg:w-20 ${isVisible
                    ? "shadow-[0_0_0_8px_rgba(34,197,94,0.12),0_0_28px_rgba(34,197,94,0.24)]"
                    : "shadow-lg shadow-navy/20"
                    }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  aria-hidden="true"
                >
                  <Icon
                    size={22}
                    strokeWidth={2}
                    className="mb-0.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-5deg] group-hover:scale-110 motion-reduce:transition-none"
                  />
                  <span className="text-[10px] font-black leading-none tracking-[0.12em]">
                    0{index + 1}
                  </span>
                </span>
                <article className="rounded-2xl border border-white/60 bg-white/[0.97] p-5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.7)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_24px_48px_-20px_rgba(15,23,42,0.75)] motion-reduce:transition-none sm:p-6 lg:mt-8 lg:w-[calc(100%-1rem)] lg:flex-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy">
                    Step 0{index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900 sm:text-lg">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function StandUpDetails() {
  useDocumentMetadata(PAGE_TITLE, PAGE_DESCRIPTION, {
    canonical: CANONICAL_URL,
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
    heroImage: SEO_PAGE.heroImage,
  });

  const heroTilt = useCardTilt();
  const heroSectionRef = useRef(null);
  const submitLockRef = useRef(false);
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "stand_up_enquiry_form",
      formName: "stand_up_scheme_enquiry",
      serviceName: "Stand-Up India",
    });
  const [formData, setFormData] = useState({
    phone: "",
    name: "",
    email: "",
    businessName: "",
    sector: "",
    loanRequirement: "",
  });
  const [errors, setErrors] = useState({ phone: "", email: "" });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const [openFaq, setOpenFaq] = useState(-1);
  const [isOverviewVisible, setIsOverviewVisible] = useState(false);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const [isHeroSectionVisible, setIsHeroSectionVisible] = useState(
    typeof IntersectionObserver !== "undefined"
  );

  useEffect(() => {
    const overviewSection = document.getElementById("overview");
    if (!overviewSection || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsOverviewVisible(entry.isIntersecting);
    });
    observer.observe(overviewSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const enquirySection = document.getElementById("enquiry");
    if (!enquirySection || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsEnquiryVisible(entry.isIntersecting);
    });
    observer.observe(enquirySection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const heroSection = heroSectionRef.current;
    if (!heroSection || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroSectionVisible(entry.isIntersecting);
    });
    observer.observe(heroSection);
    return () => observer.disconnect();
  }, []);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    trackFieldInteraction(field, value);
    setFormData((current) => ({ ...current, [field]: value }));
    if (field === "phone" && verifyStatus !== "idle") resetVerification();
    if (field === "phone" || field === "email") {
      setErrors((current) => ({ ...current, [field]: getFieldError(field, value) }));
    }
    setStatus((current) => (current === "error" ? "idle" : current));
    setFeedback("");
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
      `Business name: ${formData.businessName.trim() || "Not provided"}`,
      `Business sector: ${formData.sector || "Not provided"}`,
      `Estimated loan requirement: ${formData.loanRequirement || "Not provided"}`,
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim() || "Stand-Up India Enquiry",
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "Stand-Up India",
          message: enquiryDetails,
          source: "stand-up-india-scheme-page",
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "We couldn't send your enquiry. Please try again.");
      }

      setStatus("success");
      setEnquirySuccessParam();
      setFeedback(data.message || "Your enquiry was received.");
      trackFormSubmit();
      resetFormTracking();
      setFormData({
        phone: "",
        name: "",
        email: "",
        businessName: "",
        sector: "",
        loanRequirement: "",
      });
      setErrors({ phone: "", email: "" });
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
    <div>
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, faqs))}
      </script>

      <section
        ref={heroSectionRef}
        className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-900 px-6 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[380px] sm:h-[460px] lg:inset-0 lg:h-full">
          <img
            src="/standup_bg.webp"
            srcSet="/standup_bg-sm.webp 900w, /standup_bg.webp 1440w"
            sizes="100vw"
            alt={SEO_PAGE.imageAlt}
            width={1440}
            height={960}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_32%] lg:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(10, 10, 10, 0.64), rgba(28, 28, 32, 0.48), rgba(45, 45, 50, 0.25))",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-900 via-slate-900/75 to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(187,247,208,0.2),transparent)]" />
          <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(220,252,231,0.2),transparent)]" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/scheme"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-navy"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-navy-mid shadow-sm sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                Government Business Loan Scheme
              </span>
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-black leading-[1.06] tracking-tight text-orange-500">
                <span className="text-white">Stand-Up India Scheme</span> for Women &amp; SC/ST Entrepreneurs
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white sm:text-base sm:leading-8">
                Empowering SC/ST and{" "}
                <strong className="bg-white/70 font-bold text-navy">women entrepreneurs</strong>{" "}
                with financial assistance to establish new greenfield businesses.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="btn-3d inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-navy/25 transition hover:from-green-700 hover:to-green-600"
                >
                  Check Your Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#overview"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-green-300 hover:bg-white hover:text-navy-mid"
                >
                  Explore Scheme Details
                </a>
              </div>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-white">
                The scheme has been continued through 31 March 2031. Loan
                terms remain subject to eligibility and bank appraisal.
              </p>
            </div>

            <div
              ref={heroTilt.ref}
              onPointerEnter={heroTilt.onPointerEnter}
              onPointerMove={heroTilt.onPointerMove}
              onPointerLeave={heroTilt.onPointerLeave}
              className="group relative mx-auto w-full max-w-xl [perspective:1200px]"
            >
              <aside
                style={{
                  transform:
                    "rotateX(var(--card-rotate-x, 0deg)) rotateY(var(--card-rotate-y, 0deg)) translateZ(var(--card-elevation, 0px))",
                  transformStyle: "preserve-3d",
                }}
                className="relative isolate overflow-hidden rounded-3xl border border-navy/20 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-6 text-white shadow-[0_24px_50px_-16px_rgba(2,6,23,0.6),0_10px_24px_-12px_rgba(34,197,94,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-green-100/40 group-hover:shadow-[0_42px_85px_-18px_rgba(2,6,23,0.78),0_22px_45px_-16px_rgba(34,197,94,0.58)] motion-reduce:transition-none sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] border border-white/0 transition-colors duration-300 group-hover:border-green-100/35 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <div
                  className="relative z-10"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-green-100">
                    <Building2 size={25} aria-hidden="true" />
                  </span>
                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-green-100">
                    Business Loans Up To
                  </p>
                  <p className="mt-2 max-w-md font-display text-2xl font-bold leading-tight sm:text-3xl">
                    <span className="block text-5xl font-black sm:text-6xl">₹1 Crore</span>
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                    Bank finance for eligible <span className="font-semibold text-green-100">SC/ST and women entrepreneurs </span>
                    starting a greenfield enterprise.
                  </p>
                  <div className="mt-6 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2 size={17} className="shrink-0 text-green-200" aria-hidden="true" />
                      Loans from ₹10 lakh to ₹1 crore.
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2 size={17} className="shrink-0 text-green-200" aria-hidden="true" />
                      For eligible greenfield projects.
                    </div>
                  </div>
                  <a
                    href="#enquiry"
                    className="btn-3d mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-navy/25 transition hover:from-green-700 hover:to-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Know More
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <p className="mt-4 text-[10px] leading-relaxed text-white/65 sm:text-[11px]">
                    Final eligibility, appraisal, security and loan terms are
                    determined by the lending institution.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-green-500">
              Scheme Overview
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Understanding the <span className="text-orange-500">Stand-Up India</span> Scheme
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Stand-Up India facilitates bank loans between ₹10 lakh and ₹1
              crore to eligible SC/ST and women entrepreneurs for establishing
              greenfield enterprises.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {overview.map(({ icon: Icon, title, value }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EB] text-navy">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {title}
                </h3>
                <p className="mt-1 font-display text-lg font-bold text-slate-900">
                  {value}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-black">
            The Union Cabinet has approved continuation of the scheme through
            31 March 2031.
          </p>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-green-500">
              Eligibility
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Who Can <span className="text-orange-500">Apply ?</span>
            </h2>
            <ul className="mt-6 space-y-3">
              {eligibility.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-navy-mid"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-green-500">
              Loan Structure
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Financial <span className="text-orange-500">Support</span> & Loan <span className="text-orange-500">Structure</span>
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {financialSupport.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-green-200 hover:shadow-md"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F3EB] text-navy">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              This is bank finance, not a direct subsidy or guaranteed sanction.
              Project appraisal and final terms are determined by the bank.
            </p>
          </div>
        </div>
      </section>

      <StandUpTimeline />

      {/* <SchemeGuideSection guide={schemeSeoGuides.standUp} /> */}

      <section id="enquiry" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-green-500">
              Stand-Up India Enquiry
            </span>
            <h2 className="mt-2 font-display text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
              Let&apos;s Discuss Your Business Funding <span className="text-orange-500">Requirements</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your details and our team will contact you to understand
              your business funding needs.
            </p>
            <div className="mt-6 rounded-2xl border border-green-100 bg-[#F5F3EB] p-5">
              <p className="text-sm leading-relaxed text-slate-700">
                Your information will be used to respond to this enquiry. A
                participating bank assesses applications and makes the final
                lending decision.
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
                    Request a Callback
                  </h3>
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-rose-600">*</span> Mobile & Name
                    required · Other fields optional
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
                    <label htmlFor="stand-up-phone" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="stand-up-phone"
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
                        aria-describedby="stand-up-phone-help stand-up-phone-error"
                        className={`${inputClassName} pr-10 ${verifyStatus === "verified"
                          ? "!border-emerald-400 bg-emerald-50/30"
                          : verifyStatus === "failed"
                            ? "!border-red-400 bg-red-50/30"
                            : ""
                          }`}
                      />
                      <MobileVerifyIcon status={verifyStatus} />
                    </div>
                    <MobileVerifyMessage status={verifyStatus} message={verifyMessage} />
                    <p id="stand-up-phone-help" className="mt-1.5 text-xs text-slate-500">
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                    {errors.phone && (
                      <p id="stand-up-phone-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="stand-up-name" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="stand-up-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={updateField("name")}
                      placeholder="Your name"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="stand-up-email" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Email Address <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="stand-up-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@business.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby="stand-up-email-error"
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p id="stand-up-email-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="stand-up-business" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business Name <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="stand-up-business"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={updateField("businessName")}
                      placeholder="Business or proposed enterprise"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="stand-up-sector" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business Sector <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="stand-up-sector"
                      value={formData.sector}
                      onChange={updateField("sector")}
                      className={inputClassName}
                    >
                      <option value="">Select a sector</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Services">Services</option>
                      <option value="Trading">Trading</option>
                      <option value="Agriculture-allied">Activities allied to agriculture</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="stand-up-loan" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Estimated Loan Requirement <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="stand-up-loan"
                      value={formData.loanRequirement}
                      onChange={updateField("loanRequirement")}
                      className={inputClassName}
                    >
                      <option value="">Select an estimated amount</option>
                      <option value="₹10 lakh–₹25 lakh">₹10 lakh–₹25 lakh</option>
                      <option value="₹25 lakh–₹50 lakh">₹25 lakh–₹50 lakh</option>
                      <option value="₹50 lakh–₹1 crore">₹50 lakh–₹1 crore</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-700/20 transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                      Sending request…
                    </>
                  ) : (
                    <>
                      Request a Callback
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs leading-relaxed text-slate-500">
                  By submitting, you consent to our team contacting you about this enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-green-500">
              STAND-UP INDIA Guidance
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `stand-up-faq-answer-${index}`;
              return (
                <div
                  key={question}
                  className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 ${isOpen ? "ring-2 ring-green-500" : ""
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 p-5 text-left"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-base">
                      {question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-navy-mid transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                        }`}
                      aria-hidden="true"
                    />
                  </button>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 p-5 text-left"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span className="text-sm font-bold text-slate-900 sm:text-base">
                        {question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-navy-mid transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    aria-hidden={!isOpen}
                    className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-60 px-5 pb-5" : "max-h-0"
                      }`}
                  >
                    <p className="text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">
                      {answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-center">
            <Link
              to="/scheme"
              className="text-sm font-bold text-navy transition hover:text-navy"
            >
              Explore other schemes
            </Link>
          </div>
        </div>
      </section>

      {!isOverviewVisible && !isEnquiryVisible && !isHeroSectionVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(34,197,94,0.28)] transition hover:bg-navy-mid hover:shadow-[0_8px_24px_rgba(34,197,94,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
