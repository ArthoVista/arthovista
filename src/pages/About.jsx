import {
  MapPin, Eye, Target, Award, Lightbulb, ShieldCheck,
  User, BarChart3, FileText, Phone,
  TrendingUp, Heart, HandCoins, Star, Building2, Users
} from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { useConsultation } from "../context/ConsultationContext";
import StatCard from "../components/StatCard";
import {
  createLocalBusinessSchema,
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const ABOUT_SEO = publicSeoPages.about;
const aboutStructuredData = createPageStructuredData(
  createSimpleWebPageSchema(ABOUT_SEO, { pageType: "AboutPage" }),
  [],
  [createLocalBusinessSchema()]
);

const stats = [
  { value: "500+", label: "MSMEs Served", icon: Users },
  { value: "₹50Cr+", label: "Funding Facilitated", icon: TrendingUp },
  { value: "10+", label: "Years of Expertise", icon: Award },
  { value: "28+", label: "States Covered", icon: MapPin },
];

const highlights = [
  { icon: MapPin, title: "Pan-India Reach", desc: "24+ states served, headquartered in Noida — India's MSME capital.", color: "text-blue-600 bg-blue-50" },
  { icon: Award, title: "KVIC Empanelled", desc: "Officially empanelled with KVIC and MSME ministry for scheme facilitation.", color: "text-purple-600 bg-purple-50" },
  { icon: HandCoins, title: "PMEGP Facilitated", desc: "Consistently ranked one of India's top scheme grants and executions.", color: "text-green-600 bg-green-50" },
  { icon: Heart, title: "People First", desc: "We don't rest until you get your funding — our commission is literally growth.", color: "text-orange-600 bg-orange-50" },
];

const journey = [
  { year: "2018", title: "Founded in Noida", desc: "Started with expert consultants helping UP MSMEs navigate PMEGP and Udyam applications.", icon: Building2 },
  { year: "2019", title: "KVIC Empanelment", desc: "Became officially empanelled with KVIC to facilitate PMEGP subsidy schemes across India.", icon: Award },
  { year: "2021", title: "Pan-India Expansion", desc: "Expanded services to 24+ states, helping businesses access funding and government schemes.", icon: TrendingUp },
  { year: "2024", title: "₹50Cr+ Milestone", desc: "Surpassed ₹50 Crore in funding facilitated for MSMEs and startups across India.", icon: Star },
];

const values = [
  { icon: Eye, title: "Transparency", desc: "No hidden fees. Every step, cost and timeline is easy to implement and upfront." },
  { icon: Award, title: "Excellence", desc: "98% approval rate through short-listed work with a team that gets it right the first time." },
  { icon: ShieldCheck, title: "Integrity", desc: "We never promise what we can't deliver. If a scheme doesn't fit, we tell you upfront." },
  { icon: Lightbulb, title: "Innovation", desc: "Proprietary DPR drafting, digital filing systems, and real-time application tracking." },
];

const team = [
  { icon: User, role: "Founder & CEO", desc: "Leading the vision with 15+ years of experience in MSME consulting and government facilitation.", color: "from-orange-500 to-orange-700" },
  { icon: BarChart3, role: "Head of Operations", desc: "Ensuring smooth processing of all applications and direct coordination across India.", color: "from-blue-500 to-blue-700" },
  { icon: FileText, role: "DPR & Documentation Lead", desc: "Specialised in preparing Detailed Project Reports with 95% approval rate.", color: "from-purple-500 to-purple-700" },
];

export default function About() {
  const { openConsultationModal } = useConsultation();
  useDocumentMetadata(ABOUT_SEO.title, ABOUT_SEO.description, {
    canonical: ABOUT_SEO.canonical,
    image: ABOUT_SEO.image,
    imageAlt: ABOUT_SEO.imageAlt,
  });
  return (
    <div>
      <script type="application/ld+json">
        {JSON.stringify(aboutStructuredData)}
      </script>
      {/*  HERO  */}
      <section className="relative py-16 md:py-20 px-6 overflow-hidden bg-[#F5F3EB] border-b border-[#E6E0D0]">
        {/* Soft beige layered backdrop with centered ArthoVista emblem */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(255, 253, 250, 0.92) 0%, rgba(245, 243, 235, 0.96) 58%, rgba(235, 229, 212, 0.9) 100%)",
          }}
        >
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#E8DFC8]/45 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#DCE9DF]/40 blur-3xl" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] rounded-full bg-[#FAF8F2]/80 border border-[#E5DEC9]/80 shadow-[0_0_60px_rgba(217,198,155,0.22)]">
              <div className="absolute inset-4 rounded-full border border-[#D9CBB0]/45" />
              <img
                src="/logo-emblem.png"
                srcSet="/logo-emblem-sm.png 192w, /logo-emblem.png 524w"
                sizes="(max-width: 640px) 192px, 340px"
                alt=""
                width="524"
                height="457"
                loading="eager"
                decoding="async"
                className="w-[210px] sm:w-[290px] md:w-[340px] h-auto object-contain opacity-[0.16] saturate-[0.9]"
              />
            </div>
          </div>

          <div className="absolute inset-0 bg-[#F5F3EB]/25" />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <p className="text-teal-700 font-semibold text-xs tracking-widest uppercase mb-4">
            PMT 2024 · Noida · KVIC Empanelled · 360 Get Field · Pan India · MSME Working
          </p>
          <div className="eyebrow">Our Story</div>
          <h1 className="font-display font-black text-slate-900 mt-2"
            style={{ fontSize: "clamp(30px, 5vw, 54px)" }}>
            About <span className="highlight">ArthoVista</span>
          </h1>
          <p className="text-slate-600 font-medium mt-3">
            Empowering Uttar Pradesh MSMEs and Startup Ecosystem from Noida
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <button
              onClick={() => openConsultationModal("About Us Strategy Call")}
              className="btn-primary-3d cursor-pointer"
            >
              <Phone size={15} /> Book a Consultation
            </button>
            <Link to="/services" className="btn-outline-3d">
              <Eye size={15} /> View Services
            </Link>
          </div>
        </div>
      </section>

      {/* ====== STATS BAR ====== */}
      <section className="bg-white py-10 sm:py-12 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden bg-white border-t border-l border-[#142D4E]/10 shadow-[0_8px_24px_rgba(20,45,78,0.05)]">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ====== STORY SECTION ====== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 bg-[#F5F3EB]">
        <div className="max-w-6xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">

            {/* Our Story - Main Bento Panel */}
            <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-md shadow-slate-200/50">
              <div className="eyebrow">Our Story</div>

              <h2 className="section-title mt-2 mb-5">
                Democratizing <span className="highlight">Business Growth</span>
              </h2>

              <blockquote className="border-l-4 border-[#16835D] pl-5 italic text-[#101E36] mb-6 bg-[#F5F3EB] py-4 pr-4 rounded-r-xl font-medium text-sm sm:text-base leading-relaxed">
                "Every entrepreneur deserves the same access to government support — regardless of their education or connections."
              </blockquote>

              <p className="text-slate-600 leading-relaxed font-normal text-sm sm:text-base">
                ArthoVista was founded with a simple mission — to democratise access to government funding, and business support for India's millions of micro, small, and medium enterprises. Based in Noida, Uttar Pradesh, we bridge the gap between ambitious entrepreneurs and the complex world of government procedures, banking systems, and compliance requirements.
              </p>

              {/* Highlights */}
              <div className="grid sm:grid-cols-2 gap-3 mt-8">
                {highlights.map((h) => (
                  <div
                    key={h.title}
                    className="bg-[#F5F3EB] rounded-xl p-4 flex gap-3 items-start border border-slate-200 shadow-sm hover:shadow-md hover:border-[#B9D9C8] transition-all duration-300"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${h.color}`}>
                      <h.icon size={18} />
                    </div>

                    <div>
                      <p className="font-bold text-[#101E36] text-sm">
                        {h.title}
                      </p>
                      <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                        {h.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Bento Column */}
            <div className="md:col-span-5 grid grid-cols-1 gap-4 lg:gap-5">

              {/* Mission Card */}
              <div
                className="relative overflow-hidden rounded-2xl border border-[#16835D]/30 p-6 sm:p-7 shadow-md shadow-slate-300/30 flex flex-col justify-between min-h-[260px]"
                style={{
                  background: "linear-gradient(135deg, #123B32 0%, #16835D 100%)",
                }}
              >
                <div className="absolute -right-5 -top-5 opacity-[0.08]">
                  <Target size={150} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                      <Target size={23} className="text-white" />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-white/65">
                      Our Purpose
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    Our Mission
                  </h3>

                  <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg">
                    An India where no entrepreneur is left behind due to lack of knowledge,
                    resources, or access to government benefits.
                  </p>
                </div>

                <div className="relative z-10 mt-7 pt-4 border-t border-white/20 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C7E9D5]" />
                  <span className="text-xs font-semibold text-white/90">
                    Making business support more accessible
                  </span>
                </div>
              </div>

              {/* Vision Card */}
              <div
                className="relative overflow-hidden rounded-2xl border border-[#E9D5C0] p-6 sm:p-7 shadow-md shadow-slate-300/30 flex flex-col justify-between min-h-[260px]"
                style={{
                  background: "linear-gradient(135deg, #FFFDF9 0%, #FCEBDD 100%)",
                }}
              >
                <div className="absolute -right-5 -top-5 text-[#C87932] opacity-[0.09]">
                  <Eye size={150} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#C87932]/10 flex items-center justify-center">
                      <Eye size={23} className="text-[#C87932]" />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#A66A35]">
                      Our Direction
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#101E36] mb-3">
                    Our Vision
                  </h3>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-lg">
                    To be India's most trusted one-stop business support platform for MSMEs
                    and startups — making growth accessible, affordable, and achievable for
                    every entrepreneur.
                  </p>
                </div>

                <div className="relative z-10 mt-7 pt-4 border-t border-[#C87932]/20 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C87932]" />
                  <span className="text-xs font-semibold text-[#80552F]">
                    Building a stronger support ecosystem for businesses
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/*  JOURNEY TIMELINE  */}
      <section className="py-16 md:py-20 px-4 sm:px-6 border-t border-white/10 bg-[#101E36]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            {/* Heading */}
            <div className="eyebrow !text-[#A9D8BE]">Our Growth Story</div>
            <h2 className="section-title mt-2 !text-white">Built Over a Decade</h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
              Every milestone has shaped our journey towards making business growth more accessible for entrepreneurs.
            </p>
          </div>

          {/* Desktop Roadmap */}
          <div className="hidden lg:block relative">
            {/* Connector */}
            <div className="absolute top-[25px] left-[12.5%] right-[12.5%] h-[2px] bg-slate-200" />
            <div className="grid grid-cols-4 gap-5">
              {journey.map((j, index) => (
                <div key={j.year} className="relative">
                  {/* Milestone Marker */}
                  <div className="flex justify-center mb-5">
                    <div className="w-11 h-11 rounded-full bg-[#EAF4EF] border border-[#B9D9C8] flex items-center justify-center shadow-sm">
                      <span className="font-display font-black text-lg text-[#16835D]">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                  {/* Card */}
                  <div className="h-[260px] flex flex-col bg-[#172B46] rounded-2xl border border-white/10 p-6 shadow-lg shadow-black/10 hover:border-[#16835D]/60 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-display font-black text-3xl text-[#16835D] tracking-tight">{j.year}</span>
                      <div className="w-11 h-11 rounded-xl bg-[#EAF4EF] border border-[#D4E8DC] flex items-center justify-center">
                        <j.icon size={21} className="text-[#16835D]" />
                      </div>
                    </div>

                    <h3 className="font-bold text-[white] text-base mb-3">{j.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{j.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tablet Layout */}
          <div className="hidden sm:grid lg:hidden grid-cols-2 gap-5">
            {journey.map((j, index) => (
              <div
                key={j.year}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md shadow-slate-200/50"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#EAF4EF] text-[#16835D] flex items-center justify-center text-xs font-black">
                      0{index + 1}
                    </span>
                    <span className="font-display font-black text-2xl text-[#16835D]">
                      {j.year}
                    </span>
                  </div>

                  <div className="w-11 h-11 rounded-xl bg-[#EAF4EF] border border-[#D4E8DC] flex items-center justify-center">
                    <j.icon size={21} className="text-[#16835D]" />
                  </div>
                </div>

                <h3 className="font-bold text-[#101E36] text-base mb-2">
                  {j.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {j.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Layout */}
          <div className="sm:hidden grid grid-cols-1 gap-4">
            {journey.map((j, index) => (
              <div key={j.year} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-md shadow-slate-200/50">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-9 h-9 rounded-full bg-[#EAF4EF] text-[#16835D] flex items-center justify-center text-xs font-black">
                    0{index + 1}
                  </span>
                  <span className="font-display font-black text-2xl text-[#16835D]">{j.year}</span>
                  <div className="ml-auto w-10 h-10 rounded-xl bg-[#EAF4EF] border border-[#D4E8DC] flex items-center justify-center">
                    <j.icon size={20} className="text-[#16835D]" />
                  </div>
                </div>

                <h3 className="font-bold text-[#101E36] text-base mb-2">{j.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{j.desc}  </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ====== VALUES ====== */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="eyebrow">Core Principles</div>
            <h2 className="section-title">What <span className="highlight">Drives Us</span></h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {values.map((v, idx) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 text-center border border-slate-200 shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4 border border-teal-200 shadow-2xs">
                  <v.icon size={24} className="text-teal-600" />
                </div>
                <span className="text-xs font-bold text-teal-700">0{idx + 1}</span>
                <p className="font-display font-bold text-slate-900 mt-2 text-base">{v.title}</p>
                <p className="text-xs font-medium text-slate-600 mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== TEAM ====== */}
      <section className="py-16 px-6 border-t border-slate-200 bg-[#F5F3EB]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="eyebrow">The Team</div>
            <h2
              className="font-display font-black text-slate-900"
              style={{ fontSize: "clamp(26px, 4vw, 42px)" }}
            >
              Meet <span className="highlight">ArthoVista</span>
            </h2>
            <p className="text-slate-600 mt-3 font-medium text-base">The team behind your success</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.role} className={`bg-gradient-to-br ${t.color} rounded-2xl p-8 text-center relative overflow-hidden shadow-md text-white`}>
                <div className="absolute top-0 right-0 opacity-10">
                  <t.icon size={100} />
                </div>
                <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-5 shadow-xs">
                  <t.icon size={32} className="text-white" />
                </div>
                <p className="font-display font-bold text-white text-xl">{t.role}</p>
                <p className="text-white/90 font-medium text-sm mt-3 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CONTACT INFO + CTA ====== */}
      {/* <section className="py-16 px-6 border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div
            className="rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden border border-teal-600/40 shadow-xl"
            style={{ background: "linear-gradient(135deg, #0f766e, #0d9488)" }}
          >
            <div className="relative z-10">
              <h3
                className="font-display font-black text-white"
                style={{ fontSize: "clamp(24px, 4vw, 40px)" }}
              >
                Let's Grow Together
              </h3>
              <p className="text-white/95 mt-3 max-w-lg mx-auto text-base font-medium">
                Join 500+ businesses that chose ArthoVista as their growth partner. Book a consultation today.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mt-7">
                <button
                  onClick={() => openConsultationModal("About Us Consultation")}
                  className="bg-white text-teal-900 font-bold px-8 py-3.5 rounded-xl hover:bg-slate-100 transition-all inline-flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Phone size={15} /> Book a Consultation
                </button>
                <Link to="/services" className="bg-white/20 hover:bg-white/30 text-white font-bold px-7 py-3.5 rounded-xl transition-all border border-white/30">
                  <Eye size={15} /> View Services
                </Link>
              </div>
              <p className="text-white font-bold text-xs mt-5">★★★★★ 500+ businesses served</p>
            </div>
          </div>

          {/* Contact Details */}
      {/* <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm text-slate-700 font-medium">
            <a href="tel:+919319013789" className="flex items-center gap-2 hover:text-teal-600 transition-colors">
              <Phone size={16} className="text-teal-600" /> +91 93190 13789
            </a>
            <a href="mailto:support@arthovista.com" className="flex items-center gap-2 hover:text-teal-600 transition-colors">
              <Mail size={16} className="text-teal-600" /> support@arthovista.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-teal-600" /> Noida, Uttar Pradesh
            </span>
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-teal-600" /> Mon-Sat, 9:30 AM - 6:00 PM
            </span>
          </div>
        </div> */}
      {/* </section> }  */}
    </div>
  );
}
