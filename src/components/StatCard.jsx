import { useState, useEffect, useRef } from "react";

function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setCount(target);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const num = parseInt(target.replace(/\D/g, "")) || 0;
          if (!num) {
            setCount(target);
            return;
          }
          const step = num / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= num) {
              setCount(target);
              clearInterval(timer);
            } else {
              const [, prefix, , suffix] = target.match(/^(\D*)(\d+)(.*)$/);
              setCount(`${prefix}${Math.floor(start)}${suffix}`);
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

export default function StatCard({ value, label, icon: Icon }) {
  const { count, ref } = useCountUp(value);
  return (
    <div
      ref={ref}
      className="group relative flex flex-col items-center justify-center text-center px-3 py-5 sm:px-5 sm:py-7 border-r border-b border-[#142D4E]/10 transition-colors duration-300 hover:bg-white"
    >
      <div
        className="mb-2 sm:mb-3 w-10 h-10 rounded-xl flex items-center justify-center
          bg-[#E96A32]/10 text-[#D96836]
          transition-transform duration-300 group-hover:bg-[#E96A32]/15 group-hover:scale-105"
      >
        <Icon size={20} strokeWidth={1.9} />
      </div>

      <div className="font-display text-3xl sm:text-[34px] lg:text-[38px] font-black text-[#142D4E] tracking-normal tabular-nums leading-none">
        {count || value}
      </div>
      <div className="mt-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#475569]">
        {label}
      </div>
    </div>
  );
}
