import { useState, useRef } from "react";
import {
  ArrowRight, CheckCircle2, ChevronDown, Sparkles
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { FUNDING_CATEGORIES } from "../data/eligibilityOptions";
import EligibilityQuestionnaire from "../components/eligibility/EligibilityQuestionnaire";
import EligibilityResults from "../components/eligibility/EligibilityResults";
import {
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const CHECK_ELIGIBILITY_SEO = publicSeoPages.checkEligibility;

const TRUST_INDICATORS = [
  "Personalized Scheme Matching",
  "Multiple Funding Categories",
  "Free Initial Assessment",
  "Expert Consultation Available",
];

const FAQS = [
  {
    q: "Is the eligibility check free?",
    a: "Yes. The initial assessment is free, and you can download your eligibility report as a PDF after viewing your results.",
  },
  {
    q: "What details do I need to fill in?",
    a: "Your business or applicant name, sector and state are required. You can also tell us your entity type, business stage, funding requirement and the type of support you want. No Aadhaar, PAN or bank details are needed.",
  },
  {
    q: "Why do you ask for my name and mobile number?",
    a: "They are needed to unlock your scheme matches and report. By giving your consent, you agree that Artho Vista may contact you about your eligibility and consultancy services.",
  },
  {
    q: "Does \"Likely Eligible\" mean my application will be approved?",
    a: "No. The results are preliminary matches based on the information you provide. Final approval depends on the scheme authority, bank or investor, and on verification of your documents.",
  },
  {
    q: "What do the result statuses mean?",
    a: "\"Likely Eligible\" means your details match the main criteria. \"Potentially Eligible\" means some conditions still need to be met or confirmed. \"Verification Required\" means more information or documents are needed before we can say.",
  },
  {
    q: "Do I need Udyam or DPIIT registration to use the checker?",
    a: "No. These fields are optional. Some schemes may require them when you apply, so adding them helps make your matches more accurate.",
  },
  {
    q: "Can I look for more than one type of support?",
    a: "Yes. You can select several support types, such as loans, grants and subsidies. If you are unsure, choose the \"not sure\" option.",
  },
];

const FUNDING_TICKER = ["Business Loans", "Government Grants", "Equity Funding", "Subsidies", "Tax Benefits", "MSME Incentives"];

// Hero and scroll motion. Disabled for users who prefer reduced motion.
const PAGE_STYLES = `
  @keyframes av-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
  @keyframes av-drift { 0%, 100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(36px,24px,0) scale(1.18); } }
  @keyframes av-marquee { to { transform: translateX(-50%); } }
  @keyframes av-sheen { 0%, 55% { background-position: 120% 0; } 100% { background-position: -20% 0; } }
  @keyframes av-reveal { from { opacity: .2; transform: translateY(28px); } to { opacity: 1; transform: none; } }
  .av-rise { animation: av-rise .6s cubic-bezier(.2,.8,.2,1) both; }
  .av-drift { animation: av-drift 11s ease-in-out infinite; }
  .av-marquee { animation: av-marquee 22s linear infinite; }
  .av-sheen {
    color: transparent; -webkit-background-clip: text; background-clip: text;
    background-image: linear-gradient(100deg, #FFA126 40%, #FFF0DC 50%, #FFA126 60%);
    background-size: 250% 100%; animation: av-sheen 4s ease-in-out infinite;
  }
  .av-fade-edges { -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
  @supports (animation-timeline: view()) {
    .av-reveal { animation: av-reveal linear both; animation-timeline: view(); animation-range: entry 0% entry 140px; }
  }
  .av-scroll { scrollbar-width: none; }
  .av-scroll::-webkit-scrollbar { display: none; }
  @media (prefers-reduced-motion: reduce) {
    .av-rise, .av-drift, .av-marquee, .av-sheen, .av-reveal { animation: none; }
  }
`;

export default function CheckEligibility() {
  useDocumentMetadata(
    CHECK_ELIGIBILITY_SEO.title,
    CHECK_ELIGIBILITY_SEO.description,
    {
      canonical: CHECK_ELIGIBILITY_SEO.canonical,
      image: CHECK_ELIGIBILITY_SEO.image,
      imageAlt: CHECK_ELIGIBILITY_SEO.imageAlt,
    }
  );

  const [preselectedCategory, setPreselectedCategory] = useState("");
  const [preselectedSupportType, setPreselectedSupportType] = useState("");
  const [assessmentData, setAssessmentData] = useState(null);

  const questionnaireRef = useRef(null);

  const scrollToQuestionnaire = () => {
    questionnaireRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleExploreCategory = (cat) => {
    setPreselectedCategory(cat.id);
    setPreselectedSupportType(cat.supportType);
    setAssessmentData(null);
    setTimeout(() => scrollToQuestionnaire(), 60);
  };

  const handleAssessmentComplete = (data) => {
    setAssessmentData(data);
    setTimeout(() => scrollToQuestionnaire(), 60);
  };

  return (
    <div className="bg-[#F5F3EB] text-[#334155]">
      <script type="application/ld+json">
        {JSON.stringify(
          createPageStructuredData(
            createSimpleWebPageSchema(CHECK_ELIGIBILITY_SEO),
            FAQS
          )
        )}
      </script>
      <style>{PAGE_STYLES}</style>

      {/* SECTION A: COMPACT HERO + IMMEDIATE ELIGIBILITY CHECKER */}
      <section className="relative overflow-hidden bg-[#101E36] pt-9 sm:pt-16 pb-20 sm:pb-28 px-4 sm:px-6 text-white">
        {/* Soft drifting light in the brand blue, green and orange */}
        {/* <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="av-drift absolute -top-32 -right-28 w-[26rem] h-[26rem]" style={{ background: "radial-gradient(closest-side, rgba(8,63,155,0.95), transparent)" }} />
          <div className="av-drift absolute top-1/3 -left-40 w-[24rem] h-[24rem] [animation-delay:-4s]" style={{ background: "radial-gradient(closest-side, rgba(8,127,50,0.38), transparent)" }} />
          <div className="av-drift absolute -bottom-32 right-0 w-[22rem] h-[22rem] [animation-delay:-7s]" style={{ background: "radial-gradient(closest-side, rgba(246,84,8,0.26), transparent)" }} />
        </div> */}

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <p className="av-rise inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-[11px] sm:text-xs font-semibold tracking-wide text-slate-100 mb-5">
            <Sparkles size={13} className="text-[#FFA126] shrink-0" />
            <span>Artho Vista Multi-Scheme Assessment</span>
          </p>

          <h1 className="av-rise [animation-delay:80ms] font-display font-black text-[1.9rem] sm:text-5xl leading-[1.15] tracking-[-0.03em] text-white max-w-4xl mx-auto text-balance">
            Discover <span className="av-sheen">MSME Funding</span> Opportunities Your Business May Qualify For
          </h1>

          <p className="av-rise [animation-delay:160ms] text-slate-300 text-sm sm:text-base mt-4 leading-[1.65] max-w-[54ch] mx-auto">
            Find loans, grants, equity funding, subsidies and government incentives suited to your business. Answer a few simple questions and receive a personalized eligibility report.
          </p>

          {/* Moving strip of funding types (decorative; the text above says the same) */}
          <div aria-hidden="true" className="av-rise [animation-delay:240ms] av-fade-edges overflow-hidden -mx-4 sm:mx-auto sm:max-w-3xl mt-6">
            <div className="av-marquee flex w-max">
              {[...FUNDING_TICKER, ...FUNDING_TICKER].map((item, i) => (
                <span key={i} className="mr-2.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFA126]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <ul className="av-rise [animation-delay:320ms] grid grid-cols-2 lg:grid-cols-4 gap-px mt-6 max-w-4xl mx-auto overflow-hidden rounded-2xl border border-white/12 bg-white/10">
            {TRUST_INDICATORS.map((item) => (
              <li key={item} className="flex items-center gap-2 bg-[#101E36]/75 px-3 py-3 text-left text-[11px] sm:text-xs font-semibold leading-tight text-slate-100">
                <CheckCircle2 size={15} className="text-[#64B021] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* QUICK ELIGIBILITY CHECKER OR RESULTS RIGHT BELOW HERO */}
      <section ref={questionnaireRef} id="eligibility-assessment" className="-mt-10 sm:-mt-12 relative z-20 pb-10 sm:pb-14 px-3 sm:px-6 max-w-4xl mx-auto scroll-mt-20 sm:scroll-mt-24">
        {!assessmentData ? (
          <EligibilityQuestionnaire
            preselectedCategory={preselectedCategory}
            preselectedSupportType={preselectedSupportType}
            onAssessmentComplete={handleAssessmentComplete}
          />
        ) : (
          <EligibilityResults
            assessmentData={assessmentData}
            onStartOver={() => {
              setAssessmentData(null);
              scrollToQuestionnaire();
            }}
          />
        )}
      </section>

      {/* SECTION B: FUNDING CATEGORIES */}
      <section className="py-10 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="av-reveal text-center max-w-2xl mx-auto mb-6 sm:mb-12">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#087F32]">
            <span className="w-6 h-[2px] bg-[#087F32] rounded-full" aria-hidden="true" />
            <span>5 Financial Assistance Categories</span>
            <span className="w-6 h-[2px] bg-[#087F32] rounded-full" aria-hidden="true" />
          </p>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-[#101E36] tracking-tight mt-2.5">
            Explore Funding Categories
          </h2>
          <p className="text-sm sm:text-base text-[#52647A] mt-3 leading-relaxed">
            Select a category to preselect it in the eligibility questionnaire, or evaluate all categories together.
          </p>
        </div>

        {/* Phones: swipeable row. Tablet and up: centred wrapping grid. */}
        <p className="md:hidden flex items-center justify-end gap-1.5 text-xs font-semibold text-[#087F32] mb-2" aria-hidden="true">
          Swipe to see more <ArrowRight size={14} />
        </p>
        <div className="av-reveal av-scroll flex overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pt-1 pb-5 gap-4 md:flex-wrap md:justify-center md:overflow-visible md:mx-0 md:px-0 md:pb-0 md:gap-6">
          {FUNDING_CATEGORIES.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="group relative overflow-hidden snap-start shrink-0 w-[84%] sm:w-[60%] md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white rounded-2xl border border-[#E2DCCB] shadow-[0_6px_22px_rgba(16,30,54,0.04)] hover:shadow-[0_16px_34px_rgba(16,30,54,0.09)] hover:border-[#087F32]/35 transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#087F32]" />
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#E5F5E5] border border-[#C3E5C3] text-[#087F32] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <Icon size={22} />
                    </div>
                    <span aria-hidden="true" className="font-display font-black text-2xl text-[#101E36]/10">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#101E36] tracking-tight">{cat.title}</h3>
                  <p className="text-xs sm:text-sm text-[#52647A] mt-2 leading-relaxed">{cat.description}</p>

                  <div className="mt-5 pt-4 border-t border-[#EFECE1]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                      Indicative Examples
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#334155] font-medium">
                      {cat.examples.map((ex) => (
                        <li key={ex} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* {cat.importantNote && (
                    <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
                      <strong>Note:</strong> {cat.importantNote}
                    </div>
                  )} */}
                </div>

                <button
                  type="button"
                  onClick={() => handleExploreCategory(cat)}
                  className="mt-5 sm:mt-6 w-full min-h-12 py-3 px-4 rounded-xl active:scale-[0.98] touch-manipulation bg-[#101E36] hover:bg-[#083F9B] text-white font-display text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083F9B] cursor-pointer"
                >
                  <span>Explore {cat.title}</span>
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION C: FAQ */}
      <section aria-labelledby="faq-heading" className="pb-12 sm:pb-24 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="text-center mb-6 sm:mb-10">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#EA580C]">
            <span className="w-6 h-[2px] bg-[#EA580C] rounded-full" aria-hidden="true" />
            <span>FAQ</span>
            <span className="w-6 h-[2px] bg-[#EA580C] rounded-full" aria-hidden="true" />
          </p>
          <h2 id="faq-heading" className="font-display font-black text-2xl sm:text-4xl text-[#101E36] tracking-tight mt-2.5">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#52647A] mt-3 leading-relaxed">
            Quick answers about the eligibility check and your results.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="av-reveal group bg-white rounded-2xl border border-[#E2DCCB] open:border-[#EA580C]/45 open:shadow-[0_10px_24px_rgba(16,30,54,0.06)] transition-all duration-200"
            >
              <summary className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl cursor-pointer list-none touch-manipulation active:bg-[#F5F3EB]/60 [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]">
                <span className="font-display font-bold text-sm sm:text-base text-[#101E36] leading-snug">
                  {faq.q}
                </span>
                <span className="w-8 h-8 shrink-0 rounded-full bg-[#F5F3EB] border border-[#E2DCCB] text-[#101E36] flex items-center justify-center transition-all duration-200 group-open:rotate-180 group-open:bg-[#101E36] group-open:border-[#101E36] group-open:text-white">
                  <ChevronDown size={16} />
                </span>
              </summary>
              <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                <p className="pt-3 border-t border-[#EFECE1] text-sm text-[#52647A] leading-[1.68]">
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>

    </div>
  );
}