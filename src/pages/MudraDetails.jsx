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
const SEO_PAGE = publicSeoPages.mudra;
const PAGE_TITLE = SEO_PAGE.title;
const PAGE_DESCRIPTION = SEO_PAGE.description;
const CANONICAL_URL = SEO_PAGE.canonical;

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
    question: "What is the MUDRA loan scheme (PMMY)?",
    answer:
      "Pradhan Mantri MUDRA Yojana (PMMY) facilitates institutional, collateral-free credit for eligible non-corporate, non-farm micro and small business activities in manufacturing, trading, services, and allied agricultural activities.",
  },
  {
    question: "What are the Shishu, Kishore, Tarun, and Tarun Plus categories?",
    answer:
      "PMMY divides loans into four stages: Shishu (up to ₹50,000), Kishore (above ₹50,000 up to ₹5 lakh), Tarun (above ₹5 lakh up to ₹10 lakh), and Tarun Plus (above ₹10 lakh up to ₹20 lakh).",
  },
  {
    question: "What is the maximum loan amount under MUDRA and who qualifies for Tarun Plus?",
    answer:
      "Eligible borrowers may access up to ₹20 lakh under the Tarun Plus category. Tarun Plus is available to entrepreneurs who have previously availed and successfully repaid a Tarun category loan, subject to lender assessment.",
  },
  {
    question: "Is collateral or a capital subsidy provided under MUDRA loans?",
    answer:
      "PMMY loans are collateral-free institutional credit backed by credit guarantee funds—not a subsidy or grant scheme. Borrowers repay principal and interest per the lending institution's terms.",
  },
  {
    question: "Who can apply for a MUDRA loan and which institutions offer it?",
    answer:
      "Individuals, proprietorships, partnerships, and eligible micro enterprises with non-farm income-generating plans and clean credit records can apply through Commercial Banks, RRBs, Small Finance Banks, MFIs, and eligible NBFCs.",
  },
  {
    question: "What documents are typically required for a MUDRA loan application?",
    answer:
      "Lenders commonly ask for KYC proof (Aadhaar, PAN), business address and registration proof (Udyam or trade license), past 6 months bank statements, machinery/stock quotations, and prior Tarun closure proof for Tarun Plus.",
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

function HowItWorksTimeline() {
  return (
    <section
      aria-labelledby="mudra-journey-title"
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
            id="mudra-journey-title"
            className="mt-2 font-display text-[clamp(28px,4vw,44px)] font-black leading-[1.15] tracking-[-0.5px] text-white"
          >
            Your Journey to Business Funding
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
            Three simple steps to understand your MUDRA enquiry.
          </p>
        </div>

        <div className="relative">
          <span
            className="pointer-events-none absolute bottom-8 left-8 top-8 z-0 w-px bg-green-50/25 lg:bottom-auto lg:left-[16.666%] lg:right-[16.666%] lg:top-10 lg:h-0.5 lg:w-auto"
            aria-hidden="true"
          >
            <span className="block h-full w-full bg-gradient-to-b from-green-200 via-orange-200 to-green-200 lg:h-0.5" />
          </span>
          <ol className="relative grid gap-6 lg:grid-cols-3 lg:gap-0">
            {journeySteps.map(({ number, icon: Icon, title, description }) => (
              <li
                key={number}
                className="group relative z-10 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 lg:flex lg:flex-col lg:items-center lg:gap-0"
              >
                <span
                  className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/70 bg-gradient-to-br from-white to-green-100 text-navy-mid shadow-[0_0_0_8px_rgba(253,186,116,0.12),0_0_28px_rgba(253,186,116,0.24)] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none lg:h-20 lg:w-20"
                  aria-hidden="true"
                >
                  <Icon size={22} strokeWidth={2} className="mb-0.5" />
                  <span className="text-[10px] font-black leading-none tracking-[0.12em]">
                    {number}
                  </span>
                </span>
                <article className="rounded-2xl border border-white/60 bg-white/[0.97] p-5 shadow-[0_18px_40px_-24px_rgba(67,20,7,0.7)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_24px_48px_-20px_rgba(67,20,7,0.75)] motion-reduce:transition-none sm:p-6 lg:mt-8 lg:w-[calc(100%-2rem)] lg:flex-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy">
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
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
    heroImage: SEO_PAGE.heroImage,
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
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const heroTilt = useCardTilt();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "mudra_enquiry_form",
      formName: "mudra_scheme_enquiry",
      serviceName: "Mudra Loan",
    });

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
    trackFieldInteraction(field, value);
    setFormData((current) => ({ ...current, [field]: value }));
    if (field === "phone" && verifyStatus !== "idle") resetVerification();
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
      setEnquirySuccessParam();
      setFeedback(data.message || "Your enquiry was received.");
      trackFormSubmit();
      resetFormTracking();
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

      <section className="relative isolate overflow-hidden border-b border-green-100 bg-slate-900 px-6 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[430px] sm:h-[500px] lg:inset-0 lg:h-full">
          <img
            src="/mudra_bg.webp"
            srcSet="/mudra_bg-sm.webp 900w, /mudra_bg.webp 1440w"
            sizes="100vw"
            alt={SEO_PAGE.imageAlt}
            width={1440}
            height={1005}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[28%_center] lg:object-center"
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
          <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(254,215,170,0.2),transparent)]" />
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
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,6.5vw,4.75rem)] font-black leading-[1.06] tracking-tight text-white">
                Fuel Your Business Growth with{" "}
                <span className="text-orange-500">MUDRA Loans</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white sm:text-base sm:leading-8">
                Access collateral-free business loans through Pradhan Mantri
                MUDRA Yojana (PMMY) to start, expand or grow your micro-enterprise.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-green-700/20 transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:w-auto sm:text-base"
                >
                  Check Your Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#benefits"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-7 py-4 text-sm font-bold text-slate-800 transition hover:border-green-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:w-auto sm:text-base"
                >
                  Explore Benefits
                </a>
              </div>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-white">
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
                className="relative isolate overflow-hidden rounded-3xl border border-slate-800 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-6 text-white shadow-[0_24px_50px_-16px_rgba(2,6,23,0.6),0_10px_24px_-12px_rgba(234,88,12,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-green-100/40 group-hover:shadow-[0_42px_85px_-18px_rgba(2,6,23,0.78),0_22px_45px_-16px_rgba(234,88,12,0.58)] motion-reduce:transition-none sm:p-9"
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
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-green-200/20 bg-green-200/15 text-green-200">
                      <Banknote size={26} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-100 sm:text-sm">
                      MUDRA Loan Support
                    </span>
                  </div>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-green-100/80">
                    Eligible borrowers may access up to
                  </p>
                  <p className="mt-2 font-display text-[clamp(3.75rem,11vw,6.75rem)] font-black leading-[0.9] tracking-[-0.06em] text-white">
                    ₹20
                    <span className="ml-3 text-[0.46em] tracking-[0.04em] text-green-500">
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
                      className="mt-0.5 shrink-0 text-green-200"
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
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-green-500">
              Key Benefits
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Understand <span className="text-orange-500">MUDRA support</span>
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

      <HowItWorksTimeline />

      {/* <SchemeGuideSection guide={schemeSeoGuides.mudra} /> */}

      <section id="enquiry" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-navy">
              MUDRA Enquiry
            </span>
            <h2 className="mt-2 font-display text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
              Looking for Business Funding Through <span className="highlight">MUDRA ?</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your contact details and our team will help you understand
              the MUDRA scheme and available financing options.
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
                    MUDRA Enquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-rose-600">*</span> Required · Other fields optional
                  </p>
                </div>

                {status === "error" && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    role="alert">
                    <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="mudra-phone" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="mudra-phone"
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
                        aria-describedby="mudra-phone-help mudra-phone-error"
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
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="mudra-name"
                      type="text"
                      autoComplete="name"
                      required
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
                      className="mt-1 h-4 w-4 shrink-0 accent-green-600"
                    />
                    <span>
                      I consent to ArthoVista contacting me about this MUDRA enquiry.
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-700/15 transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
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
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-green-500">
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
                  className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 ${isOpen ? "ring-2 ring-green-500" : ""
                    }`}
                >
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
              to="/loans"
              className="text-sm font-bold text-navy transition hover:text-navy"
            >
              Explore business loans
            </Link>
          </div>
        </div>
      </section>

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(34,197,94,0.28)] transition hover:bg-green-700 hover:shadow-[0_8px_24px_rgba(34,197,94,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
