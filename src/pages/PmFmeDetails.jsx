import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Factory,
  FileText,
  LoaderCircle,
  UserRound,
  Wheat,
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
const SEO_PAGE = publicSeoPages.pmFme;
const PAGE_TITLE = SEO_PAGE.title;
const PAGE_DESCRIPTION = SEO_PAGE.description;
const CANONICAL_URL = SEO_PAGE.canonical;

const foodCategories = [
  "Bakery and confectionery",
  "Spices and masala processing",
  "Pickles and packaged food",
  "Dairy and food products",
  "Flour mills and grain processing",
  "Snacks and other food processing",
];

const consultationSteps = [
  {
    icon: ClipboardCheck,
    title: "Submit Your Enquiry",
    description:
      "Share basic information about your business or proposed project.",
  },
  {
    icon: UserRound,
    title: "Personal Consultation",
    description:
      "Our team discusses your business requirements and project with you.",
  },
  {
    icon: FileText,
    title: "Eligibility & Document Guidance",
    description:
      "Understand the conditions and documents that may apply to your case.",
  },
  {
    icon: CheckCircle2,
    title: "Application Assistance",
    description:
      "Get guidance on appropriate next steps and the applicable process.",
  },
];

const faqs = [
  {
    question: "What is the PM-FME Scheme?",
    answer:
      "The Pradhan Mantri Formalisation of Micro Food Processing Enterprises (PM-FME) Scheme is a centrally sponsored MoFPI programme designed to support the formalisation, technology upgradation, and growth of micro food processing businesses.",
  },
  {
    question: "What is the maximum subsidy available under PM-FME?",
    answer:
      "Eligible individual micro food processing units may receive a credit-linked capital subsidy of 35% of eligible project costs up to ₹10 lakh per unit, with a minimum 10% beneficiary contribution and bank term loan linkage.",
  },
  {
    question: "What is ODOP and SHG seed capital under PM-FME?",
    answer:
      "PM-FME follows the One District One Product (ODOP) approach to prioritize district-specific food value chains, though non-ODOP micro units are also eligible. In addition, eligible Self Help Group (SHG) members engaged in food processing may receive ₹40,000 seed capital per member (up to ₹4 lakh per SHG) via SHG Federations.",
  },
  {
    question: "Who can apply for the PM-FME scheme?",
    answer:
      "Individual micro food processing entrepreneurs, proprietorships, partnerships, Farmer Producer Organizations (FPOs), Self Help Groups (SHGs), and Producer Cooperatives in eligible food sectors can apply.",
  },
  {
    question: "What documents are required for PM-FME?",
    answer:
      "Key documents include a Detailed Project Report (DPR), Udyam Registration, FSSAI registration/licence, supplier machinery quotations, Aadhaar/PAN, bank statements, and premises ownership or lease proof.",
  },
  {
    question: "Does ArthoVista help with the PM-FME process?",
    answer:
      "Yes. ArthoVista provides consultation and documentation assistance to help clients understand eligibility, ODOP alignment, FSSAI/Udyam compliance, DPR preparation, and next steps—without guaranteeing government or bank approval.",
  },
];

const inputClassName =
  "w-full rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm text-[#1e293b] placeholder:text-[#64748b] shadow-sm transition focus:border-[#060b18] focus:outline-none focus:ring-2 focus:ring-[#060b18]/15";

function getFieldError(field, value) {
  if (field === "name" && !value.trim()) {
    return "Enter your full name.";
  }
  if (field === "phone" && !isValidIndianMobile(value)) {
    return "Enter a valid 10-digit Indian mobile number.";
  }
  if (field === "email" && !value.trim()) {
    return "Enter your email address.";
  }
  if (
    field === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  ) {
    return "Enter a valid email address.";
  }
  if (field === "businessType" && !value) {
    return "Select a food-processing category.";
  }
  if (field === "businessDescription" && !value.trim()) {
    return "Briefly describe your business or requirement.";
  }
  return "";
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
      <span
        className={`text-xs font-extrabold uppercase tracking-[0.18em] ${light ? "text-[#ea580c]" : "text-[#060b18]"
          }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-3xl font-black leading-tight sm:text-4xl ${light ? "text-white" : "text-[#1e293b]"
          }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base ${light ? "text-white/75" : "text-[#64748b]"
            }`}
        >
          {description}
        </p>
      )}
    </div>
  );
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

  const canTilt = (event) =>
    event.pointerType === "mouse" &&
    !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  const onPointerEnter = (event) => {
    if (canTilt(event)) scheduleStyles({ "--lift": "10px" });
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
      "--tilt-x": `${(0.5 - y) * 8}deg`,
      "--tilt-y": `${(x - 0.5) * 10}deg`,
      "--lift": "10px",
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
    onPointerEnter,
    onPointerMove,
    onPointerLeave,
  };
}

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

export default function PmFmeDetails() {
  useDocumentMetadata(PAGE_TITLE, PAGE_DESCRIPTION, {
    canonical: CANONICAL_URL,
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
    heroImage: SEO_PAGE.heroImage,
  });

  const cardTilt = useCardTilt();
  const submitLockRef = useRef(false);
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "pm_fme_enquiry_form",
      formName: "pm_fme_scheme_enquiry",
      serviceName: "PM-FME",
    });
  const [openFaq, setOpenFaq] = useState(-1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    businessName: "",
    businessType: "",
    businessDescription: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    businessType: "",
    businessDescription: "",
  });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();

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
    setErrors((current) => ({
      ...current,
      [field]: getFieldError(field, value),
    }));
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLockRef.current) return;

    const nextErrors = {
      name: getFieldError("name", formData.name),
      phone: getFieldError("phone", formData.phone),
      email: getFieldError("email", formData.email),
      businessType: getFieldError("businessType", formData.businessType),
      businessDescription: getFieldError(
        "businessDescription",
        formData.businessDescription
      ),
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

    const message = [
      "PM-FME scheme consultation enquiry",
      `Business name: ${formData.businessName.trim() || "Not provided"}`,
      `Business type / category: ${formData.businessType}`,
      `Business or project details: ${formData.businessDescription.trim()}`,
    ].join("\n");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: "PM-FME",
          message,
          source: "pm-fme-scheme-page",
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
        businessName: "",
        businessType: "",
        businessDescription: "",
      });
      resetVerification();
      setErrors({
        name: "",
        phone: "",
        email: "",
        businessType: "",
        businessDescription: "",
      });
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
    <div className="text-[#1e293b]">
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, faqs))}
      </script>

      <section className="relative isolate overflow-hidden border-b border-[#060b18]/20 bg-[#060b18] px-6 pb-14 pt-6 text-white sm:pb-16 sm:pt-8 lg:pb-20 lg:pt-10">
        <img
          src="/pm-fme_bg.webp"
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
              "linear-gradient(120deg, rgba(10, 10, 10, 0.72), rgba(35, 35, 38, 0.55), rgba(55, 55, 58, 0.35))",
          }}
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
                PM-FME Scheme
                <span className="text-[#ea580c]">|</span>
                Food processing
              </span>
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.3rem,4.8vw,4rem)] font-black leading-[1.06] tracking-tight text-white">
                Grow Your{" "}
                <span className="text-orange-500">
                  Food Processing Business
                </span>{" "}
                with PM-FME Scheme
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white sm:text-base sm:leading-8">
                Discover financial assistance opportunities for eligible micro
                food-processing enterprises with guidance from ArthoVista.
              </p>

              <div className="mt-6 max-w-xl rounded-2xl border border-white bg-white/10 p-4 shadow-lg backdrop-blur-md sm:p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#ffedd5]">
                  Up to 35% Credit-Linked Capital Subsidy
                </p>
                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  Maximum subsidy up to ₹10 lakh per eligible individual unit.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:from-green-700 hover:to-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Enquire Now
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#overview"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white shadow-sm backdrop-blur transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore Scheme
                </a>
              </div>

              <p className="mt-4 max-w-xl text-xs leading-relaxed text-white">
                Scheme information and consultation only. Confirm current
                application availability through official notices.
              </p>
            </div>

            <div
              ref={cardTilt.ref}
              onPointerEnter={cardTilt.onPointerEnter}
              onPointerMove={cardTilt.onPointerMove}
              onPointerLeave={cardTilt.onPointerLeave}
              className="group relative [perspective:1400px]"
            >
              <aside
                style={{
                  transform:
                    "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateZ(var(--lift, 0px))",
                  transformStyle: "preserve-3d",
                }}
                className="relative isolate overflow-hidden rounded-3xl border border-white/20 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-6 text-white shadow-[0_30px_70px_-24px_rgba(6,11,24,0.85),0_12px_30px_-16px_rgba(234,88,12,0.5)] transition-transform duration-200 ease-out motion-reduce:transition-none sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/15"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#ea580c]/20 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="relative z-10"
                  style={{
                    transform: "translateZ(24px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#ffedd5]">
                    <Wheat size={14} aria-hidden="true" />
                    Up to 35% capital subsidy
                  </span>
                  <p className="mt-5 font-display text-3xl font-black leading-tight sm:text-4xl">
                    Maximum ₹10 Lakh Assistance
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                    Credit-linked assistance on eligible project costs, subject
                    to scheme conditions.
                  </p>
                  <div className="mt-6 rounded-2xl border border-[#ea580c]/35 bg-gradient-to-r from-[#ea580c]/20 to-white/[0.08] p-4 shadow-lg backdrop-blur-md">
                    <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#ffedd5]">
                      SHG Seed Capital
                    </p>
                    <p className="mt-1 text-lg font-black text-white">
                      ₹40,000 per eligible member
                    </p>
                    <p className="mt-1 text-xs leading-5 text-white/70">
                      Subject to applicable conditions and a maximum of ₹4 lakh
                      per SHG.
                    </p>
                  </div>
                  <p className="mt-4 text-[11px] leading-relaxed text-white/60">
                    The ₹10 lakh ceiling applies to eligible individual units;
                    other assistance has separate limits and conditions.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-24 bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.17em] text-[#060b18]">
              Scheme overview
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#1e293b] sm:text-4xl">
              Helping micro food enterprises grow
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#64748b] sm:text-base">
              The Pradhan Mantri Formalisation of Micro Food Processing
              Enterprises (PM-FME) Scheme supports the formalisation and growth
              of micro food-processing businesses through financial and other
              assistance for eligible enterprises and groups.
            </p>
          </div>
          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#060b18]">
              Food businesses we can discuss
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {foodCategories.map((category) => (
                <span
                  key={category}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#F5F3EB]/90 px-3.5 py-2 text-xs font-semibold text-[#334155] sm:text-sm"
                >
                  <Factory size={14} className="shrink-0 text-[#060b18]" aria-hidden="true" />
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#ea580c]/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="How ArthoVista helps"
            title="Personal Guidance, Step by Step"
            description="Our team works with you to understand your business and the assistance that may apply."
            light
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {consultationSteps.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 shadow-lg shadow-black/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.12]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ea580c]/20 bg-[#ea580c]/15 text-[#ffedd5]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-black tracking-[0.12em] text-[#ea580c]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-black text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-4xl rounded-xl border border-white/15 bg-white/[0.08] px-5 py-4 text-center text-xs leading-6 text-white/75 shadow-sm backdrop-blur-sm sm:text-sm">
            Eligibility, document requirements, and assistance are subject to
            the applicable government scheme guidelines and assessment by the
            concerned authorities.
          </p>
        </div>
      </section>

      {/* <SchemeGuideSection guide={schemeSeoGuides.pmFme} /> */}

      <section className="bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Common questions"
            title="PM-FME Scheme FAQs"
            description="A brief introduction. Our team can discuss details relevant to your business."
          />
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `pmfme-faq-answer-${index}`;
              return (
                <article
                  key={question}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${isOpen
                    ? "border-[#060b18]/40 ring-2 ring-[#060b18]/10"
                    : "border-[#e2e8f0]"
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
                      <span className="text-sm font-bold text-[#1e293b] sm:text-base">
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
                      <p className="border-t border-[#e2e8f0] pt-4 text-sm leading-6 text-[#64748b]">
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
            <span className="text-xs font-extrabold uppercase tracking-[0.17em] text-[#060b18]">
              Personal consultation
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#1e293b] sm:text-4xl">
              Tell Us About Your Food Business
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#64748b]">
              Share a few details so our team can understand your requirements
              and discuss relevant scheme guidance.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Discuss your business and proposed project",
                "Understand relevant scheme guidance",
                "Review possible next steps together",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2.5 text-sm text-[#475569]">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#060b18]" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-[#e2e8f0] bg-[#F5F3EB] p-4 text-xs leading-5 text-[#64748b]">
              An enquiry is for consultation only. It does not submit a
              government application or guarantee scheme assistance.
            </p>
          </div>

          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-5 shadow-[0_25px_70px_-45px_rgba(29,78,216,0.35)] sm:p-8">
            {status === "success" ? (
              <div className="py-10 text-center" role="status">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F3EB] text-[#060b18]">
                  <CheckCircle2 size={30} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-black text-[#1e293b]">
                  Enquiry received
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#64748b]">{feedback}</p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                    clearEnquirySuccessParam();
                  }}
                  className="mt-5 text-sm font-bold text-[#060b18] underline underline-offset-4"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-4">
                  <h3 className="font-display text-lg font-bold text-[#1e293b]">
                    PM-FME Consultation Enquiry
                  </h3>
                  <p className="text-xs text-[#64748b]">
                    <span className="font-bold text-rose-600">*</span> Required
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pmfme-name" className="mb-1.5 block text-sm font-bold text-[#1e293b]">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="pmfme-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "pmfme-name-error" : undefined}
                      placeholder="Your full name"
                      className={inputClassName}
                    />
                    {errors.name && <p id="pmfme-name-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="pmfme-phone" className="mb-1.5 block text-sm font-bold text-[#1e293b]">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="pmfme-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={updateField("phone")}
                        onBlur={() => verifyMobile(formData.phone)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "pmfme-phone-error" : undefined}
                        placeholder="+91 98765 43210"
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
                    {errors.phone && <p id="pmfme-phone-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="pmfme-email" className="mb-1.5 block text-sm font-bold text-[#1e293b]">
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="pmfme-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={updateField("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "pmfme-email-error" : undefined}
                      placeholder="you@business.com"
                      className={inputClassName}
                    />
                    {errors.email && <p id="pmfme-email-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="pmfme-business-name" className="mb-1.5 block text-sm font-bold text-[#1e293b]">
                      Business Name <span className="font-normal text-[#64748b]">(Optional)</span>
                    </label>
                    <input
                      id="pmfme-business-name"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={updateField("businessName")}
                      placeholder="Business or proposed name"
                      className={inputClassName}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="pmfme-business-type" className="mb-1.5 block text-sm font-bold text-[#1e293b]">
                      Business Type / Food Processing Category <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="pmfme-business-type"
                      required
                      value={formData.businessType}
                      onChange={updateField("businessType")}
                      aria-invalid={Boolean(errors.businessType)}
                      aria-describedby={errors.businessType ? "pmfme-business-type-error" : undefined}
                      className={inputClassName}
                    >
                      <option value="">Select a category</option>
                      {foodCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                      <option value="Other food-processing business">Other food-processing business</option>
                    </select>
                    {errors.businessType && <p id="pmfme-business-type-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.businessType}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="pmfme-description" className="mb-1.5 block text-sm font-bold text-[#1e293b]">
                      Brief Description of Business or Requirement <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="pmfme-description"
                      rows={4}
                      required
                      value={formData.businessDescription}
                      onChange={updateField("businessDescription")}
                      aria-invalid={Boolean(errors.businessDescription)}
                      aria-describedby={errors.businessDescription ? "pmfme-description-error" : undefined}
                      placeholder="Tell us briefly about your food-processing business or proposed project."
                      className={`${inputClassName} resize-y`}
                    />
                    {errors.businessDescription && <p id="pmfme-description-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.businessDescription}</p>}
                  </div>
                </div>

                {status === "error" && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">
                    {feedback}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#060b18]/20 transition hover:-translate-y-0.5 hover:from-green-700 hover:to-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060b18] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                      Sending request…
                    </>
                  ) : (
                    <>
                      Book a Consultation
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-[11px] leading-5 text-[#64748b]">
                  Our team will contact you to understand your requirements and
                  guide you through the relevant scheme details.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className=" fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
