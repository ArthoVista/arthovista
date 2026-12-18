import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";

export default function NotFound() {
  useDocumentMetadata(
    "Page Not Found | ArthoVista",
    "The page you requested could not be found.",
    { canonical: false, robots: "noindex, nofollow" }
  );

  const helpfulLinks = [
    { to: "/scheme", label: "Government Schemes" },
    { to: "/services", label: "Business Services" },
    { to: "/loans", label: "MSME Loans" },
    { to: "/check-eligibility", label: "Check Eligibility" },
    { to: "/blogs", label: "Knowledge Hub" },
    { to: "/contact", label: "Contact Us" },
  ];

  return (
    <section className="flex min-h-[60vh] items-center justify-center px-6 py-16">
      <div className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-black text-slate-900">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The page may have moved or the address may be incorrect. Explore our main sections below or return to the homepage.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Return to ArthoVista
        </Link>
        <nav
          aria-label="Helpful pages"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-200 pt-6"
        >
          {helpfulLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-600 hover:text-teal-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
