import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileText,
  Landmark,
  LoaderCircle,
  MapPin,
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
const SEO_PAGE = publicSeoPages.pmegp;
const PAGE_TITLE = SEO_PAGE.title;
const PAGE_DESCRIPTION = SEO_PAGE.description;
const CANONICAL_URL = SEO_PAGE.canonical;

const benefits = [
  {
    icon: BadgeCheck,
    title: "Government subsidy support",
    description:
      "Eligible applications may be considered for subsidy under current PMEGP guidelines.",
  },
  {
    icon: Landmark,
    title: "Bank-linked financing",
    description:
      "Participating banks assess applications and make the lending decision.",
  },
  {
    icon: Building2,
    title: "Support for new enterprises",
    description:
      "PMEGP supports eligible entrepreneurs establishing new micro-enterprises.",
  },
  {
    icon: MapPin,
    title: "Rural and urban opportunities",
    description:
      "Eligible projects may be considered in rural and urban areas under applicable guidelines.",
  },
];

const processSteps = [
  {
    icon: FileText,
    title: "Submit Your Enquiry",
    description: "Share your contact details and a brief outline of your business idea.",
  },
  {
    icon: BadgeCheck,
    title: "Check Eligibility & Prepare Documentation",
    description: "Understand the applicable criteria and information needed for your application.",
  },
  {
    icon: Landmark,
    title: "Application and Bank Processing",
    description: "Eligible applications proceed for assessment through the participating bank.",
  },
];

const pmegpFaqs = [
  {
    q: "What is the PMEGP scheme?",
    a: "The Prime Minister's Employment Generation Programme (PMEGP) is a credit-linked subsidy scheme administered by the Ministry of MSME and implemented by KVIC to help eligible entrepreneurs establish new non-farm micro-enterprises through bank-linked loans and margin money subsidy.",
  },
  {
    q: "What is the maximum project cost and subsidy under PMEGP?",
    a: "For new enterprises, the maximum admissible project cost is ₹50 lakh for manufacturing units and ₹20 lakh for business or service units. Margin money subsidy ranges from 15% (General, Urban) and 25% (General, Rural / Special, Urban) up to 35% (Special Category in Rural areas).",
  },
  {
    q: "Who can apply for PMEGP?",
    a: "Any individual above 18 years of age setting up a new micro-enterprise can apply, along with eligible SHGs, cooperative societies, and registered institutions. Projects above ₹10 lakh in manufacturing or ₹5 lakh in services require at least an 8th standard pass qualification.",
  },
  {
    q: "Is the PMEGP subsidy paid directly to me?",
    a: "No. Approved margin money subsidy is credit-linked and processed through the financing bank. It is retained in a Term Deposit Receipt (TDR) lock-in account for 3 years and adjusted against the loan subject to physical verification and satisfactory operations.",
  },
  {
    q: "Can existing businesses apply for a second loan under PMEGP?",
    a: "While the first-time track is strictly for new units, existing profit-making PMEGP, REGP, or MUDRA units can apply for a 2nd loan for upgradation up to ₹1 crore (manufacturing) or ₹25 lakh (services) with 15% subsidy (20% in NER and Hill states).",
  },
  {
    q: "Does PMEGP guarantee a loan or subsidy?",
    a: "No. Participating banks independently appraise the project report and creditworthiness before sanctioning a loan, while subsidy release is subject to eligibility, verification, and KVIC guidelines. An enquiry does not guarantee funding.",
  },
];

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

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

function ProcessStepCard({ step, index, isVisible }) {
  const tilt = useCardTilt();
  const Icon = step.icon;

  return (
    <li
      ref={tilt.ref}
      onPointerEnter={tilt.onPointerEnter}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`group relative z-10 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none [perspective:1200px] lg:flex lg:flex-col lg:items-center lg:gap-0 ${isVisible
        ? "translate-x-0 translate-y-0 opacity-100"
        : "translate-x-4 opacity-0 lg:translate-x-0 lg:translate-y-5"
        }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <span
        className={`relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/70 bg-gradient-to-br from-white to-green-100 text-navy-mid transition-all duration-500 group-hover:scale-105 motion-reduce:transition-none lg:h-20 lg:w-20 ${isVisible
          ? "shadow-[0_0_0_8px_rgba(34,197,94,0.12),0_0_28px_rgba(34,197,94,0.24)]"
          : "shadow-lg shadow-navy/20"
          }`}
        style={{ transitionDelay: `${index * 150}ms` }}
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

      <article
        style={{
          transform:
            "rotateX(var(--card-rotate-x, 0deg)) rotateY(var(--card-rotate-y, 0deg)) translateZ(var(--card-elevation, 0px))",
          transformStyle: "preserve-3d",
        }}
        className="rounded-2xl border border-white/60 bg-white/[0.97] p-5 shadow-[0_18px_40px_-24px_rgba(2,44,34,0.7)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:border-green-200 group-hover:shadow-[0_24px_48px_-20px_rgba(2,44,34,0.75)] motion-reduce:transition-none sm:p-6 lg:mt-8 lg:w-[calc(100%-2rem)] lg:flex-1"
      >
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy">
          Step 0{index + 1}
        </p>
        <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900 sm:text-lg">
          {step.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {step.description}
        </p>
      </article>
    </li>
  );
}

function PmegpTimeline() {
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
      { threshold: 0.2 }
    );

    observer.observe(timeline);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={timelineRef}
      aria-labelledby="pmegp-journey-title"
      className="relative isolate overflow-hidden border-y border-navy-mid bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 sm:py-20"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-36 h-96 w-96 rounded-full bg-green-200/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-green-500 sm:text-sm">
            <span className="h-0.5 w-6 rounded-full bg-green-500" aria-hidden="true" />
            How It Works
          </span>
          <h2
            id="pmegp-journey-title"
            className="mt-2 font-display text-[clamp(28px,4vw,44px)] font-black leading-[1.15] tracking-[-0.5px] text-white"
          >
            Your Journey to Business Funding
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
            Three simple steps to explore PMEGP support.
          </p>
        </div>

        <div className="relative">
          <span
            className="pointer-events-none absolute bottom-8 left-8 top-8 z-0 w-px bg-green-50/25 lg:bottom-auto lg:left-[16.666%] lg:right-[16.666%] lg:top-10 lg:h-0.5 lg:w-auto"
            aria-hidden="true"
          >
            <span
              className={`block h-full w-full origin-top bg-gradient-to-b from-green-200 via-emerald-200 to-green-200 transition-transform duration-1000 ease-out motion-reduce:scale-y-100 motion-reduce:scale-x-100 lg:origin-left ${isVisible
                ? "scale-y-100 lg:scale-x-100"
                : "scale-y-0 lg:scale-y-100 lg:scale-x-0"
                }`}
            />
          </span>

          <ol className="relative grid gap-6 lg:grid-cols-3 lg:gap-0">
            {processSteps.map((step, index) => (
              <ProcessStepCard
                key={step.title}
                step={step}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function PmegpDetails() {
  useDocumentMetadata(PAGE_TITLE, PAGE_DESCRIPTION, {
    canonical: CANONICAL_URL,
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
    heroImage: SEO_PAGE.heroImage,
  });

  const heroTilt = useCardTilt();
  const submitLockRef = useRef(false);
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "pmegp_enquiry_form",
      formName: "pmegp_scheme_enquiry",
      serviceName: "PMEGP Scheme Enquiry",
    });
  const [openFaq, setOpenFaq] = useState(-1);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    name: "",
    email: "",
    businessName: "",
    state: "",
    city: "",
    projectCost: "",
    businessIdea: "",
  });
  const [errors, setErrors] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const enquirySection = document.getElementById("enquiry");
    if (!enquirySection || typeof IntersectionObserver === "undefined") return;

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
      current[field] ? { ...current, [field]: getFieldError(field, value) } : current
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
      `Business name: ${formData.businessName.trim() || "Not provided"}`,
      `State: ${formData.state.trim() || "Not provided"}`,
      `City: ${formData.city.trim() || "Not provided"}`,
      `Estimated project cost: ${formData.projectCost.trim() || "Not provided"}`,
      `Business idea: ${formData.businessIdea.trim() || "Not provided"}`,
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "PMEGP Scheme Enquiry",
          message: enquiryDetails,
          source: "pmegp-scheme-page",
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
        state: "",
        city: "",
        projectCost: "",
        businessIdea: "",
      });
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
    <div>
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, pmegpFaqs))}
      </script>

      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-900 px-6 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[430px] sm:h-[500px] lg:inset-0 lg:h-full">
          <img
            src="/pmegp_bg.webp"
            srcSet="/pmegp_bg-sm.webp 900w, /pmegp_bg.webp 1440w"
            sizes="100vw"
            alt={SEO_PAGE.imageAlt}
            width={1440}
            height={960}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[58%_45%] lg:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(24, 24, 26, 0.66), rgba(32, 32, 36, 0.52), rgba(45, 45, 50, 0.28))",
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
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-[1.06] tracking-tight text-white">
                Start Your Business with{" "}
                <span className="text-orange-500">PMEGP Scheme Support</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                PMEGP supports eligible entrepreneurs in establishing new
                micro-enterprises through bank-linked financial assistance and
                government subsidy, subject to applicable guidelines and lender
                assessment.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="btn-3d inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-navy/20 transition hover:from-green-700 hover:to-green-600"
                >
                  Check Your Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#benefits"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-green-300 hover:bg-white hover:text-navy-mid"
                >
                  Explore Scheme Benefits
                </a>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white">
                Share your details and our team will help you understand the
                applicable next steps.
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
                className="relative isolate overflow-hidden rounded-3xl border border-navy/10 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-6 text-white shadow-[0_24px_50px_-16px_rgba(2,6,23,0.6),0_10px_24px_-12px_rgba(34,197,94,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-green-100/40 group-hover:shadow-[0_42px_85px_-18px_rgba(2,6,23,0.78),0_22px_45px_-16px_rgba(34,197,94,0.58)] motion-reduce:transition-none sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="relative"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-green-100">
                    <Building2 size={25} aria-hidden="true" />
                  </span>
                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-green-100">
                    Government Subsidy
                  </p>
                  <p className="mt-2 max-w-md font-display text-2xl font-bold leading-tight sm:text-3xl">
                    UP TO{" "}
                    <span className="text-5xl text-orange-500 font-black sm:text-6xl">35%</span>
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                    Get government margin money subsidy support of up to 35% to
                    help establish your new micro-enterprise under the PMEGP
                    scheme.
                  </p>
                  <div className="mt-6 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2 size={17} className="shrink-0 text-green-200" aria-hidden="true" />
                      Financial assistance for eligible new businesses.
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2 size={17} className="shrink-0 text-green-200" aria-hidden="true" />
                      Subsidy support subject to applicable government guidelines.
                    </div>
                  </div>
                  <p className="mt-4 text-[10px] leading-relaxed text-white/65 sm:text-[11px]">
                    Subsidy is provided as Margin Money through the banking
                    process, subject to eligibility, approval and applicable
                    PMEGP guidelines. It is not an upfront cash payment.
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
            <h2 className="section-title mt-2">Understand <span className="text-orange-500">PMEGP support</span></h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              A concise overview of the programme and its bank-linked process.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EB] text-navy">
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

      <PmegpTimeline />

      {/* <SchemeGuideSection guide={schemeSeoGuides.pmegp} /> */}

      <section id="enquiry" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="eyebrow">PMEGP Enquiry</span>
            <h2 className="section-title mt-2">Interested in <span className="text-orange-500">PMEGP ?</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your details and our team will help you understand the scheme
              and its application process.
            </p>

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
                    PMEGP Enquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-rose-600">*</span> Mobile
                    Number and Full Name required · Other fields optional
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
                    <label htmlFor="pmegp-phone" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="pmegp-phone"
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
                        aria-describedby="pmegp-phone-help pmegp-phone-error"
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
                    <p id="pmegp-phone-help" className="mt-1.5 text-xs text-slate-500">
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                    {errors.phone && (
                      <p id="pmegp-phone-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pmegp-name" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="pmegp-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      onBlur={() => validateField("name")}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "pmegp-name-error" : undefined}
                      className={inputClassName}
                    />
                    {errors.name && (
                      <p id="pmegp-name-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pmegp-email" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Email Address <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="pmegp-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@business.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby="pmegp-email-error"
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p id="pmegp-email-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pmegp-business" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business Name / Proposed Business Name{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="pmegp-business"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={updateField("businessName")}
                      placeholder="Business or enterprise"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="pmegp-state" className="mb-1.5 block text-sm font-bold text-slate-800">
                      State <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="pmegp-state"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={updateField("state")}
                      placeholder="State"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="pmegp-city" className="mb-1.5 block text-sm font-bold text-slate-800">
                      City <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="pmegp-city"
                      type="text"
                      autoComplete="address-level2"
                      value={formData.city}
                      onChange={updateField("city")}
                      placeholder="City"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="pmegp-project-cost" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Estimated Project Cost{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="pmegp-project-cost"
                      type="text"
                      inputMode="decimal"
                      value={formData.projectCost}
                      onChange={updateField("projectCost")}
                      placeholder="e.g. ₹10,00,000"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="pmegp-business-idea" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Briefly Describe Your Business Idea{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="pmegp-business-idea"
                      rows={3}
                      value={formData.businessIdea}
                      onChange={updateField("businessIdea")}
                      placeholder="Tell us briefly what you plan to establish."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-3d flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white hover:bg-navy-mid disabled:cursor-not-allowed disabled:opacity-60"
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

      <section className="border-t border-slate-200 bg-white/60 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="eyebrow">PMEGP Guidance</div>
            <h2 className="section-title">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-600">
              Clear answers to common questions about PMEGP support and the application process.
            </p>
          </div>

          <div className="space-y-3">
            {pmegpFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const answerId = `pmegp-faq-answer-${index}`;

              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 ${isOpen ? "ring-2 ring-green-500" : ""
                    }`}
                >
                  <h3>
                    <button
                      type="button"
                      className="flex w-full cursor-pointer items-center justify-between gap-3 p-5 text-left"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span className="text-sm font-bold text-slate-900 sm:text-base">
                        {faq.q}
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
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
