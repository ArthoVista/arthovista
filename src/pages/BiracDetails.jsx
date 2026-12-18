import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Beaker,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Dna,
  FlaskConical,
  Lightbulb,
  Microscope,
  Sprout,
  LoaderCircle,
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

const SEO_PAGE = publicSeoPages.birac;
const API_URL = "/api/contact";
const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-[#060b18] focus:outline-none focus:ring-2 focus:ring-[#060b18]/15";

function useHeroCardTilt() {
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
    if (canTilt(event)) scheduleStyles({ "--hero-lift": "8px" });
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
      "--hero-tilt-x": `${(0.5 - y) * 8}deg`,
      "--hero-tilt-y": `${(x - 0.5) * 8}deg`,
      "--hero-lift": "8px",
    });
  };

  const onPointerLeave = () =>
    scheduleStyles({
      "--hero-tilt-x": "0deg",
      "--hero-tilt-y": "0deg",
      "--hero-lift": "0px",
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

const supportHighlights = [
  {
    icon: CircleDollarSign,
    title: "Grant-in-aid",
    description:
      "Up to ₹50 lakh for eligible project expenses, subject to the call guidelines and BIRAC approval.",
  },
  {
    icon: Clock3,
    title: "Up to 18 months",
    description:
      "A focused project period to develop and validate an early-stage biotechnology proof of concept.",
  },
  {
    icon: ArrowDownRight,
    title: "Milestone-based release",
    description:
      "Funding is released in stages against approved project milestones, progress and reporting.",
  },
];

const focusAreas = [
  { icon: Microscope, label: "Healthcare and life sciences" },
  { icon: FlaskConical, label: "Diagnostics, drugs and vaccines" },
  { icon: Dna, label: "Medical devices and biotechnology" },
  { icon: Sprout, label: "Agriculture and industrial biotech" },
  { icon: Beaker, label: "Environment, sanitation and clean energy" },
  { icon: Lightbulb, label: "Commercially promising biotech ideas" },
];

const eligibilityPoints = [
  {
    number: "01",
    title: "Bring an early-stage biotech idea",
    description:
      "BIG is intended for innovative biotechnology ideas with a clear path from ideation toward proof of concept and commercial potential.",
  },
  {
    number: "02",
    title: "Meet the applicant requirements",
    description:
      "Eligible applicants may include Indian citizens applying as individuals, or qualifying Indian companies and LLPs. Call-specific citizenship, incorporation-age and ownership conditions apply.",
  },
  {
    number: "03",
    title: "Plan for incubation and milestones",
    description:
      "Applicants should identify a preferred incubator and prepare a credible technical work plan, budget and measurable milestones. Incubator documentation may be needed for final approval.",
  },
];

const applicationSteps = [
  {
    number: "01",
    title: "Check the live BIG call",
    description:
      "Review BIRAC's latest call notice, dates and current eligibility rules before preparing an application.",
  },
  {
    number: "02",
    title: "Shape the proof-of-concept plan",
    description:
      "Set out the unmet need, innovation, technical approach, project budget and milestone-based outcomes.",
  },
  {
    number: "03",
    title: "Apply and complete assessment",
    description:
      "Submit through the official process and respond to BIRAC's technical, eligibility and incubator requirements.",
  },
];

const faqs = [
  {
    question: "What is the BIRAC BIG scheme?",
    answer:
      "The Biotechnology Ignition Grant (BIG) is a BIRAC programme that supports early-stage biotechnology ideas with potential to become commercial products or technologies, helping applicants progress from ideation toward proof of concept.",
  },
  {
    question: "How much grant can an applicant receive?",
    answer:
      "BIRAC's BIG scheme provides grant-in-aid of up to ₹50 lakh for a project period of up to 18 months. The amount is not automatic: it depends on the proposal, eligible costs, current call conditions and BIRAC's assessment.",
  },
  {
    question: "Is the BIG funding a loan?",
    answer:
      "BIG assistance is grant-in-aid, not a standard business loan. It is subject to an approved proposal, grant agreement, permitted use of funds, milestones and reporting requirements.",
  },
  {
    question: "Who can apply for a BIG grant?",
    answer:
      "The scheme may accept eligible Indian citizens applying as individuals and qualifying Indian companies or LLPs. Citizenship, incorporation-age, Indian ownership, incubator and other requirements are set out in the current BIG guidelines and call notice.",
  },
  {
    question: "Are BIG applications open throughout the year?",
    answer:
      "No. Applications are invited through specific calls. Check BIRAC's official BIG page for current or upcoming call announcements and deadlines; this page does not represent that a call is open.",
  },
  {
    question: "Does an advisory enquiry guarantee a grant?",
    answer:
      "No. ArthoVista can help you understand readiness and prepare for the process, but only BIRAC determines eligibility, selection and grant approval. An enquiry or application does not guarantee funding.",
  },
];

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mb-10 max-w-3xl">
      <span
        className={`text-xs font-extrabold uppercase tracking-[0.18em] ${light ? "text-emerald-200" : "text-emerald-700"
          }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-3xl font-black leading-tight sm:text-4xl ${light ? "text-white" : "text-slate-950"
          }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base ${light ? "text-white/70" : "text-slate-600"
            }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function BiracDetails() {
  const heroCardTilt = useHeroCardTilt();
  const [openFaq, setOpenFaq] = useState(0);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    startupName: "",
    applicantType: "",
    focusArea: "",
    location: "",
    projectDescription: "",
  });
  const [errors, setErrors] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const submitLockRef = useRef(false);
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "birac_enquiry_form",
      formName: "birac_scheme_enquiry",
      serviceName: "BIRAC BIG Grant Scheme Enquiry",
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
    if (field === "name" || field === "phone" || field === "email") {
      setErrors((current) =>
        current[field] ? { ...current, [field]: getFieldError(field, value) } : current
      );
    }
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
    if (submitLockRef.current || status === "loading") return;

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
      "BIRAC BIG Grant Scheme enquiry",
      `Startup / organization: ${formData.startupName.trim() || "Not provided"}`,
      `Applicant type: ${formData.applicantType || "Not provided"}`,
      `Project focus: ${formData.focusArea || "Not provided"}`,
      `State / location: ${formData.location.trim() || "Not provided"}`,
      `Project idea: ${formData.projectDescription.trim() || "Not provided"}`,
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "BIRAC BIG Grant Scheme Enquiry",
          message: enquiryDetails,
          source: "birac-scheme-page",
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
      setFormData({
        name: "",
        phone: "",
        email: "",
        startupName: "",
        applicantType: "",
        focusArea: "",
        location: "",
        projectDescription: "",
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
    <div className="bg-[#F5F3EB] text-slate-800">
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, faqs))}
      </script>

      <section className="relative isolate overflow-hidden bg-[#071b2d] px-6 py-10 text-white sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[430px] sm:h-[500px] lg:inset-0 lg:h-full">
          <img
            src="/birac_bg.webp"
            srcSet="/birac_bg-sm.webp 900w, /birac_bg.webp 1440w"
            sizes="100vw"
            alt={SEO_PAGE.imageAlt}
            width={1440}
            height={960}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_40%] lg:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(110deg, rgba(12, 18, 28, 0.76), rgba(16, 24, 34, 0.62), rgba(8, 15, 21, 0.42))",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071b2d] via-[#071b2d]/75 to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>
        <div
          className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full border border-emerald-300/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-4 top-16 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.14),transparent)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/scheme"
            className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-100 sm:text-xs">
                <Dna size={15} aria-hidden="true" />
                BIRAC · Biotechnology Ignition Grant
              </span>
              <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.04] tracking-tight text-white">
                BIRAC BIG Grant: Move Your Biotech Idea{" "}
                <span className="highlight">Toward Proof of Concept</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                Explore BIRAC&apos;s BIG scheme for early-stage biotechnology
                innovation, with grant-in-aid support for eligible projects
                from ideation toward proof of concept.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3.5 text-sm font-extrabold text-[#071b2d] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Check your Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#scheme"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore the grant
                </a>
              </div>
              <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/55">
                Selection is competitive. Grant amount, eligibility and call
                availability are determined by BIRAC&apos;s current guidelines.
              </p>
            </div>

            <div
              ref={heroCardTilt.ref}
              onPointerEnter={heroCardTilt.onPointerEnter}
              onPointerMove={heroCardTilt.onPointerMove}
              onPointerLeave={heroCardTilt.onPointerLeave}
              className="relative [perspective:1200px]"
            >
              <aside
                style={{
                  transform:
                    "rotateX(var(--hero-tilt-x, 0deg)) rotateY(var(--hero-tilt-y, 0deg)) translateZ(var(--hero-lift, 0px))",
                  transformStyle: "preserve-3d",
                }}
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-7 shadow-2xl shadow-black/20 transition-transform duration-200 ease-out motion-reduce:transition-none sm:p-9"
              >
                <div
                  className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-emerald-200/10"
                  aria-hidden="true"
                />
                <div
                  className="relative"
                  style={{
                    transform: "translateZ(18px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/10 text-emerald-200">
                    <CircleDollarSign size={25} aria-hidden="true" />
                  </span>
                  <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-200">
                    BIRAC BIG grant-in-aid
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-white">
                    Funding up to
                  </p>
                  <p className="mt-1 font-display text-6xl font-black tracking-tight text-white sm:text-7xl">
                    ₹50<span className="text-orange-500">L</span>
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
                    For eligible biotechnology projects, for up to 18 months.
                    Support is milestone-based and subject to approval.
                  </p>
                  <div className="mt-7 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                    <div className="flex items-start gap-2 text-sm font-semibold text-white/85">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-emerald-300"
                        aria-hidden="true"
                      />
                      Grant-in-aid, not a standard loan
                    </div>
                    <div className="flex items-start gap-2 text-sm font-semibold text-white/85">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-emerald-300"
                        aria-hidden="true"
                      />
                      Milestone-based fund release
                    </div>
                  </div>
                  <p className="mt-5 text-[11px] leading-relaxed text-white/45">
                    ₹50 lakh is the scheme ceiling, not a guaranteed award.
                    Approved funding depends on proposal assessment and current
                    BIG guidelines.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="scheme" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The opportunity"
            title={<>Early-stage <span className="text-orange-500">biotech support</span>, at a glance</>}
            description="BIG is built to help translate promising biotechnology ideas into proof of concept and commercially relevant solutions."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {supportHighlights.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who should explore BIG?"
              title={<>For ideas with a <span className="text-orange-500">biotech</span> pathway</>}
              description="Use these broad signals to decide whether to review the current BIG call and detailed eligibility rules."
            />

          </div>
          <div className="space-y-3">
            {eligibilityPoints.map(({ number, title, description }) => (
              <article
                key={number}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071b2d] font-display text-xs font-black tracking-wider text-emerald-200">
                  {number}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Innovation domains"
            title={<> <span className="text-orange-500">Biotech ideas</span> across multiple sectors</>}
            description="BIRAC's BIG programme considers high-potential biotechnology innovation. Check the latest call for its precise scope and exclusions."
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-700 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Icon size={19} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Your application journey"
            title={<>Prepare before the <span className='text-orange-500'>BIG call</span></>}
            description="A clear preparation path helps you assess fit and build a strong, evidence-led proposal."
            light
          />
          <div className="grid gap-4 md:grid-cols-3">
            {applicationSteps.map(({ number, title, description }) => (
              <article
                key={number}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"
              >
                <span className="font-display text-sm font-black tracking-[0.16em] text-emerald-200">
                  STEP {number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-white/45">
            Call dates and application windows change. Confirm the latest
            information on BIRAC&apos;s official website.
          </p>
        </div>
      </section>

      {/* <SchemeGuideSection guide={schemeSeoGuides.birac} /> */}

      <section className="bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
              BIRAC BIG guidance
            </span>
            <h2 className="mt-3 font-display text-3xl font-black text-slate-950 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Get the key details on grant size, eligibility and application
              calls.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `birac-faq-answer-${index}`;

              return (
                <article
                  key={question}
                  className={`overflow-hidden rounded-xl border bg-white shadow-sm transition ${isOpen
                    ? "border-emerald-300 ring-2 ring-emerald-500/15"
                    : "border-slate-200"
                    }`}
                >
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span className="text-sm font-bold text-slate-900 sm:text-base">
                        {question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-emerald-700 transition-transform ${isOpen ? "rotate-180" : ""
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
                    <p className="border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
                      {answer}
                    </p>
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
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
              BIRAC BIG scheme enquiry
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
              Tell us about your <span className="text-orange-500">biotech project</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Share a few details so our advisory team can discuss your BIG
              readiness, project stage and preparation needs.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Project-stage and BIG fit discussion",
                "Proof-of-concept planning guidance",
                "Application preparation and documentation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  {item}
                </div>
              ))}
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
                <h3 className="mt-5 font-display text-xl font-bold text-slate-950">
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
                  className="mt-5 text-sm font-bold text-emerald-800 underline underline-offset-4"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    Request a BIG scheme assessment
                  </h3>
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-rose-600">*</span> Required
                  </p>
                </div>

                {status === "error" && feedback && (
                  <div
                    className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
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
                  <div>
                    <label
                      htmlFor="birac-name"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="birac-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      onBlur={() => validateField("name")}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "birac-name-error" : undefined
                      }
                      className={inputClassName}
                    />
                    {errors.name && (
                      <p
                        id="birac-name-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="birac-phone"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="birac-phone"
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
                        aria-describedby={
                          errors.phone ? "birac-phone-error" : undefined
                        }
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
                    {errors.phone && (
                      <p
                        id="birac-phone-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="birac-email"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Email Address{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="birac-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@startup.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "birac-email-error" : undefined
                      }
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p
                        id="birac-email-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="birac-startup"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Startup / Organization{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="birac-startup"
                      type="text"
                      autoComplete="organization"
                      value={formData.startupName}
                      onChange={updateField("startupName")}
                      placeholder="Startup or organization"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="birac-applicant-type"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Applicant Type{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="birac-applicant-type"
                      value={formData.applicantType}
                      onChange={updateField("applicantType")}
                      className={inputClassName}
                    >
                      <option value="">Select applicant type</option>
                      <option value="Individual">Individual</option>
                      <option value="Company / Startup">Company / Startup</option>
                      <option value="LLP">LLP</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="birac-focus"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Project Focus{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="birac-focus"
                      value={formData.focusArea}
                      onChange={updateField("focusArea")}
                      className={inputClassName}
                    >
                      <option value="">Select a focus area</option>
                      <option value="Healthcare / Life Sciences">
                        Healthcare / Life Sciences
                      </option>
                      <option value="Diagnostics / Medical Devices">
                        Diagnostics / Medical Devices
                      </option>
                      <option value="Agriculture / Industrial Biotech">
                        Agriculture / Industrial Biotech
                      </option>
                      <option value="Environment / Clean Energy">
                        Environment / Clean Energy
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="birac-location"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      State / Location{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="birac-location"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.location}
                      onChange={updateField("location")}
                      placeholder="State or city"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="birac-project"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Tell Us About Your Project{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="birac-project"
                      rows={3}
                      value={formData.projectDescription}
                      onChange={updateField("projectDescription")}
                      placeholder="Briefly describe your biotechnology idea or proof-of-concept plan."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      Sending enquiry…
                    </>
                  ) : (
                    <>
                      Submit BIRAC BIG Enquiry
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs leading-relaxed text-slate-500">
                  We&apos;ll use your details to respond to this enquiry. This form
                  does not submit an application to BIRAC or guarantee grant
                  approval.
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
