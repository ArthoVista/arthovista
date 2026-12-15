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
const SEO_PAGE = publicSeoPages.ahidf;
const inputClassName =
  "w-full rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm text-[#1e293b] placeholder:text-[#64748b] shadow-sm transition focus:border-[#060b18] focus:outline-none focus:ring-2 focus:ring-[#060b18]/15";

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
      "The Animal Husbandry Infrastructure Development Fund (AHIDF) is a central sector scheme implemented by DAHD that supports eligible investments in dairy processing, meat processing, animal feed plants, breed improvement, veterinary vaccines/medicines, waste-to-wealth, and primary wool processing.",
  },
  {
    question: "Can AHIDF finance up to 90% of project cost?",
    answer:
      "AHIDF guidelines provide for term loans of up to 90% of estimated or actual eligible project cost for Micro and Small Enterprises (10% margin contribution), up to 85% for Medium Enterprises, and up to 75% for other categories. The final loan amount depends on scheme conditions, applicant category and lender appraisal.",
  },
  {
    question: "What interest subvention is available under AHIDF?",
    answer:
      "Eligible entities may receive a 3% per annum interest subvention on eligible term loan components for up to 8 years (including up to 2 years principal moratorium). Subvention is transferred directly by DAHD to the lending bank.",
  },
  {
    question: "What costs are excluded from AHIDF financing and subvention?",
    answer:
      "AHIDF loans and 3% interest subvention do not cover land purchase, working capital, old or used machinery, or personal-use vehicles. Beneficiaries also cannot claim duplicate interest subvention on the same components under other government schemes.",
  },
  {
    question: "Who can apply for AHIDF assistance?",
    answer:
      "Eligible applicant categories include individual entrepreneurs, MSMEs, private companies, Farmer Producer Organizations (FPOs), Section 8 companies, and dairy cooperatives meeting scheme criteria.",
  },
  {
    question: "Does an AHIDF enquiry guarantee loan approval?",
    answer:
      "No. AHIDF assistance is subject to scheme guidelines, project viability, and appraisal by the participating bank and DAHD. An enquiry does not guarantee a loan, subvention, or approval.",
  },
];

const pageSchema = createSchemeWebPageSchema(SEO_PAGE);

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
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();
  const heroTilt = useCardTilt();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: "ahidf_enquiry_form",
      formName: "ahidf_scheme_enquiry",
      serviceName: "AHIDF Scheme Enquiry",
    });

  useDocumentMetadata(SEO_PAGE.title, SEO_PAGE.description, {
    canonical: SEO_PAGE.canonical,
    image: SEO_PAGE.image,
    imageAlt: SEO_PAGE.imageAlt,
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
    <div className="bg-[#F5F3EB] text-[#1e293b]">
      <script type="application/ld+json">
        {JSON.stringify(
          createPageStructuredData(
            pageSchema,
            faqs.map(({ question, answer }) => ({ question, answer }))
          )
        )}
      </script>

      <section className="relative isolate overflow-hidden border-b border-[#e2e8f0] bg-slate-900 px-6 py-10 sm:py-16 lg:py-20">
        <img
          src="/ahidf_bg.webp"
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
              "linear-gradient(120deg, rgba(10, 10, 10, 0.72), rgba(35, 35, 38, 0.55), rgba(25, 25, 28, 0.35))",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full border border-[#ea580c]/20"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/scheme"
            className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#060b18]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All government schemes
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-green-500 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-green-500 shadow-sm sm:text-xs">
                <Leaf size={15} aria-hidden="true" />
                Animal Husbandry Infrastructure Development Fund
              </span>
              <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.3rem,5.5vw,4.35rem)] font-black leading-[1.04] tracking-tight text-white">
                Build the Future of{" "}
                <span className="highlight">Animal Husbandry</span> with AHIDF
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
                Explore AHIDF financing for eligible dairy, meat, animal feed
                and allied infrastructure projects. Understand how project
                finance and interest subvention may apply to your proposal.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#060b18]/20 transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ea580c]"
                >
                  Check Your Project Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a href="#support"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cbd5e1] bg-white/80 px-6 py-3.5 text-sm font-bold text-[#334155] shadow-sm transition hover:border-[#ea580c] hover:bg-white"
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
                className="relative isolate overflow-hidden rounded-[2rem] border border-white/15 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-7 text-white shadow-[0_28px_70px_-24px_rgba(6,11,24,0.65)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:border-[#fdba74]/40 group-hover:shadow-[0_42px_85px_-18px_rgba(2,6,23,0.55),0_22px_45px_-16px_rgba(34,197,94,0.48)] motion-reduce:transition-none sm:p-9"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="relative"
                  style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ea580c]/35 bg-[#ea580c]/10 text-[#fdba74]">
                    <CircleDollarSign size={25} aria-hidden="true" />
                  </span>
                  <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-[#fdba74]">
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
                        className="mt-0.5 shrink-0 text-[#fdba74]"
                        aria-hidden="true"
                      />
                      3% interest subvention for eligible loans
                    </div>
                    <div className="flex items-start gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#fdba74]"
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
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-green-500">
              Understand the support
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#1e293b] sm:text-4xl">
              AHIDF financing, <span className="highlight">at a Glance</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#64748b] sm:text-base">
              The scheme is designed to encourage investment in animal
              husbandry infrastructure. Assistance depends on the applicant,
              project and current scheme conditions.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#ea580c] hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EB] text-[#060b18]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#1e293b]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e2e8f0] bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-green-500">
              Eligible project areas
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#1e293b] sm:text-4xl">
              What can <span className="highlight">AHIDF support ?</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#64748b] sm:text-base">
              Project categories include infrastructure for processing,
              production, animal health and resource recovery, subject to
              scheme eligibility.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {projectAreas.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-white px-4 py-4 text-sm font-semibold text-[#334155] shadow-sm"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F3EB] text-[#060b18]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)]">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-11 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-green-500">
              Your next steps
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-white sm:text-4xl">
              From project idea to scheme <span className="highlight">Enquiry</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
              Get practical guidance to understand the requirements before
              applying through the relevant lending channel.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(({ number, title, description }) => (
              <article
                key={number}
                className="relative rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-sm"
              >
                <span className="font-display text-sm font-black tracking-[0.16em] text-orange-500">
                  STEP {number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#1e293b]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <SchemeGuideSection guide={schemeSeoGuides.ahidf} /> */}

      <section className="border-t border-[#e2e8f0] bg-[#F5F3EB] px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-green-500">
              AHIDF scheme guidance
            </span>
            <h2 className="mt-3 font-display text-3xl font-black text-[#1e293b] sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748b]">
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
                  className={`overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm transition ${isOpen ? "ring-2 ring-[#ea580c]/60" : ""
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
                        size={18}
                        className={`shrink-0 text-[#c2410c] transition-transform duration-300 ${isOpen ? "rotate-180" : ""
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
                    <p className="text-sm leading-relaxed text-[#64748b]">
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
        className="scroll-mt-24 border-t border-[#e2e8f0] bg-[#F5F3EB] px-6 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-green-500">
              AHIDF enquiry
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#1e293b] sm:text-4xl">
              Interested in <span className="highlight">AHIDF ?</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#64748b] sm:text-base">
              Share a few details about your project. Our team can help you
              understand scheme fit, information requirements and next steps.
            </p>
          </div>

          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-5 shadow-xl shadow-[#0f172a]/5 sm:p-8">
            {status === "success" ? (
              <div
                className="flex min-h-72 flex-col items-center justify-center text-center"
                role="status"
                aria-live="polite"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F3EB] text-[#060b18]">
                  <CheckCircle2 size={30} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#1e293b]">
                  Enquiry received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64748b]">
                  {feedback}
                </p>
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
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-4">
                  <h3 className="font-display text-lg font-bold text-[#1e293b]">
                    AHIDF Project Enquiry
                  </h3>
                  <p className="text-xs text-[#64748b]">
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
                    >
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="ahidf-phone"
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
                        aria-describedby="ahidf-phone-help ahidf-phone-error"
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
                    <p
                      id="ahidf-phone-help"
                      className="mt-1.5 text-xs text-[#64748b]"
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
                    >
                      Email Address{" "}
                      <span className="font-normal text-[#64748b]">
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
                    >
                      Business / Enterprise Name{" "}
                      <span className="font-normal text-[#64748b]">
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
                    >
                      Estimated Project Cost{" "}
                      <span className="font-normal text-[#64748b]">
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
                    >
                      State <span className="font-normal text-[#64748b]">(Optional)</span>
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
                    >
                      City <span className="font-normal text-[#64748b]">(Optional)</span>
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
                      className="mb-1.5 block text-sm font-bold text-[#334155]"
                    >
                      Tell Us About Your Project{" "}
                      <span className="font-normal text-[#64748b]">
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#060b18]/15 transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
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
                <p className="text-center text-xs leading-relaxed text-[#64748b]">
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
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#060b18]/25 transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ea580c] motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
