import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Clock3,
  Factory,
  Leaf,
  Lightbulb,
  LoaderCircle,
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

const SEO_PAGE = publicSeoPages.rkvyRaftaar;
const API_URL = "/api/contact";
const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/15";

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

const fundingHighlights = [
  {
    icon: CircleDollarSign,
    title: "Up to ₹25 lakh",
    description:
      "Maximum grant-in-aid for a selected seed-stage startup, under current programme rules.",
  },
  {
    icon: ClipboardCheck,
    title: "Two instalments",
    description:
      "Seed-stage assistance is released in two 50% instalments based on committee recommendations.",
  },
  {
    icon: Lightbulb,
    title: "Idea-stage support too",
    description:
      "Selected idea or pre-seed startups may receive up to ₹5 lakh as a separate support track.",
  },
];

const focusAreas = [
  { icon: Wheat, label: "Agriculture and precision farming" },
  { icon: Factory, label: "Food technology and value addition" },
  { icon: Leaf, label: "Organic farming and green energy" },
  { icon: BadgeCheck, label: "Farm mechanisation and agri-inputs" },
  { icon: ClipboardCheck, label: "Post-harvest and supply chains" },
  { icon: Lightbulb, label: "Waste-to-wealth and allied sectors" },
];

const preparationSteps = [
  {
    number: "01",
    title: "Identify your startup stage",
    description:
      "Clarify whether your venture is at idea/pre-seed or seed stage. The programme has different assistance limits for each.",
  },
  {
    number: "02",
    title: "Find a programme incubator",
    description:
      "Review the Knowledge Partners (KPs) and RKVY Agribusiness Incubators (R-ABIs) and their current cohort calls.",
  },
  {
    number: "03",
    title: "Prepare for committee review",
    description:
      "Build a clear pitch around the agricultural need, innovation, business model, milestones and use of funds.",
  },
];

const faqs = [
  {
    question: "What is the RKVY-RAFTAAR agri-startup programme?",
    answer:
      "The Innovation and Agri-Entrepreneurship Development Programme is implemented under RKVY-RAFTAAR by the Department of Agriculture & Farmers Welfare. It supports agri-entrepreneurship through financial assistance, training and an incubation ecosystem delivered through Knowledge Partners and RKVY Agribusiness Incubators.",
  },
  {
    question: "How much funding can a seed-stage startup receive?",
    answer:
      "A selected seed-stage startup may receive grant-in-aid up to ₹25 lakh. The official programme brief says assistance is paid in two instalments of 50% and 50%, based on recommendations from the Selection and Investment Committee. The maximum is not a guaranteed award.",
  },
  {
    question: "Is there support for idea or pre-seed startups?",
    answer:
      "Yes. A selected idea/pre-seed startup may receive up to ₹5 lakh in one instalment. This is a separate stage and funding limit from the seed-stage support of up to ₹25 lakh.",
  },
  {
    question: "Do startups apply directly to the Ministry?",
    answer:
      "The programme is implemented through Knowledge Partners and RKVY Agribusiness Incubators. Applicants should review the official programme information and the current cohort calls from the relevant incubator for application instructions.",
  },
  {
    question: "Which sectors can be considered?",
    answer:
      "The programme covers agriculture and allied-sector innovations, including areas such as precision agriculture, farm mechanisation, post-harvest, food technology, value addition, supply chain, agricultural inputs, waste-to-wealth and green energy. Check the current call for its detailed scope.",
  },
  {
    question: "Does an advisory enquiry guarantee a grant?",
    answer:
      "No. Selection and grant amount depend on the programme's current rules, the relevant incubator's call and committee assessment. An ArthoVista enquiry does not guarantee eligibility, selection or funding.",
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

export default function RkvyRaftaarDetails() {
  const heroCardTilt = useHeroCardTilt();
  const [openFaq, setOpenFaq] = useState(0);
  const [isEnquiryVisible, setIsEnquiryVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    startupName: "",
    startupStage: "",
    sector: "",
    state: "",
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
      formId: "rkvy_raftaar_enquiry_form",
      formName: "rkvy_raftaar_scheme_enquiry",
      serviceName: "RKVY-RAFTAAR Agri Startup Grant Enquiry",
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
      "RKVY-RAFTAAR Agri-Startup Grant enquiry",
      `Startup name: ${formData.startupName.trim() || "Not provided"}`,
      `Startup stage: ${formData.startupStage || "Not provided"}`,
      `Sector: ${formData.sector || "Not provided"}`,
      `State / location: ${formData.state.trim() || "Not provided"}`,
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
          service: "RKVY-RAFTAAR Agri Startup Grant Enquiry",
          message: enquiryDetails,
          source: "rkvy-raftaar-scheme-page",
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
        startupStage: "",
        sector: "",
        state: "",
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
    <div className="bg-white text-slate-800">
      <script type="application/ld+json">
        {JSON.stringify(createPageStructuredData(pageSchema, faqs))}
      </script>

      <section className="relative isolate overflow-hidden bg-slate-900 px-6 py-10 text-white sm:py-16 lg:py-20">
        <img
          src="/rkvy_bg.webp"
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
          className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full border border-lime-200/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-4 top-16 h-72 w-72 rounded-full bg-lime-300/10 blur-3xl"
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
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-200/25 bg-lime-200/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-lime-100 sm:text-xs">
                <Leaf size={15} aria-hidden="true" />
                RKVY-RAFTAAR · Agri-Entrepreneurship
              </span>
              <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.04] tracking-tight text-white">
                RKVY-RAFTAAR Scheme: Agri-Innovation{" "}
                <span className="highlight">From Idea to Impact</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                Explore RKVY-RAFTAAR support for innovative agriculture and
                allied-sector startups, delivered through Knowledge Partners
                and RKVY Agribusiness Incubators.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3.5 text-sm font-extrabold text-[#092b22] shadow-lg shadow-black/20 transition hover:bg-lime-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Check your Eligibility
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#funding"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore the funding
                </a>
              </div>
              <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/55">
                ₹25 lakh is the maximum seed-stage support for selected
                startups, not a guaranteed or universal award.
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
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] p-7 shadow-2xl shadow-black/20 backdrop-blur-sm transition-transform duration-200 ease-out motion-reduce:transition-none sm:p-9"
              >
                <div
                  className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-lime-100/10"
                  aria-hidden="true"
                />
                <div
                  className="relative"
                  style={{
                    transform: "translateZ(18px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-200/10 text-lime-200">
                    <CircleDollarSign size={25} aria-hidden="true" />
                  </span>
                  <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-lime-200">
                    Seed-stage grant-in-aid
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-white">
                    Funding up to
                  </p>
                  <p className="mt-1 font-display text-6xl font-black tracking-tight text-white sm:text-7xl">
                    ₹25<span className="highlight">L</span>
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                    For selected seed-stage startups under the RKVY-RAFTAAR
                    Innovation and Agri-Entrepreneurship Development Programme.
                  </p>
                  <div className="mt-7 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-2">
                    <div className="flex items-start gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-lime-300"
                        aria-hidden="true"
                      />
                      Grant-in-aid, not a standard loan
                    </div>
                    <div className="flex items-start gap-2 text-sm font-semibold text-white/90">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-lime-300"
                        aria-hidden="true"
                      />
                      Released in two 50% instalments
                    </div>
                  </div>
                  <p className="mt-5 text-[11px] leading-relaxed text-white/55">
                    Selection and instalments are subject to committee
                    recommendations and the current programme call.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="funding" className="scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Programme support"
            title={<>A funding path for different <span className="highlight">startup stages</span></>}
            description="The programme offers separate assistance tracks. The maximum ₹25 lakh amount applies to selected seed-stage startups."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {fundingHighlights.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-lime-400 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-50 text-emerald-800">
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
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Agriculture and allied sectors"
            title={<>Ideas that can move the <span className='highlight'>agri-sector forward</span></>}
            description="The programme supports startups working on challenges across agriculture and allied sectors. Confirm detailed fit with the current incubator call."
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-700 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-lime-50 text-emerald-800">
                  <Icon size={19} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Incubation-led support"
              title={<>Connect with a <span className='highlight'>Knowledge Partner</span></>}
              description="Knowledge Partners and RKVY Agribusiness Incubators provide the incubation, training and programme guidance for participating startups."
            />

          </div>
          <div className="space-y-3">
            {preparationSteps.map(({ number, title, description }) => (
              <article
                key={number}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-900 font-display text-xs font-black tracking-wider text-lime-200">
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

      <section className="bg-[linear-gradient(135deg,_rgb(9,_30,_66)_0%,_rgb(14,_45,_99)_45%,_rgb(7,_23,_51)_100%)] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Your next steps"
            title={<>Build an application around your <span className='highlight'>agriculture impact</span></>}
            description="Check the current call, confirm your startup stage and prepare a focused case for the problem you are solving."
            light
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Clock3,
                title: "Check current calls",
                description:
                  "Cohort availability and deadlines vary by Knowledge Partner and R-ABI.",
              },
              {
                icon: ClipboardCheck,
                title: "Prepare your proposal",
                description:
                  "Explain your innovation, customer need, milestones and expected use of grant support.",
              },
              {
                icon: BadgeCheck,
                title: "Complete selection",
                description:
                  "Funding is considered through the relevant incubator and committee review process.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-200/10 text-lime-200">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-white/50">
            Review the official programme brief and incubator notices for
            current eligibility and application windows.
          </p>
        </div>
      </section>

      {/* <SchemeGuideSection guide={schemeSeoGuides.rkvyRaftaar} /> */}

      <section className="bg-[#F5F3EB] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
              RKVY-RAFTAAR guidance
            </span>
            <h2 className="mt-3 font-display text-3xl font-black text-slate-950 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Understand the grant ceiling, stages and incubation-led process.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `rkvy-raftaar-faq-answer-${index}`;

              return (
                <article
                  key={question}
                  className={`overflow-hidden rounded-xl border bg-white shadow-sm transition ${isOpen
                    ? "border-lime-400 ring-2 ring-lime-500/15"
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
              RKVY-RAFTAAR startup enquiry
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
              Tell us about your <span className="highlight">agriculture startup</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Share a few details so our advisory team can discuss programme
              fit, startup stage and possible next steps with you.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Startup stage and programme fit",
                "Project idea and sector",
                "Preparation and documentation guidance",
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
                    Request an RKVY-RAFTAAR assessment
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
                      htmlFor="rkvy-name"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="rkvy-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={updateField("name")}
                      onBlur={() => validateField("name")}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "rkvy-name-error" : undefined}
                      className={inputClassName}
                    />
                    {errors.name && (
                      <p
                        id="rkvy-name-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rkvy-phone"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="rkvy-phone"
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
                        aria-describedby={errors.phone ? "rkvy-phone-error" : undefined}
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
                        id="rkvy-phone-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rkvy-email"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Email Address{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="rkvy-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      onBlur={() => validateField("email")}
                      placeholder="you@startup.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "rkvy-email-error" : undefined}
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p
                        id="rkvy-email-error"
                        className="mt-1 text-xs text-rose-700"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rkvy-startup-name"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Startup Name{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="rkvy-startup-name"
                      type="text"
                      autoComplete="organization"
                      value={formData.startupName}
                      onChange={updateField("startupName")}
                      placeholder="Your startup name"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rkvy-stage"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Startup Stage{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="rkvy-stage"
                      value={formData.startupStage}
                      onChange={updateField("startupStage")}
                      className={inputClassName}
                    >
                      <option value="">Select a stage</option>
                      <option value="Idea / Pre-seed">Idea / Pre-seed</option>
                      <option value="Seed">Seed</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rkvy-sector"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Sector{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <select
                      id="rkvy-sector"
                      value={formData.sector}
                      onChange={updateField("sector")}
                      className={inputClassName}
                    >
                      <option value="">Select a sector</option>
                      <option value="Agriculture / Precision Farming">
                        Agriculture / Precision Farming
                      </option>
                      <option value="Food Technology / Processing">
                        Food Technology / Processing
                      </option>
                      <option value="Farm Mechanisation">Farm Mechanisation</option>
                      <option value="Supply Chain / Post-harvest">
                        Supply Chain / Post-harvest
                      </option>
                      <option value="Allied Agriculture">Allied Agriculture</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rkvy-state"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      State / Location{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="rkvy-state"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={updateField("state")}
                      placeholder="State or city"
                      className={inputClassName}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rkvy-project"
                      className="mb-1.5 block text-sm font-bold text-slate-700"
                    >
                      Tell Us About Your Project{" "}
                      <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="rkvy-project"
                      rows={3}
                      value={formData.projectDescription}
                      onChange={updateField("projectDescription")}
                      placeholder="Briefly describe your agri-innovation or business idea."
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
                      Submit RKVY-RAFTAAR Enquiry
                      <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs leading-relaxed text-slate-500">
                  We&apos;ll use your details to respond to this enquiry. This form
                  does not submit an application to the government programme or
                  guarantee grant approval.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {!isEnquiryVisible && (
        <a
          href="#enquiry"
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 motion-reduce:transition-none"
        >
          Know more
        </a>
      )}
    </div>
  );
}
