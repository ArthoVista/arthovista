import { useState, useRef } from "react";
import {
  ArrowRight, CheckCircle2, ChevronDown, Sparkles
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { FUNDING_CATEGORIES } from "../data/eligibilityOptions";
import EligibilityQuestionnaire from "../components/eligibility/EligibilityQuestionnaire";
import EligibilityResults from "../components/eligibility/EligibilityResults";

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

export default function CheckEligibility() {
  useDocumentMetadata(
    "Check Your Eligibility | Multi-Scheme Government Funding Checker | Artho Vista",
    "Discover government loans, grants, equity funding, subsidies and MSME incentives your business may qualify for. Complete a quick assessment and download your personalized eligibility report.",
    { canonical: "https://www.arthovista.com/check-eligibility" }
  );

  const [preselectedCategory, setPreselectedCategory] = useState("");
  const [preselectedSupportType, setPreselectedSupportType] = useState("");
  const [assessmentData, setAssessmentData] = useState(null);

  const questionnaireRef = useRef(null);
  const categoriesRef = useRef(null);

  const scrollToQuestionnaire = () => {
    questionnaireRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToCategories = () => {
    categoriesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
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
      {/* SECTION A: COMPACT HERO + IMMEDIATE ELIGIBILITY CHECKER */}
      <section
        className="relative overflow-hidden pt-12 pb-16 px-4 sm:px-6 text-white"
        style={{
          background: "linear-gradient(135deg, #091E42 0%, #0E2D63 50%, #071733 100%)",
        }}
      >
        <div className="absolute top-0 right-0 w-[480px] h-[320px] bg-teal-500/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={13} />
            Artho Vista Multi-Scheme Assessment
          </span>

          <h1 className="font-display font-black text-3xl sm:text-5xl leading-[1.12] tracking-tight text-white">
            Discover Government Funding Opportunities Your Business May Qualify For
          </h1>

          <p className="text-slate-200 text-sm sm:text-base mt-4 leading-relaxed max-w-2xl mx-auto">
            Find loans, grants, equity funding, subsidies and government incentives suited to your business. Answer a few simple questions and receive a personalized eligibility report.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6">
            {TRUST_INDICATORS.map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
                <CheckCircle2 size={15} className="text-teal-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ELIGIBILITY CHECKER OR RESULTS RIGHT BELOW HERO */}
      <section ref={questionnaireRef} id="eligibility-assessment" className="-mt-8 relative z-20 pb-14 px-4 sm:px-6 max-w-4xl mx-auto scroll-mt-24">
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
      <section ref={categoriesRef} className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            5 Financial Assistance Categories
          </span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-[#091E42] mt-2">
            Explore Funding Categories
          </h2>
          <p className="text-sm sm:text-base text-[#52647A] mt-3">
            Select a category to preselect it in the eligibility questionnaire, or evaluate all categories together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FUNDING_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl border border-[#E8EDF4] shadow-xs hover:shadow-card-3d transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F0FDFA] border border-teal-200/70 text-[#0D9488] flex items-center justify-center mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#091E42]">{cat.title}</h3>
                  <p className="text-xs sm:text-sm text-[#52647A] mt-2 leading-relaxed">{cat.description}</p>

                  <div className="mt-4 pt-4 border-t border-[#F1F5F9]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                      Indicative Examples
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#334155] font-medium">
                      {cat.examples.map((ex) => (
                        <li key={ex} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                          {ex}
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
                  className="mt-6 w-full py-3 rounded-xl bg-[#091E42] hover:bg-[#0E2D63] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Explore {cat.title}
                  <ArrowRight size={15} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION C: FAQ */}
      <section aria-labelledby="faq-heading" className="pb-16 sm:pb-20 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C65A2E]">
            FAQ
          </span>
          <h2 id="faq-heading" className="font-display font-black text-2xl sm:text-4xl text-[#091E42] mt-2">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#52647A] mt-3">
            Quick answers about the eligibility check and your results.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="group bg-white rounded-2xl border border-[#E8EDF4] open:border-[#E96A32]/40 open:shadow-md transition-all"
            >
              <summary className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E96A32]">
                <span className="font-display font-bold text-sm sm:text-base text-[#091E42]">
                  {faq.q}
                </span>
                <span className="w-8 h-8 shrink-0 rounded-full bg-[#F5F3EB] text-[#091E42] flex items-center justify-center transition-all group-open:rotate-180 group-open:bg-[#091E42] group-open:text-white">
                  <ChevronDown size={16} />
                </span>
              </summary>
              <p className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-[#52647A] leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

    </div>
  );
}