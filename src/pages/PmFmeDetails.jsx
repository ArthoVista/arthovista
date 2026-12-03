import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  ExternalLink,
  Factory,
  FileText,
  LoaderCircle,
  UserRound,
  Wheat,
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";

const API_URL = "/api/contact";
const MINISTRY_URL = "https://www.mofpi.gov.in/schemes/pmfme";
const PMFME_PORTAL_URL = "https://pmfme.mofpi.gov.in/";
const PAGE_TITLE = "PM-FME Scheme | Food Processing Business Consultation | ArthoVista";
const PAGE_DESCRIPTION =
  "Learn about PM-FME support for eligible micro food-processing enterprises and request a personal consultation with ArthoVista.";
const CANONICAL_URL = "https://www.arthovista.com/government-schemes/pm-fme";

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
      "PM-FME is a government scheme designed to support the formalisation and growth of micro food-processing enterprises.",
  },
  {
    question: "What is the maximum subsidy available?",
    answer:
      "Eligible individual units may receive a credit-linked capital subsidy of 35% of eligible project costs, up to ₹10 lakh, subject to applicable conditions.",
  },
  {
    question: "Who can enquire about the scheme?",
    answer:
      "Individuals and eligible food-processing businesses, as well as qualifying groups and organisations, can enquire to understand the assistance that may apply.",
  },
  {
    question: "What documents are required?",
    answer:
      "Documents depend on the applicant and project. ArthoVista's team can guide you regarding relevant documents during consultation.",
  },
  {
    question: "Does ArthoVista help with the process?",
    answer:
      "Yes. ArthoVista provides consultation and assistance to help clients understand the scheme, eligibility conditions, documentation, and applicable next steps.",
  },
];

const inputClassName =
  "w-full rounded-xl border border-[#D7DED8] bg-white px-4 py-3 text-sm text-[#263A30] placeholder:text-[#8A948D] shadow-sm transition focus:border-[#28734D] focus:outline-none focus:ring-2 focus:ring-[#28734D]/15";

function isValidIndianMobile(value) {
  const compactNumber = value.trim().replace(/[\s()-]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(compactNumber);
}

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
        className={`text-xs font-extrabold uppercase tracking-[0.18em] ${
          light ? "text-[#F2AE61]" : "text-[#28734D]"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-3xl font-black leading-tight sm:text-4xl ${
          light ? "text-white" : "text-[#263A30]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base ${
            light ? "text-white/75" : "text-[#647067]"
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
        name: "PM-FME Scheme",
        item: CANONICAL_URL,
      },
    ],
  },
};

export default function PmFmeDetails() {
  useDocumentMetadata(PAGE_TITLE, PAGE_DESCRIPTION, {
    canonical: CANONICAL_URL,
    image: "https://www.arthovista.com/logo.png",
    robots: "index, follow, max-image-preview:large",
  });

  const cardTilt = useCardTilt();
  const submitLockRef = useRef(false);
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
    setFormData((current) => ({ ...current, [field]: value }));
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
      setFeedback(data.message || "Your enquiry was received.");
      setFormData({
        name: "",
        phone: "",
        email: "",
        businessName: "",
        businessType: "",
        businessDescription: "",
      });
      setErrors({
        name: "",
        phone: "",
        email: "",
        businessType: "",
        businessDescription: "",
      });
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
    <div className="text-[#263A30]">
      <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>

      <section
        className="relative isolate overflow-hidden border-b border-[#174B35]/20 bg-[#174B35] bg-cover bg-center px-6 pb-14 pt-6 text-white sm:pb-16 sm:pt-8 lg:pb-20 lg:pt-10"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(23,75,53,0.96) 0%, rgba(40,115,77,0.91) 60%, rgba(229,138,50,0.82) 100%), url('/pm-fme_bg.webp')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F2AE61]/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/government-schemes"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md sm:text-xs">
                <BadgeCheck size={15} aria-hidden="true" />
                PM-FME Scheme
                <span className="text-[#F2AE61]">|</span>
                Food processing
              </span>
              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.4rem,5vw,4.25rem)] font-black leading-[1.06] tracking-tight text-white">
                Grow Your{" "}
                <span className="bg-gradient-to-r from-[#F2AE61] to-[#FFE1B7] bg-clip-text text-transparent">
                  Food Processing Business
                </span>{" "}
                with PM-FME
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
                Discover financial assistance opportunities for eligible micro
                food-processing enterprises with guidance from ArthoVista.
              </p>

              <div className="mt-6 max-w-xl rounded-2xl border border-white/20 bg-white/10 p-4 shadow-lg backdrop-blur-md sm:p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#FFE1B7]">
                  Up to 35% Credit-Linked Capital Subsidy
                </p>
                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  Maximum subsidy up to ₹10 lakh per eligible individual unit.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#174B35] to-[#28734D] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:from-[#103B29] hover:to-[#205F3F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

              <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/70">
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
                className="relative isolate overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-[#174B35] via-[#1D5B3F] to-[#28734D] p-6 text-white shadow-[0_30px_70px_-24px_rgba(12,40,27,0.85),0_12px_30px_-16px_rgba(229,138,50,0.5)] transition-transform duration-200 ease-out motion-reduce:transition-none sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/15"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#E58A32]/20 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="relative z-10"
                  style={{
                    transform: "translateZ(24px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFE1B7]">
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
                  <div className="mt-6 rounded-2xl border border-[#F2AE61]/35 bg-gradient-to-r from-[#E58A32]/20 to-white/[0.08] p-4 shadow-lg backdrop-blur-md">
                    <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#FFE1B7]">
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

      <section id="overview" className="scroll-mt-24 bg-[#F8FAF8] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.17em] text-[#28734D]">
              Scheme overview
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#263A30] sm:text-4xl">
              Helping micro food enterprises grow
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#647067] sm:text-base">
              The Pradhan Mantri Formalisation of Micro Food Processing
              Enterprises (PM-FME) Scheme supports the formalisation and growth
              of micro food-processing businesses through financial and other
              assistance for eligible enterprises and groups.
            </p>
          </div>
          <div className="rounded-3xl border border-[#DDE7DE] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#28734D]">
              Food businesses we can discuss
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {foodCategories.map((category) => (
                <span
                  key={category}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE8DE] bg-[#E8F2EA]/70 px-3.5 py-2 text-xs font-semibold text-[#355642] sm:text-sm"
                >
                  <Factory size={14} className="shrink-0 text-[#28734D]" aria-hidden="true" />
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#174B35] via-[#28734D] to-[#174B35] px-6 py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#E58A32]/20 blur-3xl"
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
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F2AE61]/20 bg-[#E58A32]/15 text-[#FFE1B7]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-black tracking-[0.12em] text-[#F2AE61]">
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

      <section className="bg-[#F8FAF8] px-6 py-16 sm:py-20">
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
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
                    isOpen
                      ? "border-[#28734D]/40 ring-2 ring-[#28734D]/10"
                      : "border-[#E3E9E4]"
                  }`}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span className="text-sm font-bold text-[#263A30] sm:text-base">
                      {question}
                    </span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#28734D] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={answerId} className="px-5 pb-5">
                      <p className="border-t border-[#E3E9E4] pt-4 text-sm leading-6 text-[#647067]">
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

      <section id="enquiry" className="scroll-mt-24 bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.17em] text-[#28734D]">
              Personal consultation
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#263A30] sm:text-4xl">
              Tell Us About Your Food Business
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#647067]">
              Share a few details so our team can understand your requirements
              and discuss relevant scheme guidance.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Discuss your business and proposed project",
                "Understand relevant scheme guidance",
                "Review possible next steps together",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2.5 text-sm text-[#45564A]">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#28734D]" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-[#E3E9E4] bg-[#F8FAF8] p-4 text-xs leading-5 text-[#647067]">
              An enquiry is for consultation only. It does not submit a
              government application or guarantee scheme assistance.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E3E9E4] bg-white p-5 shadow-[0_25px_70px_-45px_rgba(23,75,53,0.35)] sm:p-8">
            {status === "success" ? (
              <div className="py-10 text-center" role="status">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F2EA] text-[#28734D]">
                  <CheckCircle2 size={30} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-black text-[#263A30]">
                  Enquiry received
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#647067]">{feedback}</p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                  }}
                  className="mt-5 text-sm font-bold text-[#28734D] underline underline-offset-4"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8ECE8] pb-4">
                  <h3 className="font-display text-lg font-bold text-[#263A30]">
                    PM-FME Consultation Enquiry
                  </h3>
                  <p className="text-xs text-[#647067]">
                    <span className="font-bold text-rose-600">*</span> Required
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pmfme-name" className="mb-1.5 block text-sm font-bold text-[#263A30]">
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
                    <label htmlFor="pmfme-phone" className="mb-1.5 block text-sm font-bold text-[#263A30]">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="pmfme-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={updateField("phone")}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "pmfme-phone-error" : undefined}
                      placeholder="+91 98765 43210"
                      className={inputClassName}
                    />
                    {errors.phone && <p id="pmfme-phone-error" className="mt-1 text-xs text-rose-700" role="alert">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="pmfme-email" className="mb-1.5 block text-sm font-bold text-[#263A30]">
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
                    <label htmlFor="pmfme-business-name" className="mb-1.5 block text-sm font-bold text-[#263A30]">
                      Business Name <span className="font-normal text-[#647067]">(Optional)</span>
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
                    <label htmlFor="pmfme-business-type" className="mb-1.5 block text-sm font-bold text-[#263A30]">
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
                    <label htmlFor="pmfme-description" className="mb-1.5 block text-sm font-bold text-[#263A30]">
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#174B35] to-[#28734D] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#174B35]/20 transition hover:-translate-y-0.5 hover:from-[#103B29] hover:to-[#205F3F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28734D] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                      Sending request…
                    </>
                  ) : (
                    <>
                      Request a Free Consultation
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-[11px] leading-5 text-[#647067]">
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
          className=" fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
