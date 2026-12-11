
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, Star, ArrowRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "ArthoVista helped us secure MSME funding through PMEGP scheme. Their team was very professional and guided us at every step.",
    name: "Ramesh Patel",
    role: "Founder, Digital Fresh",
    rating: 5,
  },
  {
    quote:
      "Their expertise in company registration and compliance saved us months of effort. Highly recommended for every entrepreneur.",
    name: "Priya Mehta",
    role: "Co-Founder, TechBridge",
    rating: 5,
  },
  {
    quote:
      "Got our NGO registered and 80G certification done within weeks. Their team was very responsive and knowledgeable.",
    name: "Amit Sharma",
    role: "Trustee, Asha Foundation",
    rating: 5,
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
      setIsAnimating(false);
    }, 650);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 4500);
    return () => clearInterval(interval);
  }, [isAnimating]);

  const active = testimonials[activeIndex];
  const next = testimonials[(activeIndex + 1) % testimonials.length];
  const last = testimonials[(activeIndex + 2) % testimonials.length];

  if (!active) return null;

  return (
    <section className="relative py-16 sm:py-20 overflow-hidden border-y border-white/10"
      style={{
        background:
          "linear-gradient(120deg, #0B172B 0%, #101E36 48%, #142D4D 100%)",
      }}
    >
      {/* Subtle background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-400/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* LEFT SIDE */}
          <div className="flex flex-col">
            <div className="eyebrow mb-4 text-orange-400">
              Client Testimonials
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-display font-black text-white leading-tight tracking-tight">
              Trusted by businesses
              <br />
              <span className="text-orange-400">across India.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mt-5 max-w-lg">
              We believe every successful business relationship starts
              with trust. Here's what our clients say about working
              with Artho Vista.
            </p>

            <p className="text-slate-400 font-medium text-sm mt-8 mb-5">
              Helping businesses move forward with confidence.
            </p>

            {/* STATISTICS */}
            <div className="grid grid-cols-3 border-y border-white/15 py-5">
              <div className="pr-2 sm:pr-4">
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                  500+
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">
                  Businesses Served
                </p>
              </div>

              <div className="px-2 sm:px-4 border-l border-white/15">
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                  ₹50Cr+
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">
                  Funding Facilitated
                </p>
              </div>

              <div className="pl-2 sm:pl-4 border-l border-white/15">
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                  98%
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">
                  Success Rate
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a
                href="tel:+919319013789"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-3 text-sm font-bold text-white hover:border-green-400 hover:text-green-400 transition-all"
              >
                <Phone size={16} />
                Let's Talk
                <span className="hidden sm:inline text-slate-400 font-medium">
                  +91 93190 13789
                </span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-950/20 hover:bg-orange-600 transition-colors"
              >
                Contact Us
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE - STACKED TESTIMONIAL DECK */}
          <div className="w-full min-w-0 flex flex-col items-center">
            <div className="relative w-full max-w-[430px] h-[310px] sm:h-[330px]">

              {/* THIRD CARD */}
              <div
                className="absolute inset-x-8 top-0 h-[280px] sm:h-[300px] rounded-2xl bg-white border border-slate-200 shadow-md"
                style={{
                  transform: "translateY(-15px) scale(0.91)",
                  zIndex: 1,
                }}
              />

              {/* SECOND CARD */}
              <div
                className="absolute inset-x-4 top-0 h-[280px] sm:h-[300px] rounded-2xl bg-white border border-slate-200 shadow-lg"
                style={{
                  transform: "translateY(-7px) scale(0.96)",
                  zIndex: 2,
                }}
              />

              {/* ACTIVE CARD */}
              <div
                key={activeIndex}
                className={`absolute inset-0 z-10 h-[280px] sm:h-[300px] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden ${
                  isAnimating ? "testimonial-deck-exit" : "testimonial-deck-enter"
                }`}
              >
                {/* CLIENT HEADER */}
                <div className="flex items-center gap-3 px-5 sm:px-6 py-5 border-b border-slate-100">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-orange-100 flex items-center justify-center text-[#C94308] font-black text-sm">
                    {active.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-bold text-[#101E36] text-sm truncate">
                      {active.name}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {active.role}
                    </p>
                  </div>

                  <div className="ml-auto text-orange-500 text-3xl font-serif font-black">
                    “
                  </div>
                </div>

                {/* TESTIMONIAL CONTENT */}
                <div className="px-5 sm:px-6 py-5">
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={17}
                        className="text-orange-500 fill-orange-500"
                      />
                    ))}
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                    "{active.quote}"
                  </p>
                </div>

                {/* BOTTOM ACCENT */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087F32] via-[#359F24] to-[#F65408]" />
              </div>
            </div>

            {/* NAVIGATION */}
            <div className="flex justify-center items-center gap-3 mt-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-orange-400"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
