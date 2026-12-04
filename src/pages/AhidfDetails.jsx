import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Factory,
  Leaf,
  LoaderCircle,
  Milk,
  ShieldCheck,
  Stethoscope,
  Wheat,
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { createPageStructuredData, publicSeoPages } from "../data/publicSeoPages";

const API_URL = "/api/contact";
const SEO_PAGE = publicSeoPages.ahidf;
const inputClassName =
  "w-full rounded-xl border border-[#d7ded8] bg-white px-4 py-3 text-sm text-[#263a30] placeholder:text-[#8a948d] shadow-sm transition focus:border-[#28734d] focus:outline-none focus:ring-2 focus:ring-[#28734d]/15";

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
    icon: CircleDollarSign,
    title: "Project-linked finance",
    description:
      "Eligible projects may receive a loan of up to 90% of estimated or actual project cost, subject to a viable proposal and lender assessment.",
  },
  {
    icon: BadgeCheck,
    title: "Interest subvention support",
    description:
      "Eligible loan amounts may receive 3% interest subvention under AHIDF guidelines. Conditions and eligible loan components apply.",
  },
  {
    icon: ShieldCheck,
    title: "Credit guarantee provision",
    description:
      "Credit guarantee support may be available for eligible borrowers and projects, in accordance with scheme rules and lender requirements.",
  },
  {
    icon: Building2,
    title: "For eligible enterprises",
    description:
      "Individual entrepreneurs, MSMEs, private companies, FPOs, Section 8 companies and dairy cooperatives can explore eligibility.",
  },
];

const projectAreas = [
  { icon: Milk, label: "Dairy processing & value addition" },
  { icon: Factory, label: "Meat processing & value addition" },
  { icon: Wheat, label: "Animal feed plants" },
  { icon: BadgeCheck, label: "Breed improvement & multiplication" },
  { icon: Stethoscope, label: "Veterinary vaccines & medicines" },
  { icon: Leaf, label: "Animal waste-to-wealth projects" },
  { icon: Factory, label: "Primary wool processing" },
];

const steps = [
  {
    number: "01",
    title: "Discuss your project",
    description:
      "Share the project type, location and approximate investment requirement with our team.",
  },
  {
    number: "02",
    title: "Review scheme fit",
    description:
      "Understand eligible project components, applicant requirements and the information a lender may need.",
  },
  {
    number: "03",
    title: "Prepare for assessment",
    description:
      "Get guidance on project documentation and next steps before a formal lender or authority assessment.",
  },
];

const faqs = [
  {
    question: "What is the AHIDF scheme?",
    answer:
      "The Animal Husbandry Infrastructure Development Fund (AHIDF) is a government scheme that supports eligible investments in animal husbandry infrastructure, including dairy and meat processing, animal feed, veterinary facilities and other notified project areas.",
  },
  {
    question: "Can AHIDF finance up to 90% of project cost?",
    answer:
      "AHIDF guidelines provide for loans of up to 90% of estimated or actual project cost for eligible, viable projects. The final loan amount depends on scheme conditions, project assessment and the lending institution's decision.",
  },
  {
    question: "What interest subvention is available under AHIDF?",
    answer:
      "Eligible entities may receive 3% interest subvention on eligible loan components, subject to AHIDF guidelines. Some project expenses are excluded, and support is conditional on continued eligibility and repayment status.",
  },
  {
    question: "Who can apply for AHIDF assistance?",
    answer:
      "Eligible applicant categories include individual entrepreneurs, MSMEs, private companies, Farmer Producer Organizations, Section 8 companies and dairy cooperatives. Applicants and projects must meet the applicable scheme criteria.",
  },
  {
    question: "Does an AHIDF enquiry guarantee loan approval?",
    answer:
      "No. AHIDF assistance is subject to scheme availability, eligibility, project viability and assessment by the relevant lending institution or authority. An enquiry does not guarantee a loan, subvention or approval.",
  },
];

const pageSchema = {
  "@type": "WebPage",
  name: SEO_PAGE.title,
  description: SEO_PAGE.description,
  url: SEO_PAGE.canonical,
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
        name: "AHIDF Scheme",
        item: SEO_PAGE.canonical,
      },
    ],
  },
};

export default function AhidfDetails() {
  const [openFaq, setOpenFaq] = useState(0);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    name: "",
    email: "",
    businessName: "",
    state: "",
    city: "",
    projectCost: "",
    projectDescription: "",
  });
  const [errors, setErrors] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const submitLockRef = useRef(false);
  const heroTilt = useCardTilt();

  useDocumentMetadata(SEO_PAGE.title, SEO_PAGE.description, {
    canonical: SEO_PAGE.canonical,
    image: SEO_PAGE.image,
    imageAlt: "AHIDF animal husbandry infrastructure scheme guidance",
    heroImage: SEO_PAGE.heroImage,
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
    const value = event.target.value;
    setFormData((current) => ({ ...current, [field]: value }));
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

    submitLockRef.current = true;
    setStatus("loading");
    setFeedback("");

    const enquiryDetails = [
      `Business name: ${formData.businessName.trim() || "Not provided"}`,
      `State: ${formData.state.trim() || "Not provided"}`,
      `City: ${formData.city.trim() || "Not provided"}`,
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
          service: "AHIDF Scheme Enquiry",
          message: enquiryDetails,
          source: "ahidf-scheme-page",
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
        phone: "",
        name: "",
        email: "",
        businessName: "",
        state: "",
        city: "",
        projectCost: "",
        projectDescription: "",
      });
      setErrors({ name: "", phone: "", email: "" });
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
    <div className="bg-[#fbfaf6] text-[#21372f]">
      <script type="application/ld+json">
        {JSON.stringify(
          createPageStructuredData(
            pageSchema,
            faqs.map(({ question, answer }) => ({ question, answer }))
          )
        )}
      </script>

      <section className="relative isolate overflow-hidden border-b border-[#e7e1d5] bg-gradient-to-br from-[#f7f4eb] via-[#fbfaf6] to-[#edf3ec] px-6 py-10 sm:py-16 lg:py-20"
          style={{
          backgroundImage: `
          linear-gradient(
          110deg,
          rgba(12, 35, 27, 0.7) 0%,
          rgba(24, 65, 43, 0.72) 45%,
          rgba(229, 136, 50, 0.27) 100%
          ),
          url('/ahidf_bg.webp')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          }}>
        <div
          className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full border border-[#c6a76a]/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#d8c49b]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/government-schemes"
            className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-[#61736a] transition hover:text-[#173f34]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d6c69f] bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#785c2f] shadow-sm sm:text-xs">
                <Leaf size={15} aria-hidden="true" />
                Animal Husbandry Infrastructure Development Fund
              </span>
              <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.6rem)] font-black leading-[1.04] tracking-tight text-white">
                Build the Future of{" "}
                <span className="text-[#a47b3f]">Animal Husbandry</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white sm:text-base sm:leading-8">
                Explore AHIDF financing for eligible dairy, meat, animal feed
                and allied infrastructure projects. Understand how project
                finance and interest subvention may apply to your proposal.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173f34] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#173f34]/20 transition hover:bg-[#225544] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a47b3f]"
                >
                  Check Your Project Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#support"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4d7cc] bg-white/80 px-6 py-3.5 text-sm font-bold text-[#344b40] shadow-sm transition hover:border-[#b8a06c] hover:bg-white"
                >
                  Explore AHIDF support
                </a>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white">
                Scheme assistance is subject to current guidelines, project
                viability and lender assessment.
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
                className="relative isolate overflow-hidden rounded-[2rem] border border-[#315c4d] bg-gradient-to-br from-[#173f34] via-[#204e40] to-[#17372f] p-7 text-white shadow-[0_28px_70px_-24px_rgba(27,62,50,0.65)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:border-[#e2c98f]/40 group-hover:shadow-[0_42px_85px_-18px_rgba(2,6,23,0.55),0_22px_45px_-16px_rgba(13,88,62,0.48)] motion-reduce:transition-none sm:p-9"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="relative"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d6bd82]/35 bg-[#d6bd82]/10 text-[#e2c98f]">
                    <CircleDollarSign size={25} aria-hidden="true" />
                  </span>
                  <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-[#e0c989]">
                    AHIDF Project Finance
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold leading-tight">
                    Finance up to
                  </p>
                  <p className="mt-1 font-display text-6xl font-black tracking-tight text-white sm:text-7xl">
                    90%
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                    Of eligible project cost may be considered as a loan under
                    scheme guidelines, subject to a viable project and lender
                    approval.
                  </p>
                  <div className="mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-2">
                    <div className="flex items-start gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#e0c989]"
                        aria-hidden="true"
                      />
                      3% interest subvention for eligible loans
                    </div>
                    <div className="flex items-start gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#e0c989]"
                        aria-hidden="true"
                      />
                      Support across notified infrastructure areas
                    </div>
                  </div>
                  <p className="mt-5 text-[10px] leading-relaxed text-white/60 sm:text-[11px]">
                    Maximum financing and subvention depend on applicant
                    category, eligible project components, current guidelines
                    and lender assessment. Funding is not guaranteed.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="support" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a47b3f]">
              Understand the support
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#203a30] sm:text-4xl">
              AHIDF financing, at a glance
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#66736a] sm:text-base">
              The scheme is designed to encourage investment in animal
              husbandry infrastructure. Assistance depends on the applicant,
              project and current scheme conditions.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#e7e3d9] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#c5b17f] hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3efe3] text-[#846536]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#233b31]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68756c]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e9e4d8] bg-[#f3f1e9] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a47b3f]">
              Eligible project areas
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#203a30] sm:text-4xl">
              What can AHIDF support?
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#66736a] sm:text-base">
              Project categories include infrastructure for processing,
              production, animal health and resource recovery, subject to
              scheme eligibility.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {projectAreas.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-[#e4dfd2] bg-white px-4 py-4 text-sm font-semibold text-[#34493d] shadow-sm"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf2e8] text-[#38614a]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-11 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a47b3f]">
              Your next steps
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#203a30] sm:text-4xl">
              From project idea to scheme enquiry
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#66736a] sm:text-base">
              Get practical guidance to understand the requirements before
              applying through the relevant lending channel.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(({ number, title, description }) => (
              <article
                key={number}
                className="relative rounded-2xl border border-[#e7e3d9] bg-white p-6 shadow-sm"
              >
                <span className="font-display text-sm font-black tracking-[0.16em] text-[#b08a4d]">
                  STEP {number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#233b31]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68756c]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#e7e3d9] bg-white/70 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a47b3f]">
              AHIDF scheme guidance
            </span>
            <h2 className="mt-3 font-display text-3xl font-black text-[#203a30] sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#66736a]">
              Common questions about AHIDF project finance, eligibility and
              interest support.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `ahidf-faq-answer-${index}`;

              return (
                <div
                  key={question}
                  className={`overflow-hidden rounded-xl border border-[#e7e3d9] bg-white shadow-sm transition ${
                    isOpen ? "ring-2 ring-[#b89a5c]/60" : ""
                  }`}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span className="text-sm font-bold text-[#253c32] sm:text-base">
                      {question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#98743d] transition-transform duration-300 ${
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
                    <p className="text-sm leading-relaxed text-[#68756c]">
                      {answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="enquiry"
        className="scroll-mt-24 border-t border-[#e7e3d9] bg-[#f7f5ee] px-6 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a47b3f]">
              AHIDF enquiry
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#203a30] sm:text-4xl">
              Interested in AHIDF?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#66736a] sm:text-base">
              Share a few details about your project. Our team can help you
              understand scheme fit, information requirements and next steps.
            </p>
            <Link
              to="/government-schemes"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#38614a] transition hover:text-[#173f34]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Explore other government schemes
            </Link>
          </div>

          <div className="rounded-3xl border border-[#e3dfd4] bg-white p-5 shadow-xl shadow-[#293e31]/5 sm:p-8">
            {status === "success" ? (
              <div
                className="flex min-h-72 flex-col items-center justify-center text-center"
                role="status"
                aria-live="polite"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#edf4eb] text-[#38614a]">
                  <CheckCircle2 size={30} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#203a30]">
                  Enquiry received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#66736a]">
                  {feedback}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                  }}
                  className="mt-5 text-sm font-bold text-[#38614a] underline underline-offset-4"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edf0eb] pb-4">
                  <h3 className="font-display text-lg font-bold text-[#203a30]">
                    AHIDF Project Enquiry
                  </h3>
                  <p className="text-xs text-[#68756c]">
                    <span className="font-bold text-rose-600">*</span> Name and
                    mobile required · Other fields optional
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
                      htmlFor="ahidf-phone"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="ahidf-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={updateField("phone")}
                      onBlur={() => validateField("phone")}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby="ahidf-phone-help ahidf-phone-error"
                      className={inputClassName}
                    />
                    <p
                      id="ahidf-phone-help"
                      className="mt-1.5 text-xs text-[#78847c]"
                    >
                      Enter a 10-digit Indian mobile number; +91 is optional.
                    </p>
                    {errors.phone && (
                      <p
                        id="ahidf-phone-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ahidf-name"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="ahidf-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      onBlur={() => validateField("name")}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "ahidf-name-error" : undefined
                      }
                      className={inputClassName}
                    />
                    {errors.name && (
                      <p
                        id="ahidf-name-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ahidf-email"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      Email Address{" "}
                      <span className="font-normal text-[#78847c]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="ahidf-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@business.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "ahidf-email-error" : undefined
                      }
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p
                        id="ahidf-email-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ahidf-business"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      Business / Enterprise Name{" "}
                      <span className="font-normal text-[#78847c]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="ahidf-business"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={updateField("businessName")}
                      placeholder="Business or enterprise"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ahidf-project-cost"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      Estimated Project Cost{" "}
                      <span className="font-normal text-[#78847c]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="ahidf-project-cost"
                      type="text"
                      inputMode="decimal"
                      value={formData.projectCost}
                      onChange={updateField("projectCost")}
                      placeholder="e.g. ₹1,00,00,000"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ahidf-state"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      State <span className="font-normal text-[#78847c]">(Optional)</span>
                    </label>
                    <input
                      id="ahidf-state"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={updateField("state")}
                      placeholder="State"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ahidf-city"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      City <span className="font-normal text-[#78847c]">(Optional)</span>
                    </label>
                    <input
                      id="ahidf-city"
                      type="text"
                      autoComplete="address-level2"
                      value={formData.city}
                      onChange={updateField("city")}
                      placeholder="City"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="ahidf-project-description"
                      className="mb-1.5 block text-sm font-bold text-[#34483c]"
                    >
                      Tell Us About Your Project{" "}
                      <span className="font-normal text-[#78847c]">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="ahidf-project-description"
                      rows={3}
                      value={formData.projectDescription}
                      onChange={updateField("projectDescription")}
                      placeholder="Project type, proposed activity or any questions you have."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#24543f] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#24543f]/15 transition hover:bg-[#173f34] disabled:cursor-not-allowed disabled:opacity-60"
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
                      Submit AHIDF Enquiry
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs leading-relaxed text-[#78847c]">
                  We’ll use your details to respond to this enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#24543f] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#173f34]/25 transition hover:bg-[#173f34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a47b3f] motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
