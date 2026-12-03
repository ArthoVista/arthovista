import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  FileText,
  Landmark,
  LoaderCircle,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";

const API_URL = "/api/contact";
const PAGE_TITLE = "MUDRA Loan Scheme 2026 – Business Loans up to ₹20 Lakh | Arthovista";
const PAGE_DESCRIPTION =
  "Explore the Pradhan Mantri MUDRA Yojana (PMMY), understand its benefits and eligibility, and connect with Arthovista for assistance with your business loan enquiry.";
const CANONICAL_URL = "https://www.arthovista.com/government-schemes/mudra";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Collateral-free financing",
    description:
      "Eligible PMMY loans are collateral-free, subject to applicable scheme and lender requirements.",
  },
  {
    icon: TrendingUp,
    title: "Business growth support",
    description:
      "Financing can support eligible income-generating activities as your business grows.",
  },
  {
    icon: UsersRound,
    title: "Support for entrepreneurs",
    description:
      "PMMY helps micro-enterprises access institutional credit for business needs.",
  },
  {
    icon: Landmark,
    title: "Multiple lending institutions",
    description:
      "Enquire through participating banks, NBFCs, MFIs and other eligible lenders.",
  },
];

const journeySteps = [
  {
    number: "01",
    icon: FileText,
    title: "Submit Your Enquiry",
    description:
      "Share your mobile number and basic business details through our enquiry form.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Eligibility Assessment",
    description:
      "Understand scheme requirements and the documents applicable to your business.",
  },
  {
    number: "03",
    icon: Landmark,
    title: "Connect with a Lending Institution",
    description:
      "Get guidance on the next steps for approaching an eligible lending institution.",
  },
];

const faqs = [
  {
    question: "What is the MUDRA loan scheme?",
    answer:
      "Pradhan Mantri MUDRA Yojana (PMMY) facilitates institutional credit for eligible non-corporate, non-farm micro and small business activities.",
  },
  {
    question: "What is the maximum loan amount under MUDRA?",
    answer:
      "Eligible borrowers may access up to ₹20 lakh under Tarun Plus. It is available to entrepreneurs who have successfully repaid a previous Tarun loan; the lender assesses each application.",
  },
  {
    question: "Is collateral required for MUDRA loans?",
    answer:
      "PMMY loans are collateral-free, subject to applicable scheme rules and lender requirements. The lending institution still assesses the application and decides the terms.",
  },
  {
    question: "Who can apply for a MUDRA loan?",
    answer:
      "Eligible small and micro business owners with qualifying non-farm income-generating activities may apply through a participating lending institution. Eligibility and approval are assessed by the lender.",
  },
];

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/15";

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: CANONICAL_URL,
  isPartOf: {
    "@type": "WebSite",
    name: "ArthoVista",
    url: "https://www.arthovista.com",
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Government Schemes",
        item: "https://www.arthovista.com/government-schemes",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "MUDRA Loan Scheme",
        item: CANONICAL_URL,
      },
    ],
  },
};

function isValidIndianMobile(value) {
  const compactNumber = value.trim().replace(/[\s()-]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(compactNumber);
}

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

function HowItWorksTimeline() {
  return (
    <section
      aria-labelledby="mudra-journey-title"
      className="relative isolate overflow-hidden border-y border-orange-800 bg-gradient-to-br from-orange-800 via-orange-700 to-orange-800 px-6 py-16 sm:py-20"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-36 h-96 w-96 rounded-full bg-orange-300/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-100 sm:text-sm">
            <span className="h-0.5 w-6 rounded-full bg-orange-200" aria-hidden="true" />
            How It Works
          </span>
          <h2
            id="mudra-journey-title"
            className="mt-2 font-display text-[clamp(28px,4vw,44px)] font-black leading-[1.15] tracking-[-0.5px] text-white"
          >
            Your Journey to Business Funding
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-orange-50/90 sm:text-base">
            Three simple steps to understand your MUDRA enquiry.
          </p>
        </div>

        <div className="relative">
          <span
            className="pointer-events-none absolute bottom-8 left-8 top-8 z-0 w-px bg-orange-100/25 lg:bottom-auto lg:left-[16.666%] lg:right-[16.666%] lg:top-10 lg:h-0.5 lg:w-auto"
            aria-hidden="true"
          >
            <span className="block h-full w-full bg-gradient-to-b from-orange-200 via-amber-200 to-orange-200 lg:h-0.5" />
          </span>
          <ol className="relative grid gap-6 lg:grid-cols-3 lg:gap-0">
            {journeySteps.map(({ number, icon: Icon, title, description }) => (
              <li
                key={number}
                className="group relative z-10 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 lg:flex lg:flex-col lg:items-center lg:gap-0"
              >
                <span
                  className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/70 bg-gradient-to-br from-white to-orange-100 text-orange-800 shadow-[0_0_0_8px_rgba(253,186,116,0.12),0_0_28px_rgba(253,186,116,0.24)] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none lg:h-20 lg:w-20"
                  aria-hidden="true"
                >
                  <Icon size={22} strokeWidth={2} className="mb-0.5" />
                  <span className="text-[10px] font-black leading-none tracking-[0.12em]">
                    {number}
                  </span>
                </span>
                <article className="rounded-2xl border border-white/60 bg-white/[0.97] p-5 shadow-[0_18px_40px_-24px_rgba(67,20,7,0.7)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_24px_48px_-20px_rgba(67,20,7,0.75)] motion-reduce:transition-none sm:p-6 lg:mt-8 lg:w-[calc(100%-2rem)] lg:flex-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-orange-700">
                    Step {number}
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

export default function MudraDetails() {
  useDocumentMetadata(PAGE_TITLE, PAGE_DESCRIPTION, {
    canonical: CANONICAL_URL,
    image: "https://www.arthovista.com/logo.png",
    robots: "index, follow, max-image-preview:large",
  });

  const [formData, setFormData] = useState({
    phone: "",
    name: "",
    email: "",
    businessName: "",
    businessType: "",
    state: "",
    city: "",
    loanAmount: "",
    description: "",
    consent: false,
  });
  const [errors, setErrors] = useState({ phone: "", email: "", consent: "" });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [openFaq, setOpenFaq] = useState(-1);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const submitLockRef = useRef(false);
  const heroTilt = useCardTilt();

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
    const value = field === "consent" ? event.target.checked : event.target.value;
    setFormData((current) => ({ ...current, [field]: value }));
    if (field === "phone" || field === "email") {
      setErrors((current) => ({ ...current, [field]: getFieldError(field, value) }));
    }
    if (field === "consent" && value) {
      setErrors((current) => ({ ...current, consent: "" }));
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
      consent: formData.consent ? "" : "Please consent to being contacted about this enquiry.",
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      setStatus("error");
      setFeedback("Please review the highlighted fields.");
      return;
    }

    submitLockRef.current = true;
    setStatus("loading");
    setFeedback("");

    const enquiryDetails = [
      `Business name: ${formData.businessName.trim() || "Not provided"}`,
      `Business type: ${formData.businessType || "Not provided"}`,
      `State: ${formData.state.trim() || "Not provided"}`,
      `City: ${formData.city.trim() || "Not provided"}`,
      `Required loan amount: ${formData.loanAmount.trim() || "Not provided"}`,
      `Business description: ${formData.description.trim() || "Not provided"}`,
      "Contact consent: Yes",
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim() || "MUDRA Enquiry",
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "Mudra Loan",
          message: enquiryDetails,
          source: "mudra-scheme-page",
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
        email: "",
        businessName: "",
        businessType: "",
        state: "",
        city: "",
        loanAmount: "",
        description: "",
        consent: false,
      });
      setErrors({ phone: "", email: "", consent: "" });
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
      <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>

      <section
        className="relative isolate overflow-hidden border-b border-orange-100 bg-orange-50/70 bg-cover bg-center bg-no-repeat px-6 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
        style={{
          backgroundImage:
            "linear-gradient(110deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.76) 48%, rgba(255,247,237,0.58) 100%), url('/mudra_bg.webp')",
        }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-orange-300/20 blur-3xl" />
          <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/government-schemes"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-orange-700"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-800 shadow-sm sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                Government Business Loan Scheme
              </span>
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,6.5vw,4.75rem)] font-black leading-[1.06] tracking-tight text-slate-950">
                Fuel Your Business Growth with{" "}
                <span className="text-orange-600">MUDRA Loans</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                Access collateral-free business loans through Pradhan Mantri
                MUDRA Yojana (PMMY) to start, expand or grow your micro-enterprise.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-700/20 transition hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:w-auto sm:text-base"
                >
                  Check Your Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#benefits"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-7 py-4 text-sm font-bold text-slate-800 transition hover:border-orange-300 hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:w-auto sm:text-base"
                >
                  Explore Benefits
                </a>
              </div>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-slate-500">
                Eligibility and final loan terms are assessed by the lending
                institution. An enquiry does not guarantee loan approval.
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
                className="relative isolate overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 p-6 text-white shadow-[0_24px_50px_-16px_rgba(2,6,23,0.6),0_10px_24px_-12px_rgba(234,88,12,0.4)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:border-orange-100/40 group-hover:shadow-[0_42px_85px_-18px_rgba(2,6,23,0.78),0_22px_45px_-16px_rgba(234,88,12,0.58)] motion-reduce:transition-none sm:p-9"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] border border-white/0 transition-colors duration-300 group-hover:border-orange-100/35 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <div
                  className="relative z-10"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-200/20 bg-orange-300/15 text-orange-200">
                    <Banknote size={26} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-orange-100 sm:text-sm">
                    MUDRA Loan Support
                  </span>
                </div>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-orange-100/80">
                  Eligible borrowers may access up to
                </p>
                <p className="mt-2 font-display text-[clamp(3.75rem,11vw,6.75rem)] font-black leading-[0.9] tracking-[-0.06em] text-white">
                  ₹20
                  <span className="ml-3 text-[0.46em] tracking-[0.04em] text-orange-200">
                    LAKH
                  </span>
                </p>
                <h2 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                  Collateral-free business loans
                </h2>
                <p className="mt-4 max-w-md text-xs leading-6 text-slate-200/80 sm:text-sm">
                  Financial assistance for eligible micro and small business
                  activities under MUDRA.
                </p>
                <div className="mt-6 flex items-start gap-3 border-t border-white/15 pt-5">
                  <ShieldCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-orange-200"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] leading-relaxed text-white/70">
                    ₹20 lakh is available under Tarun Plus, subject to eligibility,
                    including successful repayment of a previous Tarun loan.
                    Lending institutions assess applications and decide terms.
                  </p>
                </div>
                <p className="mt-4 text-[10px] leading-relaxed text-white/55 sm:text-[11px]">
                  Supporting entrepreneurs in starting and growing their businesses.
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
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-700">
              Key Benefits
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Understand MUDRA support
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              A quick overview of how PMMY may support eligible businesses.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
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

      <HowItWorksTimeline />

      <section id="enquiry" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-700">
              MUDRA Enquiry
            </span>
            <h2 className="mt-2 font-display text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
              Looking for Business Funding Through MUDRA?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your contact details and our team will help you understand
              the MUDRA scheme and available financing options.
            </p>
            <div className="mt-6 rounded-2xl border border-orange-100 bg-orange-50/70 p-5">
              <p className="text-sm font-semibold leading-relaxed text-slate-800">
                We can help explain the enquiry process. Only a lending
                institution can assess your application and make a lending decision.
              </p>
            </div>
            <Link
              to="/government-schemes"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-700 transition hover:text-orange-900"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Explore other government schemes
            </Link>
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
                  className="mt-5 text-sm font-bold text-orange-700 underline underline-offset-4"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    MUDRA Enquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-rose-600">*</span> Required · Other fields optional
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
                    <label htmlFor="mudra-phone" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="mudra-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={updateField("phone")}
                      onBlur={() => validateField("phone")}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby="mudra-phone-help mudra-phone-error"
                      className={inputClassName}
                    />
                    <p id="mudra-phone-help" className="mt-1.5 text-xs text-slate-500">
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                    {errors.phone && (
                      <p id="mudra-phone-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mudra-name" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Full Name <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="mudra-name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={updateField("name")}
                      placeholder="Your name"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="mudra-email" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Email Address <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="mudra-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@business.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby="mudra-email-error"
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p id="mudra-email-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mudra-business" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business Name <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="mudra-business"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={updateField("businessName")}
                      placeholder="Business or enterprise"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="mudra-business-type" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business Type <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="mudra-business-type"
                      value={formData.businessType}
                      onChange={updateField("businessType")}
                      className={inputClassName}
                    >
                      <option value="">Select a business type</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Trading">Trading</option>
                      <option value="Services">Services</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="mudra-state" className="mb-1.5 block text-sm font-bold text-slate-800">
                      State <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="mudra-state"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={updateField("state")}
                      placeholder="State"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="mudra-city" className="mb-1.5 block text-sm font-bold text-slate-800">
                      City <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="mudra-city"
                      type="text"
                      autoComplete="address-level2"
                      value={formData.city}
                      onChange={updateField("city")}
                      placeholder="City"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="mudra-loan-amount" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Required Loan Amount <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="mudra-loan-amount"
                      type="text"
                      inputMode="decimal"
                      value={formData.loanAmount}
                      onChange={updateField("loanAmount")}
                      placeholder="e.g. ₹5,00,000"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="mudra-description" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Brief Business Description <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="mudra-description"
                      rows={3}
                      value={formData.description}
                      onChange={updateField("description")}
                      placeholder="Briefly tell us about your business or plans."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={updateField("consent")}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby="mudra-consent-error"
                      className="mt-1 h-4 w-4 shrink-0 accent-orange-600"
                    />
                    <span>
                      I consent to Arthovista contacting me about this MUDRA enquiry.
                      <span className="ml-1 text-rose-600">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="mudra-consent-error" className="mt-1 text-xs text-rose-700" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-700/15 transition hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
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
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-700">
              Scheme Guidance
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `mudra-faq-answer-${index}`;
              return (
                <div
                  key={question}
                  className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 ${
                    isOpen ? "ring-2 ring-orange-500" : ""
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
                      className={`shrink-0 text-orange-600 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={answerId}
                    aria-hidden={!isOpen}
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-60 px-5 pb-5" : "max-h-0"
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
            <a
              href="https://www.mudra.org.in/"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 transition hover:text-orange-700"
            >
              Official MUDRA information
            </a>
            <Link
              to="/loans"
              className="text-sm font-bold text-orange-700 transition hover:text-orange-900"
            >
              Explore business loans
            </Link>
          </div>
        </div>
      </section>

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(13,148,136,0.28)] transition hover:bg-orange-700 hover:shadow-[0_8px_24px_rgba(13,148,136,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
