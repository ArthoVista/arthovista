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
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam, clearEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import { trackGoogleAdsConversion, CGTMSE_CONVERSION_SEND_TO } from "../utils/analytics";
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
const SEO_PAGE = publicSeoPages.cgtmse;
const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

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

const journeySteps = [
  {
    number: "01",
    icon: FileText,
    title: "Submit Your Enquiry",
    description:
      "Submit basic business and funding requirements through our enquiry form.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Discuss Your Requirements",
    description:
      "Our team discusses your business profile, eligibility and funding needs.",
  },
  {
    number: "03",
    icon: Landmark,
    title: "Connect with a Lending Institution",
    description:
      "Explore the next steps with a participating lending institution.",
  },
];

const faqs = [
  {
    question: "What is CGTMSE?",
    answer:
      "The Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE), set up by the Ministry of MSME and SIDBI, provides credit guarantee coverage to participating Member Lending Institutions (MLIs) for collateral-free credit facilities extended to eligible Micro and Small Enterprises.",
  },
  {
    question: "What is the maximum loan limit covered under CGTMSE?",
    answer:
      "Eligible Member Lending Institutions can extend collateral-free credit facilities with CGTMSE guarantee cover up to ₹10 crore per borrower, subject to lender credit appraisal and scheme guidelines.",
  },
  {
    question: "How much guarantee coverage and fee does CGTMSE charge?",
    answer:
      "Guarantee coverage generally ranges from 75% to 85% (and up to 90% for eligible women entrepreneurs and Agniveer-promoted MSEs). Standard Annual Guarantee Fee (AGF) slabs start at 0.37% p.a. for facilities up to ₹10 lakh and go up to 1.20% p.a. for facilities above ₹8 crore to ₹10 crore.",
  },
  {
    question: "Is collateral required for CGTMSE loans?",
    answer:
      "Eligible facilities may be considered without collateral security or third-party guarantee under the scheme. The lending institution still evaluates each proposal's viability and sets its sanction terms.",
  },
  {
    question: "Who can apply for CGTMSE credit?",
    answer:
      "New and existing Micro and Small Enterprises (MSEs) in manufacturing, services, or eligible retail trade with a valid Udyam Registration Certificate can approach a participating bank or NBFC.",
  },
  {
    question: "Does CGTMSE directly provide loans?",
    answer:
      "No. A participating Member Lending Institution provides and assesses the loan. CGTMSE provides guarantee cover to that institution; it does not directly disburse loans or assure sanction.",
  },
];

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";

function HowItWorksTimeline() {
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
      aria-labelledby="cgtmse-journey-title"
      className="relative isolate overflow-hidden border-y border-navy-mid 
      bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 sm:py-20"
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
            id="cgtmse-journey-title"
            className="mt-2 font-display text-[clamp(28px,4vw,44px)] font-black leading-[1.15] tracking-[-0.5px] text-white"
          >
            Your Journey to <span className="text-orange-500"> Business Funding </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
            Three simple steps to explore collateral-free credit support.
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
            {journeySteps.map(({ number, icon: Icon, title, description }, index) => (
              <li
                key={number}
                className={`group relative z-10 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:flex lg:flex-col lg:items-center lg:gap-0 ${isVisible
                  ? "translate-x-0 translate-y-0 opacity-100"
                  : "translate-x-4 opacity-0 lg:translate-x-0 lg:translate-y-5"
                  }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <span
                  className={`relative flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/70 bg-gradient-to-br from-white to-green-100 text-navy-mid transition-all duration-500 group-hover:scale-105 motion-reduce:transition-none lg:h-20 lg:w-20 ${isVisible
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
                    {number}
                  </span>
                </span>

                <article className="rounded-2xl border border-white/60 bg-white/[0.97] p-5 shadow-[0_18px_40px_-24px_rgba(2,44,34,0.7)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_24px_48px_-20px_rgba(2,44,34,0.75)] motion-reduce:transition-none sm:p-6 lg:mt-8 lg:w-[calc(100%-2rem)] lg:flex-1">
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

export default function CgtmseDetails() {
  useDocumentMetadata(
    SEO_PAGE.title,
    SEO_PAGE.description,
    {
      canonical: SEO_PAGE.canonical,
      image: SEO_PAGE.image,
      imageAlt: SEO_PAGE.imageAlt,
      heroImage: SEO_PAGE.heroImage,
    }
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
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const [openFaq, setOpenFaq] = useState(0);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const fundingCardRef = useRef(null);
  const fundingCardFrameRef = useRef(null);
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "cgtmse_enquiry_form",
      formName: "cgtmse_scheme_enquiry",
      serviceName: "CGTMSE",
    });

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const scheduleCardStyles = (styles) => {
    if (fundingCardFrameRef.current !== null) {
      window.cancelAnimationFrame(fundingCardFrameRef.current);
    }

    fundingCardFrameRef.current = window.requestAnimationFrame(() => {
      const card = fundingCardRef.current;
      if (card) {
        Object.entries(styles).forEach(([property, value]) => {
          card.style.setProperty(property, value);
        });
      }
      fundingCardFrameRef.current = null;
    });
  };

  const handleFundingCardPointerEnter = (event) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    fundingCardRef.current?.style.setProperty("--card-elevation", "14px");
  };

  const handleFundingCardPointerMove = (event) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;

    const card = fundingCardRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

    scheduleCardStyles({
      "--card-rotate-x": `${(0.5 - y) * 7}deg`,
      "--card-rotate-y": `${(x - 0.5) * 7}deg`,
      "--card-elevation": "14px",
    });
  };

  const handleFundingCardPointerLeave = () => {
    scheduleCardStyles({
      "--card-rotate-x": "0deg",
      "--card-rotate-y": "0deg",
      "--card-elevation": "0px",
    });
  };

  useEffect(
    () => () => {
      if (fundingCardFrameRef.current !== null) {
        window.cancelAnimationFrame(fundingCardFrameRef.current);
      }
    },
    []
  );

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
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback("");

    if (!isValidIndianMobile(formData.phone)) {
      setStatus("error");
      setFeedback("Enter a valid 10-digit Indian mobile number, optionally with +91.");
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

    const name = formData.name.trim();
    if (!name) {
      setStatus("error");
      setFeedback("Enter your full name.");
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
          name,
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
      setEnquirySuccessParam();
      setFeedback(data.message || "Your enquiry was received.");
      trackFormSubmit();
      resetFormTracking();
      // Google Ads conversion: enquiry confirmed saved by /api/contact.
      trackGoogleAdsConversion({ sendTo: CGTMSE_CONVERSION_SEND_TO });
      setFormData({
        phone: "",
        name: "",
        businessName: "",
        email: "",
        loanAmount: "",
        businessType: "",
        message: "",
      });
      resetVerification();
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
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, faqs))}
      </script>
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-900 px-6 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[430px] sm:h-[500px] lg:inset-0 lg:h-full">
          <img
            src="/cgtmse_bg.webp"
            srcSet="/cgtmse_bg-sm.webp 900w, /cgtmse_bg.webp 1440w"
            sizes="100vw"
            alt={SEO_PAGE.imageAlt}
            width={1440}
            height={961}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_35%] lg:object-center"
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
          <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(187,247,208,0.22),transparent)]" />
          <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(220,252,231,0.25),transparent)]" />
          <div className="absolute right-[38%] top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full border border-navy/5 lg:block" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/scheme"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-navy"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-navy-mid shadow-sm sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                CGTMSE Credit Guarantee Scheme
              </span>
              <h1
                className="mt-5 max-w-2xl font-display text-[clamp(2.3rem,5.8vw,4.35rem)] font-black leading-[1.06] tracking-tight text-white"
              >
                CGTMSE Scheme: Grow Your Business,{" "}
                <span className="block highlight">Not Your Collateral.</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white sm:text-base sm:leading-8">
                Get access to eligible business credit without collateral
                security or third-party guarantees through the CGTMSE scheme.
              </p>

              <a
                href="#enquiry"
                className="btn-3d mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-navy/20 hover:from-green-700 hover:to-green-600 sm:w-auto sm:text-base"
              >
                Check Your Eligibility
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-white">
                Share your details and our team will help you understand your
                eligibility.
              </p>
              <p className="mt-2 max-w-lg text-[11px] leading-relaxed text-white">
                Eligibility, credit appraisal and sanction depend on the
                participating lender and applicable scheme conditions.
              </p>
            </div>

            <div
              ref={fundingCardRef}
              onPointerEnter={handleFundingCardPointerEnter}
              onPointerMove={handleFundingCardPointerMove}
              onPointerLeave={handleFundingCardPointerLeave}
              className="group relative mx-auto w-full max-w-xl [perspective:1200px] lg:ml-auto"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-green-400/15 via-green-300/5 to-amber-300/15" aria-hidden="true" />
              <div
                className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/15 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-6 text-white shadow-[0_24px_50px_-16px_rgba(2,6,23,0.6),0_10px_24px_-12px_rgba(34,197,94,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-green-100/40 group-hover:shadow-[0_42px_85px_-18px_rgba(2,6,23,0.78),0_22px_45px_-16px_rgba(34,197,94,0.58)] motion-reduce:transition-none sm:p-9"
                style={{
                  transform:
                    "rotateX(var(--card-rotate-x, 0deg)) rotateY(var(--card-rotate-y, 0deg)) translateZ(var(--card-elevation, 0px))",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-2 -top-10 h-48 w-48 rounded-full border border-white/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(187,247,208,0.14),transparent)]" aria-hidden="true" />
                <div
                  className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] border border-white/0 transition-colors duration-300 group-hover:border-green-100/35 motion-reduce:transition-none"
                  aria-hidden="true"
                />

                <div
                  className="relative z-10"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200/20 bg-emerald-300/15 text-emerald-200 shadow-lg shadow-emerald-950/15">
                        <ShieldCheck size={26} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-100 sm:text-sm">
                        CGTMSE Support
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-white/55">
                      Eligible facilities
                    </span>
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-green-100/80 sm:mt-9">
                    Credit facilities up to
                  </p>
                  <p
                    className="mt-2 font-display text-[clamp(3.75rem,11vw,6.75rem)] font-black leading-[0.9] tracking-[-0.06em] text-white drop-shadow-lg"
                    style={{
                      transform: "translateZ(18px)",
                      textShadow: "0 0 26px rgba(153,246,228,0.12)",
                    }}
                  >
                    ₹10
                    <span className="mt-1 block text-[0.48em] tracking-[0.16em] text-green-500">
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
                      className="mt-0.5 shrink-0 text-green-200"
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
            <h2 className="section-title mt-2">Understand the <span className="highlight">Support</span> </h2>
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
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EB] text-navy">
                  <Icon size={21} aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-navy">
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

      <HowItWorksTimeline />

      {/* <SchemeGuideSection guide={schemeSeoGuides.cgtmse} /> */}

      <section id="enquiry" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="eyebrow">Enquiry</span>
            <h2 className="section-title mt-2">Let’s discuss your <span className="highlight">requirements</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your mobile number and our team can help you understand
              possible next steps. Other details are optional.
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
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    CGTMSE Enquiry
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
                    <div className="relative">
                      <input
                        id="cgtmse-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={updateField("phone")}
                        onBlur={() => verifyMobile(formData.phone)}
                        placeholder="+91 98765 43210"
                        aria-describedby="cgtmse-phone-help"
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
                    <p id="cgtmse-phone-help" className="mt-1.5 text-xs text-slate-500">
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="cgtmse-name" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="cgtmse-name"
                      type="text"
                      autoComplete="name"
                      required
                      // pattern=".*\\S.*"
                      title="Enter your full name."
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

      <section className="py-16 px-6 border-t border-slate-200 bg-white/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="eyebrow">Scheme Guidance</div>
            <h2 className="section-title">
              Frequently asked questions
            </h2>
            <p className="text-slate-600 mt-2 font-medium text-sm">
              Answers about collateral requirements, eligibility, and how CGTMSE support works.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `cgtmse-faq-answer-${index}`;

              return (
                <div
                  key={question}
                  className={`bg-white rounded-xl overflow-hidden transition-all duration-300 border border-slate-200 shadow-xs ${isOpen ? "ring-2 ring-green-500" : ""
                    }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="w-full text-left p-5 flex items-center justify-between gap-3 cursor-pointer"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span className="font-bold text-slate-900 text-sm sm:text-base">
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
                    className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-60 pb-5 px-5" : "max-h-0"
                      }`}
                  >
                    <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                      {answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/scheme"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy transition hover:text-navy"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Explore other schemes
            </Link>
          </div>
        </div>
      </section>

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
