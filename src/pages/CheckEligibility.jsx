import { useState, useRef } from "react";
import {
  ArrowRight, CheckCircle2, ShieldCheck, Layers, FileCheck2,
  ClipboardList, Sparkles, Compass, Award, Users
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

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Tell Us About Your Business",
    desc: "Share your entity type, sector, location, stage, and registrations in a simple guided flow.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Select Your Funding Requirements",
    desc: "Choose loans, grants, equity, subsidies, or let us evaluate all applicable categories.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Discover Matching Schemes",
    desc: "Get transparent rule-based matches with clear reasons, missing requirements, and documents.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Download Your Eligibility Report",
    desc: "Unlock your personalized A4 PDF report and connect with an Artho Vista consultant.",
    icon: FileCheck2,
  },
];

const WHY_ARTHO_VISTA = [
  {
    title: "Multiple Scheme Categories in One Place",
    desc: "Evaluate business loans, grants, equity funds, subsidies, and support schemes in one assessment.",
    icon: Layers,
  },
  {
    title: "Personalized Scheme Discovery",
    desc: "Deterministic rule matching tailored to your sector, entity type, state, and business stage.",
    icon: Sparkles,
  },
  {
    title: "Clear Eligibility Explanations",
    desc: "See exactly which criteria are satisfied, what needs verification, and why a scheme may not fit.",
    icon: ShieldCheck,
  },
  {
    title: "Estimated Benefits Where Calculable",
    desc: "Published scheme ceilings and indicative benefit structures without misleading guarantees.",
    icon: Award,
  },
  {
    title: "Document Requirement Checklist",
    desc: "Know the exact DPR, registration, and compliance documents required before you apply.",
    icon: FileCheck2,
  },
  {
    title: "Expert Assistance from Artho Vista Consultants",
    desc: "Get hands-on guidance for DPR preparation, portal filings, and lender/nodal follow-ups.",
    icon: Users,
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
    <div className="bg-[#f8fafc] text-[#334155]">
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

      {/* SECTION C: HOW IT WORKS
      <section className="py-14 sm:py-16 px-4 sm:px-6 bg-white border-t border-b border-[#E8EDF4]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              Simple 4-Step Process
            </span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#091E42] mt-2">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#091E42] text-white flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <span className="font-display font-black text-2xl text-[#CBD5E1]">{item.step}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#091E42]">{item.title}</h3>
                  <p className="text-xs text-[#52647A] mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D: WHY USE ARTHO VISTA'S ELIGIBILITY CHECKER? */}
      {/* <section className="py-16 px-4 sm:px-6 bg-white border-t border-[#E8EDF4]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Built for Transparency & Accuracy
            </span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#091E42] mt-2">
              Why Use Artho Vista&apos;s Eligibility Checker?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_ARTHO_VISTA.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 rounded-2xl border border-[#E8EDF4] bg-[#F8FAFC]">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center mb-4">
                    <Icon size={19} />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#091E42]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#52647A] mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* SECTION E: FINAL CTA */}
      {/* <section className="py-16 px-4 sm:px-6 bg-gradient-to-br from-[#F0FDFA] via-white to-[#FFF7ED] border-t border-[#E8EDF4]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-black text-2xl sm:text-4xl text-[#091E42]">
            Your Next Funding Opportunity Could Be One Step Away.
          </h2>
          <p className="text-sm sm:text-base text-[#52647A] mt-3 max-w-xl mx-auto">
            Discover which government loans, grants, equity funds, and subsidies align with your business profile today.
          </p>
          <button
            type="button"
            onClick={scrollToQuestionnaire}
            className="mt-7 inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white font-bold text-sm sm:text-base shadow-orange-glow hover:opacity-95 transition-all cursor-pointer"
          >
            Check Your Eligibility Now
            <ArrowRight size={17} />
          </button>
        </div>
      </section> */}
    </div>
  );
}
