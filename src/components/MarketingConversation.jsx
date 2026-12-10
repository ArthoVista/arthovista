import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const conversations = [
  {
    question: "Which government schemes can support my business?",
    answer:
      "We'll help you explore relevant schemes, eligibility criteria and funding opportunities.",
    topic: "Government Schemes",
  },
  {
    question: "Can I get funding without heavy collateral?",
    answer:
      "Explore suitable credit options and government-backed programmes for your business.",
    topic: "Funding Guidance",
  },
  {
    question: "How do I register and formalise my business?",
    answer:
      "Get guidance on company registration, MSME recognition, licences and certifications.",
    topic: "Business Setup",
  },
  {
    question: "How can I take my business to the next level?",
    answer:
      "Discover practical support across digital presence, business planning and growth.",
    topic: "Business Growth",
  },
];

const QUESTION_TIME = 3800;
const ANSWER_TIME = 4800;

export default function MarketingConversation({ className = "" }) {
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState("question");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (stage === "question") {
        setStage("answer");
      } else {
        setStage("question");
        setIndex((current) => (current + 1) % conversations.length);
      }
    }, stage === "question" ? QUESTION_TIME : ANSWER_TIME);

    return () => clearTimeout(timer);
  }, [stage, index]);

  const nextConversation = () => {
    setIndex((current) => (current + 1) % conversations.length);
    setStage("question");
  };

  const current = conversations[index];

  return (
    <div className={`relative w-full ${className}`}>
      {/* CONVERSATION SPEECH BUBBLES (dedicated flow row so bubbles never overlap faces) */}
      <div className="relative z-30 grid grid-cols-2 gap-2.5 sm:gap-4 items-end min-h-[112px] sm:min-h-[132px] mb-2 sm:mb-3">
        {/* AMAN QUESTION BUBBLE */}
        <div
          className={`transition-all duration-500 ${
            stage === "question"
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-65 translate-y-0.5 scale-[0.98]"
          }`}
        >
          <div className="relative bg-white/95 backdrop-blur-sm border border-[#DCE6DC] rounded-2xl rounded-bl-sm px-3 py-2.5 sm:px-4 sm:py-3.5 shadow-[0_10px_25px_rgba(23,61,50,0.12)]">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-[#E96A32] mb-1">
              Aman · Consultant
            </p>
            <p className="text-[11px] sm:text-[13px] font-semibold leading-snug sm:leading-relaxed text-[#25342F]">
              {current.question}
            </p>
            <div className="hidden sm:block absolute -bottom-[7px] left-6 w-3.5 h-3.5 rotate-45 bg-white border-r border-b border-[#DCE6DC]" />
          </div>
        </div>

        {/* PRIYA ANSWER BUBBLE */}
        <div
          className={`transition-all duration-500 ${
            stage === "answer"
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-2 scale-95 pointer-events-none"
          }`}
        >
          <div className="relative bg-[#173D32]/95 backdrop-blur-sm rounded-2xl rounded-br-sm px-3 py-2.5 sm:px-4 sm:py-3.5 shadow-[0_12px_30px_rgba(23,61,50,0.2)]">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-[#F2A477] mb-1">
              Priya · Business Advisor
            </p>
            <p className="text-[11px] sm:text-[13px] font-medium leading-snug sm:leading-relaxed text-white">
              {current.answer}
            </p>
            <div className="hidden sm:block absolute -bottom-[7px] right-6 w-3.5 h-3.5 rotate-45 bg-[#173D32]" />
          </div>
        </div>
      </div>

      {/* MAIN CONSULTANT STAGE */}
      <div className="relative w-full h-[220px] sm:h-[290px] md:h-[320px] lg:h-[370px] xl:h-[400px]">
        {/* AMAN - LEFT */}
        <div className="absolute bottom-0 left-0 w-[49%] h-full flex items-end justify-center z-10 pointer-events-none">
          <img
            src="/marketing-boy.webp"
            alt="Aman, business consultant"
            draggable={false}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-contain object-bottom select-none"
          />
        </div>

        {/* PRIYA - RIGHT */}
        <div className="absolute bottom-0 right-0 w-[49%] h-full flex items-end justify-center z-10 pointer-events-none">
          <img
            src="/marketing-girl.webp"
            alt="Priya, business advisor"
            draggable={false}
            loading="eager"
            className="w-full h-full object-contain object-bottom select-none"
          />
        </div>

        {/* BOTTOM IMAGE BLENDING */}
        <div className="absolute bottom-0 left-0 w-full h-[24%] z-20 pointer-events-none bg-gradient-to-t from-[#F5F3EB] via-[#F5F3EB]/70 to-transparent" />

        {/* CONVERSATION INDICATOR */}
        <div className="absolute z-40 bottom-2 right-2 sm:bottom-3 sm:right-3 flex items-center gap-1.5 sm:gap-2 bg-white/95 backdrop-blur-md border border-[#DCE6DC] rounded-full px-2.5 sm:px-3 py-1.5 sm:py-2 shadow-[0_5px_18px_rgba(23,61,50,0.12)]">
          <span className="text-[10px] sm:text-[11px] font-semibold text-[#64816E] whitespace-nowrap">
            {current.topic}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E96A32] shrink-0" />
          <span className="text-[10px] text-[#829087] tabular-nums">
            {index + 1}/4
          </span>
          <button
            type="button"
            onClick={nextConversation}
            aria-label="Next conversation"
            className="ml-0.5 w-6 h-6 shrink-0 rounded-full bg-[#173D32] text-white flex items-center justify-center hover:bg-[#245443] transition-colors cursor-pointer"
          >
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
