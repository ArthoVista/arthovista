import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Factory,
  Handshake,
  Landmark,
  LoaderCircle,
  PackageCheck,
  Snowflake,
  Truck,
  Warehouse,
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
const SEO_PAGE = publicSeoPages.naiff;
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
    icon: BadgeCheck,
    title: "3% interest subvention",
    description:
      "Eligible loans may receive a 3% per annum interest subvention on the supported loan amount, subject to scheme guidelines.",
  },
  {
    icon: Landmark,
    title: "Lender-backed financing",
    description:
      "Participating banks and financial institutions assess project viability and make lending decisions.",
  },
  {
    icon: Handshake,
    title: "Credit guarantee support",
    description:
      "Eligible borrowers may access credit guarantee coverage on qualifying loans up to ₹2 crore under applicable rules.",
  },
  {
    icon: ClipboardCheck,
    title: "Project preparation support",
    description:
      "The scheme portal provides a single-window process and project handholding resources for applicants.",
  },
];

const projectAreas = [
  {
    icon: Warehouse,
    title: "Warehousing & silos",
    description: "Storage infrastructure for agricultural produce.",
  },
  {
    icon: Snowflake,
    title: "Cold chain infrastructure",
    description: "Cold stores, packhouses and temperature-controlled facilities.",
  },
  {
    icon: PackageCheck,
    title: "Sorting, grading & packaging",
    description: "Post-harvest handling that improves market readiness.",
  },
  {
    icon: Truck,
    title: "Logistics & supply chains",
    description: "Eligible reefer vehicles and other supply-chain facilities.",
  },
  {
    icon: Factory,
    title: "Primary processing",
    description: "Eligible crop-specific processing and value-addition projects.",
  },
  {
    icon: Boxes,
    title: "Community farming assets",
    description: "Eligible shared assets and farm residue management projects.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Share your project",
    description:
      "Tell us what infrastructure you plan to build, where it will be located and your estimated project cost.",
  },
  {
    number: "02",
    title: "Review scheme fit",
    description:
      "Check the applicant and project eligibility, then prepare the details and documents required by the lender.",
  },
  {
    number: "03",
    title: "Apply through a lender",
    description:
      "Submit the proposal through the official single-window process and participating lending institution for assessment.",
  },
];

const faqs = [
  {
    question: "What is NAIFF (Agriculture Infrastructure Fund)?",
    answer:
      "NAIFF refers to the National Agriculture Infrastructure Financing Facility, implemented on the Government of India portal as the Agriculture Infrastructure Fund (AIF). It supports viable post-harvest management infrastructure and community farming assets through participating lenders.",
  },
  {
    question: "How does the 3% interest subvention work?",
    answer:
      "Eligible AIF loans receive an interest subvention of 3% per annum on up to ₹2 crore per project at one distinct LGD location, for a maximum of seven years, subject to current scheme conditions (including a 6-month to 2-year moratorium) and lender appraisal.",
  },
  {
    question: "Is CGTMSE credit guarantee available for NAIFF loans?",
    answer:
      "Yes. Eligible borrowers can access credit guarantee coverage under CGTMSE for loans up to ₹2 crore, with the CGTMSE guarantee fee paid directly by the Government (FPOs may also avail guarantee support via NABSanrakshan).",
  },
  {
    question: "Can a project receive a loan above ₹2 crore?",
    answer:
      "A lender may sanction a loan above ₹2 crore based on project viability and credit appraisal. However, the 3% interest subvention and government-borne CGTMSE guarantee fee remain capped at ₹2 crore per project at one location.",
  },
  {
    question: "Which projects and applicants are eligible?",
    answer:
      "Eligible applicants include farmers, agri-entrepreneurs, startups, FPOs, PACS, SHGs, JLGs, cooperative societies, and APMCs setting up warehouses, cold chains, silos, sorting/grading units, primary processing, or community farming assets.",
  },
  {
    question: "Does an enquiry guarantee a loan or subsidy?",
    answer:
      "No. Scheme eligibility, interest subvention, and credit guarantee are subject to AIF guidelines, project viability, and appraisal by the participating lender. An enquiry does not guarantee approval or funding.",
  },
];

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

const initialFormData = {
  phone: "",
  name: "",
  email: "",
  businessName: "",
  state: "",
  projectCost: "",
  projectType: "",
  projectDescription: "",
};

export default function NaiffDetails() {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState(initialFormData);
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
  const heroTilt = useCardTilt();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "naiff_enquiry_form",
      formName: "naiff_scheme_enquiry",
      serviceName: "NAIFF Scheme Enquiry",
    });

  useDocumentMetadata(SEO_PAGE.title, SEO_PAGE.description, {
    canonical: SEO_PAGE.canonical,
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
    heroImage: SEO_PAGE.heroImage,
  });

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
      `Business / organisation: ${formData.businessName.trim() || "Not provided"}`,
      `State: ${formData.state.trim() || "Not provided"}`,
      `Project type: ${formData.projectType.trim() || "Not provided"}`,
      `Estimated project cost: ${formData.projectCost.trim() || "Not provided"}`,
      `Project description: ${formData.projectDescription.trim() || "Not provided"}`,
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "NAIFF Scheme Enquiry",
          message: enquiryDetails,
          source: "naiff-scheme-page",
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
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[430px] sm:h-[500px] lg:inset-0 lg:h-full">
          <img
            src="/naiff_bg.webp"
            srcSet="/naiff_bg-sm.webp 900w, /naiff_bg.webp 1440w"
            sizes="100vw"
            alt={SEO_PAGE.imageAlt}
            width={1440}
            height={960}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[42%_55%] lg:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(10, 10, 10, 0.62), rgba(28, 28, 32, 0.45), rgba(45, 45, 50, 0.25))",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy via-navy/75 to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>
        <div
          className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full border border-[#ea580c]/20"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" aria-hidden="true" />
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
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200/30 bg-[#0d172e]/75 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-green-100 shadow-sm sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                Agriculture Infrastructure Financing Facility
              </span>
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.3rem,5vw,4.1rem)] font-black leading-[1.06] tracking-tight text-white">
                Build Better{" "}
                <span className="text-orange-500">Agriculture Infrastructure</span>{" "}
                with NAIFF
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                Explore financing support for eligible post-harvest management
                infrastructure and community farming assets through the
                Agriculture Infrastructure Fund.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-950/30 transition hover:-translate-y-0.5 hover:from-green-700 hover:to-green-600"
                >
                  Check Your Project Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#project-areas"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Explore Eligible Projects
                </a>
              </div>
              <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/65">
                Assistance is subject to scheme guidelines, project eligibility
                and appraisal by the participating lender.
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
                <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.18),transparent)]" aria-hidden="true" />
                <div
                  className="relative z-10"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-green-100">
                    <Landmark size={14} aria-hidden="true" />
                    NAIFF Loan Benefits
                  </span>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:items-end">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.17em] text-green-100">
                        Eligible loan limit for support
                      </p>
                      <p className="mt-1 font-display text-5xl font-black tracking-tight sm:text-6xl">
                        ₹2 Cr
                      </p>
                    </div>
                    <div className="sm:border-l sm:border-white/15 sm:pl-5">
                      <p className="text-xs font-bold uppercase tracking-[0.17em] text-orange-200">
                        Interest subvention
                      </p>
                      <p className="mt-1 font-display text-4xl font-black tracking-tight sm:text-5xl">
                        3% <span className="text-2xl">p.a.</span>
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-white/75">
                    Eligible projects may receive 3% annual interest subvention
                    on up to ₹2 crore per project at one location, for up to
                    seven years.
                  </p>
                  <div className="mt-6 flex items-start gap-2 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/60">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-200" aria-hidden="true" />
                    A lender may consider a higher loan; the scheme's
                    subvention remains capped at the eligible ₹2 crore limit.
                    Approval is not guaranteed.
                  </div>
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
            <h2 className="section-title mt-2">Understand <span className="text-orange-500">NAIFF support</span></h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              A medium- to long-term financing facility for eligible
              agriculture infrastructure projects.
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
        </div>
      </section>

      <section
        id="project-areas"
        className="scroll-mt-24 border-y border-slate-200 bg-white/70 px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 max-w-2xl">
            <span className="eyebrow">Eligible Project Areas</span>
            <h2 className="section-title mt-2">What can <span className="text-orange-500">NAIFF support ?</span></h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              The scheme covers eligible post-harvest management
              infrastructure and community farming assets. Project and
              crop-specific conditions apply.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projectAreas.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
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
              From project plan to financing enquiry
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
              Understand the scheme fit and prepare your project information
              before approaching a participating lender.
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

      {/* <SchemeGuideSection guide={schemeSeoGuides.naiff} /> */}

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="eyebrow">NAIFF scheme FAQs</span>
            <h2 className="section-title mt-2">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `naiff-faq-answer-${index}`;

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
            <span className="eyebrow">NAIFF Enquiry</span>
            <h2 className="section-title mt-2">Planning an <span className="text-orange-500">agri-infrastructure</span> project?</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share a few details about your project. Our team can help you
              understand scheme fit, information requirements and next steps.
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
                    NAIFF Project Enquiry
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
                    <label htmlFor="naiff-phone" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="naiff-phone"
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
                        aria-describedby="naiff-phone-help naiff-phone-error"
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
                    <p id="naiff-phone-help" className="mt-1.5 text-xs text-slate-500">
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                    {errors.phone && (
                      <p id="naiff-phone-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="naiff-name" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="naiff-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      onBlur={() => validateField("name")}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "naiff-name-error" : undefined}
                      className={inputClassName}
                    />
                    {errors.name && (
                      <p id="naiff-name-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="naiff-email" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Email Address{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="naiff-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@business.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "naiff-email-error" : undefined}
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p id="naiff-email-error" className="mt-1 text-xs text-rose-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="naiff-business" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Business / Organisation{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="naiff-business"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={updateField("businessName")}
                      placeholder="Business or organisation"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="naiff-state" className="mb-1.5 block text-sm font-bold text-slate-800">
                      State <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="naiff-state"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={updateField("state")}
                      placeholder="State"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="naiff-project-type" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Project Type <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="naiff-project-type"
                      type="text"
                      value={formData.projectType}
                      onChange={updateField("projectType")}
                      placeholder="e.g. cold storage, warehouse"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="naiff-project-cost" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Estimated Project Cost{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="naiff-project-cost"
                      type="text"
                      inputMode="decimal"
                      value={formData.projectCost}
                      onChange={updateField("projectCost")}
                      placeholder="e.g. ₹1,00,00,000"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="naiff-project-description" className="mb-1.5 block text-sm font-bold text-slate-800">
                      Project Details{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="naiff-project-description"
                      rows={3}
                      value={formData.projectDescription}
                      onChange={updateField("projectDescription")}
                      placeholder="Briefly describe your planned infrastructure project."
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
                      Submit NAIFF Enquiry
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

    </div>
  );
}
