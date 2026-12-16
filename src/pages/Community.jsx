import { Link } from "react-router-dom";
import { ArrowRight, Clock, Phone, Sparkles, Users } from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { useConsultation } from "../context/ConsultationContext";

export default function Community() {
  const { openConsultationModal } = useConsultation();

  useDocumentMetadata(
    "Artha Elite | Coming Soon | ArthoVista",
    "Artha Elite by ArthoVista is launching soon — a dedicated network for ambitious founders, MSMEs, and business leaders across India."
  );

  return (
    <div className="w-full bg-[#F5F3EB]">
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
        {/* Soft ambient accents */}
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-orange-200/35 blur-[110px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-emerald-200/35 blur-[110px] pointer-events-none"
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="bg-white/95 border border-[#E6E0D0] rounded-3xl p-8 sm:p-12 md:p-14 text-center shadow-[0_20px_50px_rgba(16,30,54,0.06)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF5EF] border border-[#CFE6D7] text-[#16835D] text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              <span>Artha Elite</span>
            </div>

            <h1
              className="font-display font-black text-[#101E36] tracking-tight leading-[1.1]"
              style={{ fontSize: "clamp(32px, 5vw, 54px)" }}
            >
              Coming <span className="highlight">Soon</span>
            </h1>

            <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-medium">
              We&apos;re building <strong className="text-[#101E36]">Artha Elite</strong> — an exclusive community space by ArthoVista for founders, MSME leaders, and growth-focused businesses.
            </p>

            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-[#F5F3EB] border border-[#E6E0D0] text-xs sm:text-sm font-semibold text-[#142D4E]">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} className="text-[#EA580C]" />
                Launching Soon
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={15} className="text-[#16835D]" />
                ArthoVista Community
              </span>
            </div>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => openConsultationModal("Artha Elite Community")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#159B68] to-[#087A52] hover:from-[#19AD77] hover:to-[#0A8B5E] text-white font-bold text-sm shadow-[0_7px_20px_rgba(16,145,98,0.22)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <Phone size={15} />
                <span>Book a Consultation</span>
              </button>

              <Link
                to="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#F5F3EB] hover:bg-[#ECE8DA] text-[#142D4E] font-bold text-sm border border-[#E0D9C5] transition-all duration-300"
              >
                <span>Back to Home</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
