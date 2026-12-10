import { useState, useRef } from "react";
import {
  ArrowRight, CheckCircle2, Sparkles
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

                  {cat.importantNote && (
                    <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
                      <strong>Note:</strong> {cat.importantNote}
                    </div>
                  )}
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
      
    </div>
  );
}
