import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  HandCoins,
  Landmark,
  Lightbulb,
  LockKeyhole,
  Network,
  Phone,
  ReceiptText,
  Sparkles,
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
const SEO_PAGE = publicSeoPages.startupIndia;
const PAGE_TITLE = SEO_PAGE.title;
const PAGE_DESCRIPTION = SEO_PAGE.description;
const CANONICAL_URL = SEO_PAGE.canonical;

const processSteps = [
  {
    icon: Lightbulb,
    title: "Startup assessment",
    description: "Clarify the innovation, stage, market need and capital requirement.",
  },
  {
    icon: BadgeCheck,
    title: "Eligibility verification",
    description:
      "Review DPIIT recognition and the separate SISFS-specific conditions.",
  },
  {
    icon: FileText,
    title: "Documentation",
    description:
      "Prepare the pitch deck, business plan, milestones and financial projections.",
  },
  {
    icon: Landmark,
    title: "Incubator application",
    description:
      "Applications for the latest notified SISFS cohort were submitted through the official portal.",
  },
  {
    icon: ClipboardCheck,
    title: "Evaluation and selection",
    description:
      "The incubator evaluates the proposal and decides whether to recommend support.",
  },
  {
    icon: Banknote,
    title: "Funding and monitoring",
    description:
      "Selected startups receive approved assistance against milestones and reporting requirements.",
  },
];

const faqs = [
  {
    question: "What is the Startup India Seed Fund Scheme (SISFS)?",
    answer:
      "SISFS is a Government of India initiative by DPIIT that channels early-stage financial support through selected incubators for proof of concept, prototypes, product trials, market entry, and commercialization.",
  },
  {
    question: "How much funding can a startup receive under SISFS?",
    answer:
      "The scheme provides grant assistance up to ₹20 lakh for validation and prototype activities, and debt or convertible/debt-linked investment up to ₹50 lakh for market entry and scaling. These are separate tracks, not a guaranteed combined award.",
  },
  {
    question: "Who is eligible for the Startup India Seed Fund Scheme?",
    answer:
      "Applicants must be DPIIT-recognised startups incorporated not more than 2 years ago, using technology in their core business, with at least 51% Indian promoter shareholding, and must not have received over ₹10 lakh from other Central or State government schemes.",
  },
  {
    question: "Is the ₹20 lakh assistance a grant?",
    answer:
      "Yes. Up to ₹20 lakh may be provided as a grant for validation of proof of concept, prototype development, or product trials, released in milestone-based instalments as approved by the incubator.",
  },
  {
    question: "Is the ₹50 lakh assistance a subsidy or loan?",
    answer:
      "It is not a grant or subsidy. It is provided via convertible debentures, debt, or debt-linked instruments at an interest rate not exceeding the prevailing repo rate, with up to 60 months tenure and up to 12 months moratorium.",
  },
  {
    question: "Can ArthoVista help with DPIIT recognition, documents, and pitch decks?",
    answer:
      "Our advisory team helps founders review eligibility, obtain DPIIT Startup Recognition, organize business documents, and prepare pitch decks or project plans. We do not guarantee incubator selection, tax approval, or funding.",
  },
];

const sectorOptions = [
  "Manufacturing & Engineering",
  "Information Technology / SaaS",
  "Healthcare & Biotechnology",
  "Agriculture & Food Processing",
  "Education / EdTech",
  "E-commerce",
  "Renewable Energy",
  "Other",
];

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#172033] placeholder:text-slate-400 shadow-sm transition focus:border-[#060b18] focus:outline-none focus:ring-2 focus:ring-[#060b18]/20";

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
    !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  const onPointerEnter = (event) => {
    if (canTilt(event)) scheduleStyles({ "--lift": "8px" });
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
      "--tilt-x": `${(0.5 - y) * 10}deg`,
      "--tilt-y": `${(x - 0.5) * 12}deg`,
      "--lift": "8px",
    });
  };

  const onPointerLeave = () =>
    scheduleStyles({
      "--tilt-x": "0deg",
      "--tilt-y": "0deg",
      "--lift": "0px",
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
    onPointerMove,
    onPointerLeave,
    onPointerEnter,
  };
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
      <span
        className={`text-xs font-extrabold uppercase tracking-[0.18em] ${light ? "text-[#bbf7d0]" : "text-[#060b18]"
          }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-3xl font-black leading-tight sm:text-4xl ${light ? "text-white" : "text-[#0d172e]"
          }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base ${light ? "text-white/75" : "text-[#64748B]"
            }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

export default function StartupIndiaDetails() {
  useDocumentMetadata(PAGE_TITLE, PAGE_DESCRIPTION, {
    canonical: CANONICAL_URL,
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
    heroImage: SEO_PAGE.heroImage,
  });

  const cardTilt = useCardTilt();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    startupName: "",
    projectCost: "",
    location: "",
    sector: "",
    consent: false,
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    consent: "",
  });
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
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "startup_india_enquiry_form",
      formName: "startup_india_scheme_enquiry",
      serviceName: "Startup India Seed Fund",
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
    const value =
      field === "consent" ? event.target.checked : event.target.value;
    trackFieldInteraction(field, value);
    setFormData((current) => ({ ...current, [field]: value }));
    if (field === "phone" && verifyStatus !== "idle") resetVerification();
    if (field === "name" || field === "phone" || field === "email") {
      setErrors((current) => ({
        ...current,
        [field]: getFieldError(field, value),
      }));
    }
    if (field === "consent" && value) {
      setErrors((current) => ({ ...current, consent: "" }));
    }
    setStatus((current) => (current === "error" ? "idle" : current));
    setFeedback("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLockRef.current || status === "loading") return;

    const nextErrors = {
      name: getFieldError("name", formData.name),
      phone: getFieldError("phone", formData.phone),
      email: getFieldError("email", formData.email),
      consent: formData.consent ? "" : "Please accept the privacy note to continue.",
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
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
      "Startup India Seed Fund Scheme enquiry",
      `Startup / business name: ${formData.startupName.trim() || "Not provided"}`,
      `Project cost: ${formData.projectCost.trim() || "Not provided"}`,
      `State / location: ${formData.location.trim() || "Not provided"}`,
      `Business sector: ${formData.sector || "Not provided"}`,
      "Applicant requested an eligibility and documentation assessment.",
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "Startup India Seed Fund",
          message: enquiryDetails,
          source: "startup-india-seed-fund-page",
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
        name: "",
        phone: "",
        email: "",
        startupName: "",
        projectCost: "",
        location: "",
        sector: "",
        consent: false,
      });
      setErrors({ name: "", phone: "", email: "", consent: "" });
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
    <div className="text-[#172033]">
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, faqs))}
      </script>

      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#0d172e] px-6 pt-6 pb-12 text-white sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[430px] sm:h-[500px] lg:inset-0 lg:h-full">
          <img
            src="/startup_bg.webp"
            srcSet="/startup_bg-sm.webp 900w, /startup_bg.webp 1440w"
            sizes="100vw"
            alt={SEO_PAGE.imageAlt}
            width={1440}
            height={959}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[56%_45%] lg:object-center"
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
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d172e] via-[#0d172e]/75 to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/scheme"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0d172e]/75 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-sm sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                Startup India <span className="text-[#bbf7d0]">|</span> DPIIT recognised
              </span>
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-black leading-[1.06] tracking-tight text-white">
                Startup India Seed Fund Scheme (SISFS) for{" "}
                <span className="text-orange-500">
                  Early-Stage Startups
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                Explore seed funding opportunities to transform innovative
                ideas into scalable businesses through prototype development,
                product trials and market expansion.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#060b18]/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Check Your Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>

              </div>

              <div className="mt-5 flex max-w-2xl flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-white/85">
                {[
                  "Up to ₹20 Lakh Grant",
                  "Up to ₹50 Lakh Debt Funding",
                  "DPIIT Startup Recognition",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      size={12}
                      className="shrink-0 text-[#22c55e]"
                      aria-hidden="true"
                    />
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-3 max-w-lg text-[11px] leading-relaxed text-white/60">
                The published SISFS cohort closed on 31 May 2026. Check the
                official portal for future notices.
              </p>
            </div>

            <div
              ref={cardTilt.ref}
              onPointerMove={cardTilt.onPointerMove}
              onPointerLeave={cardTilt.onPointerLeave}
              onPointerEnter={cardTilt.onPointerEnter}
              className="group relative [perspective:1400px]"
            >
              <aside
                style={{
                  transform:
                    "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateZ(var(--lift, 0px))",
                  transformStyle: "preserve-3d",
                }}
                className="relative isolate overflow-hidden rounded-3xl border border-white/15 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-5 text-white shadow-[0_30px_70px_-24px_rgba(6,11,24,0.85),0_12px_30px_-16px_rgba(34,197,94,0.55)] transition-transform duration-150 ease-out motion-reduce:transition-none sm:p-6"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(34,197,94,0.22),transparent)]"
                  aria-hidden="true"
                />
                <div
                  className="relative z-10"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f1f5f9]">
                    <Sparkles size={13} aria-hidden="true" />
                    Startup India benefits
                  </span>
                  <h2 className="mt-3 max-w-md font-display text-lg font-black leading-tight sm:text-xl">
                    Funding and tax benefits
                  </h2>

                  <div className="mt-4 grid gap-3 sm:grid-cols-[1.05fr_0.95fr]">
                    <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-3 shadow-lg shadow-black/10 sm:p-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#060b18]/15 text-[#bbf7d0] shadow-lg shadow-[#060b18]/35">
                        <CircleDollarSign size={18} aria-hidden="true" />
                      </span>
                      <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#f1f5f9]">
                        Up to funding
                      </p>
                      <p className="mt-1 font-display text-3xl font-black tracking-tight sm:text-4xl">
                        ₹50 Lakh
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-white/55">
                        Debt / convertible instruments
                      </p>
                      <p className="mt-2 text-[11px] leading-4 text-white/70">
                        For market entry and scaling through selected incubators.
                      </p>
                      <p className="mt-3 border-t border-white/10 pt-2 text-[11px] font-semibold leading-4 text-white/85">
                        Grant support up to ₹20 Lakh for validation and
                        prototypes.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/20 bg-white/[0.13] p-3 shadow-lg shadow-black/10 sm:p-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#060b18]/15 text-[#bbf7d0]">
                        <ReceiptText size={18} aria-hidden="true" />
                      </span>
                      <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f1f5f9]">
                        Section 80-IAC
                      </p>
                      <p className="mt-1 font-display text-xl font-black leading-tight sm:text-2xl">
                        100% Tax Deduction
                      </p>
                      <p className="mt-2 text-[11px] leading-4 text-white/75">
                        Eligible startups may claim a 100% deduction on profits
                        for 3 consecutive years out of 10, subject to separate
                        approval.
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3">
                    <p className="max-w-xs text-[10px] leading-relaxed text-white/55">
                      Subject to eligibility, incubator evaluation and approval.
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-24 bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={<><span className="text-green-500">Scheme overview</span></>}
            title={<>Understanding the <span className="text-orange-500">Startup India Seed Fund Scheme</span></>}
            description="SISFS was designed to bridge early-stage funding gaps, helping startups validate an idea and build a route to market."
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div className="space-y-4">
              {[
                {
                  icon: Lightbulb,
                  title: "Built for early validation",
                  text: "Support can help with proof of concept, prototype development, product testing and market readiness.",
                },
                {
                  icon: Network,
                  title: "Funding through incubators",
                  text: "Selected incubators assess applications, make funding decisions and monitor approved milestones.",
                },
                {
                  icon: HandCoins,
                  title: "Two distinct instruments",
                  text: "Grant support and debt or convertible instruments serve different stages and purposes; neither is automatic.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="flex gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F3EB] text-[#060b18]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#0d172e]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#64748B]">{text}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mt-3 font-display text-2xl font-black text-[#0d172e]">
                DPIIT recognition and SISFS are separate steps.
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#64748B]">
                DPIIT recognition identifies a qualifying startup under the
                Startup India framework. SISFS funding required a separate
                application to an incubator and a competitive selection
                decision. A tax deduction under Section 80-IAC is also a
                separate application.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="process"
        className="scroll-mt-24 relative isolate overflow-hidden bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 sm:py-20"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#22c55e]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={<><span className="text-green-500">How it works</span></>}
            title="Your Startup Funding Journey"
            description="A clear advisory workflow, from understanding your readiness to preparing a complete submission."
            light
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="relative rounded-2xl border border-white/15 bg-white/[0.08] p-5 text-white shadow-lg shadow-black/10 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#060b18] to-[#22c55e] text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-black tracking-[0.15em] text-[#bbf7d0]">
                    STEP 0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-white/55">
            The published application window for the current SISFS cohort closed
            31 May 2026. This process overview does not indicate that
            applications are currently open.
          </p>
        </div>
      </section>

      {/* <SchemeGuideSection guide={schemeSeoGuides.startupIndia} /> */}

      <section className="bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow={<><span className="text-green-500">START-UP INDIA guidance</span></>}
            title="Frequently asked questions"
            description="Clear answers about scheme funding and advisory support."
          />
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `startup-faq-answer-${index}`;
              return (
                <article
                  key={question}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${isOpen
                    ? "border-[#22c55e]/50 ring-2 ring-[#22c55e]/15"
                    : "border-[#e2e8f0]"
                    }`}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span className="text-sm font-bold text-[#0d172e] sm:text-base">
                      {question}
                    </span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#060b18] transition-transform ${isOpen ? "rotate-180" : ""
                        }`}
                      aria-hidden="true"
                    />
                  </button>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span className="text-sm font-bold text-[#0d172e] sm:text-base">
                        {question}
                      </span>
                      <ChevronDown
                        size={19}
                        className={`shrink-0 text-[#060b18] transition-transform ${isOpen ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={answerId} className="px-5 pb-5">
                      <p className="border-t border-[#e2e8f0] pt-4 text-sm leading-6 text-[#64748B]">
                        {answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.17em] text-green-500">
              Startup advisory enquiry
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#0d172e] sm:text-4xl">
              Let&apos;s Take Your Startup to the <span className="text-orange-500">Next Level</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#64748B]">
              Share your project details with our advisory team to explore
              eligibility and prepare for future funding opportunities.
            </p>
            <div className="mt-6 space-y-3">
              {[
                [Check, "Startup eligibility assessment"],
                [Check, "Business plan and pitch deck assistance"],
                [Check, "Documentation support"],
                [Check, "Application guidance"],
              ].map(([Icon, text]) => (
                <div key={text} className="flex items-center gap-3 text-sm font-semibold text-[#334155]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#060b18]/10 text-[#060b18]">
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  {text}
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-4 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-2">
                <Phone size={14} aria-hidden="true" /> We&apos;ll call you back
              </span>
              <span className="inline-flex items-center gap-2">
                <LockKeyhole size={14} aria-hidden="true" /> Your details stay private
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-5 shadow-[0_25px_70px_-45px_rgba(17,28,58,0.4)] sm:p-8">
            {status === "success" ? (
              <div className="py-10 text-center" role="status">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#060b18]/10 text-[#060b18]">
                  <CheckCircle2 size={30} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-black text-[#0d172e]">
                  Enquiry received
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">{feedback}</p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                    clearEnquirySuccessParam();
                  }}
                  className="mt-5 text-sm font-bold text-[#060b18] underline underline-offset-4"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-[#0d172e]">
                    Request a Startup Assessment
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    <span className="font-bold text-rose-600">*</span> Required
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="startup-applicant-name" className="mb-1.5 block text-sm font-bold text-[#172033]">
                      Applicant Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="startup-applicant-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby="startup-name-error"
                      className={inputClassName}
                    />
                    {errors.name && <p id="startup-name-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="startup-mobile" className="mb-1.5 block text-sm font-bold text-[#172033]">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="startup-mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={updateField("phone")}
                        onBlur={() => verifyMobile(formData.phone)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby="startup-mobile-help startup-mobile-error"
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
                    <p id="startup-mobile-help" className="mt-1 text-xs text-[#64748B]">10-digit Indian number; +91 is optional.</p>
                    {errors.phone && <p id="startup-mobile-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="startup-email" className="mb-1.5 block text-sm font-bold text-[#172033]">
                      Email Address <span className="font-normal text-[#64748B]">(Optional)</span>
                    </label>
                    <input
                      id="startup-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby="startup-email-error"
                      className={inputClassName}
                    />
                    {errors.email && <p id="startup-email-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="startup-name" className="mb-1.5 block text-sm font-bold text-[#172033]">
                      Startup / Business Name <span className="font-normal text-[#64748B]">(Optional)</span>
                    </label>
                    <input
                      id="startup-name"
                      type="text"
                      autoComplete="organization"
                      required
                      value={formData.startupName}
                      onChange={updateField("startupName")}
                      placeholder="Your startup name"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="startup-project-cost" className="mb-1.5 block text-sm font-bold text-[#172033]">
                      Project Cost (₹) <span className="font-normal text-[#64748B]">(Optional)</span>
                    </label>
                    <input
                      id="startup-project-cost"
                      type="text"
                      inputMode="decimal"
                      value={formData.projectCost}
                      onChange={updateField("projectCost")}
                      placeholder="e.g. 25 lakh"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="startup-location" className="mb-1.5 block text-sm font-bold text-[#172033]">
                      State / Location <span className="font-normal text-[#64748B]">(Optional)</span>
                    </label>
                    <input
                      id="startup-location"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.location}
                      onChange={updateField("location")}
                      placeholder="State or city"
                      className={inputClassName}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="startup-sector" className="mb-1.5 block text-sm font-bold text-[#172033]">
                      Business Sector <span className="font-normal text-[#64748B]">(Optional)</span>
                    </label>
                    <select
                      id="startup-sector"
                      value={formData.sector}
                      onChange={updateField("sector")}
                      className={inputClassName}
                    >
                      <option value="">Select a sector</option>
                      {sectorOptions.map((sector) => (
                        <option key={sector} value={sector}>{sector}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#64748B]">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={updateField("consent")}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#060b18]"
                      aria-invalid={Boolean(errors.consent)}
                    />
                    <span>
                      I agree that ArthoVista may use these details to respond
                      to my enquiry. Please review our{" "}
                      <Link
                        to="/privacy-policy"
                        className="font-bold text-[#060b18] underline underline-offset-2"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1 text-xs text-rose-700" role="alert">{errors.consent}</p>}
                </div>

                {status === "error" && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">
                    {feedback}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#060b18]/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060b18] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                      Sending request…
                    </>
                  ) : (
                    <>
                      Submit Scheme Assessment
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-[11px] leading-5 text-[#64748B]">
                  This enquiry is for advisory support and does not submit an
                  application to the government scheme or guarantee approval.
                </p>
              </form>
            )}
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
