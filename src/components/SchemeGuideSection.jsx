import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  Info,
  Landmark,
  ShieldAlert,
  Target,
} from "lucide-react";

export default function SchemeGuideSection({ guide }) {
  if (!guide) return null;

  return (
    <section
      id="scheme-guide"
      aria-labelledby="scheme-guide-heading"
      className="border-t border-slate-200 bg-white px-6 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Intro & Objectives */}
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <span className="eyebrow">{guide.eyebrow}</span>
            <h2
              id="scheme-guide-heading"
              className="section-title mt-2 text-slate-900"
            >
              {guide.heading}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {guide.introduction}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-xs">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Target size={18} className="text-emerald-700 shrink-0" aria-hidden="true" />
              Scheme Objectives
            </h3>
            <ul className="mt-4 space-y-3">
              {guide.objectives.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Financial Assistance & Subsidy/Guarantee */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
              <Landmark size={19} className="text-navy shrink-0" aria-hidden="true" />
              Loan Amount &amp; Financial Assistance
            </h3>
            <dl className="mt-5 space-y-3.5">
              {guide.financialAssistance.map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3.5"
                >
                  <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 sm:text-base">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
              <BadgeCheck size={19} className="text-emerald-700 shrink-0" aria-hidden="true" />
              {guide.subsidyTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {guide.subsidyDetails.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Key Benefits of {guide.schemeName}
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {guide.benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-slate-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Eligibility Criteria & Required Documents */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
              <Building2 size={19} className="text-navy shrink-0" aria-hidden="true" />
              Eligibility Criteria
            </h3>
            <ul className="mt-5 space-y-3">
              {guide.eligibility.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
              <FileText size={19} className="text-orange-600 shrink-0" aria-hidden="true" />
              Required Documents
            </h3>
            <ul className="mt-5 space-y-3">
              {guide.documents.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <FileText
                    size={15}
                    className="mt-1 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Application Process & Approval Process */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Application Process
            </h3>
            <ol className="mt-5 space-y-3.5">
              {guide.applicationProcess.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
                <Info size={19} className="text-navy shrink-0" aria-hidden="true" />
                Bank &amp; Authority Approval Process
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {guide.approvalProcess}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                <ShieldAlert size={18} className="text-amber-700 shrink-0" aria-hidden="true" />
                Important Conditions &amp; Advisory Note
              </h3>
              <ul className="mt-3 space-y-2">
                {guide.importantConditions.map((cond) => (
                  <li key={cond} className="text-xs leading-6 text-slate-700 sm:text-sm">
                    • {cond}
                  </li>
                ))}
              </ul>
              {guide.officialSource && (
                <p className="mt-4 border-t border-amber-200/80 pt-3 text-xs font-semibold text-slate-800">
                  Official Source:{" "}
                  <a
                    href={guide.officialSource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-navy underline underline-offset-4 hover:text-orange-600"
                  >
                    {guide.officialSource.label}
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* How ArthoVista Can Help */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <h3 className="font-display text-xl font-bold text-slate-900">
                How ArthoVista Can Help
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700 sm:text-base">
                {guide.howArthoVistaHelps}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                Request Consultation
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50"
              >
                Contact Advisory Team
              </Link>
            </div>
          </div>
        </div>

        {/* Internal Linking: Related Schemes & Guides */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                <Landmark size={18} className="text-navy shrink-0" aria-hidden="true" />
                Explore Related Government Schemes
              </h3>
              <ul className="mt-4 space-y-2.5">
                {guide.relatedSchemes.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-orange-600 hover:underline underline-offset-4"
                    >
                      <ArrowRight size={14} aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                <BookOpen size={18} className="text-emerald-700 shrink-0" aria-hidden="true" />
                Related Loans, Services &amp; Guides
              </h3>
              <ul className="mt-4 space-y-2.5">
                {guide.relatedResources.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-orange-600 hover:underline underline-offset-4"
                    >
                      <ArrowRight size={14} aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
