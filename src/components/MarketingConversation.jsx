import { useEffect, useState } from "react";

const SPEAKERS = {
  aman: { name: "Aman", role: "MSME Consultant" },
  priya: { name: "Priya", role: "Business Advisor" },
};

const LINES = [
  { who: "aman", text: "Looking to grow your business but unsure which government schemes you qualify for?" },
  { who: "priya", text: "We help you find the right funding, subsidies and support for your business." },
  { who: "aman", text: "Need a business loan without heavy collateral requirements?" },
  { who: "priya", text: "Explore schemes like MUDRA and CGTMSE with guidance at every step." },
  { who: "aman", text: "Not sure which state or central MSME scheme is right for you?" },
  { who: "priya", text: "Let's identify the benefits and opportunities your business can access." },
];

const SPEAK_TIME = 4500;
const PAUSE_TIME = 500;

function SpeechBubble({ who, text, show }) {
  const { name, role } = SPEAKERS[who];
  const isRight = who === "priya";

  return (
    <div
      aria-hidden={!show}
      className={`[grid-area:1/1] self-end relative w-[85%] lg:w-[72%] transition-all duration-500 ease-out ${isRight ? "justify-self-end origin-bottom-right" : "justify-self-start origin-bottom-left"
        } ${show ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-75 translate-y-4 pointer-events-none"}`}
    >
      <div
        className={`relative rounded-3xl bg-white border-2 px-4 py-3 lg:px-5 lg:py-4 shadow-xl ${isRight ? "border-blue-500 shadow-blue-500/15" : "border-green-500 shadow-green-500/15"
          }`}
      >
        <p className="text-xs md:text-sm lg:text-base font-semibold leading-relaxed text-slate-800">
          {text}
        </p>

        <p className="mt-1.5 text-[10px] sm:text-xs text-slate-500">
          <span className={`font-bold ${isRight ? "text-blue-600" : "text-green-600"}`}>
            {name}
          </span>
          {" · "}
          {role}
        </p>

        {/* Tail pointing down to the speaker */}
        <div
          className={`absolute -bottom-[9px] w-4 h-4 bg-white rotate-45 border-r-2 border-b-2 rounded-br-[3px] ${isRight ? "right-[28%] border-blue-500" : "left-[28%] border-green-500"
            }`}
        />
      </div>
    </div>
  );
}

export default function MarketingConversation({ className = "" }) {
  const [index, setIndex] = useState(0);
  const [speaking, setSpeaking] = useState(true);
          {/* Clean, High-Resolution Cutout */}
         <div> <img
            src="/marketing-boy.webp"
            alt="Aman - MSME Funding Consultant"
            width="1106"
            height="1422"
            className="w-full ml-0 h-auto object-contain block drop-shadow-md select-none pointer-events-none"
            loading="lazy"
            draggable={false}
          />
        </div>

  useEffect(() => {
    const timer = setTimeout(() => {
      if (speaking) {
        setSpeaking(false);
      } else {
        setIndex((prev) => (prev + 1) % LINES.length);
        setSpeaking(true);
      }
    }, speaking ? SPEAK_TIME : PAUSE_TIME);

    return () => clearTimeout(timer);
  }, [speaking]);

  return (
    <div><div className={`flex flex-col w-full ${className}`}>
      {/* Negative margin pulls the bubble into the PNG's transparent area */}
      <div className="relative z-20 grid -mb-6 sm:-mb-8 lg:-mb-12">
        {LINES.map((line, i) => (
          <SpeechBubble
            key={line.text}
            who={line.who}
            text={line.text}
            show={speaking && i === index}
          />
        ))}
          {/* Clean, High-Resolution Cutout
          <img
            src="/marketing-girl.webp"
            alt="Priya - Growth & Subsidy Specialist"
            width="1106"
            height="1422"
            className="w-full ml-12 h-auto object-contain block drop-shadow-md select-none pointer-events-none"
            loading="lazy"
            draggable={false}
          /> */}
        </div>
      </div>

      <img
        src="/Consultants.png"
        alt="Aman and Priya, MSME business consultants"
        className="block mx-auto w-auto h-auto max-w-full max-h-[300px] sm:max-h-[320px] md:max-h-[400px] lg:max-h-[500px]"
      />
    </div>
  );
}