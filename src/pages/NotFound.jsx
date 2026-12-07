import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";

export default function NotFound() {
  useDocumentMetadata(
    "Page Not Found | ArthoVista",
    "The page you requested could not be found.",
    { canonical: false, robots: "noindex, nofollow" }
  );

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
          The page may have moved or the address may be incorrect.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Return to ArthoVista
        </Link>
      </div>
    </section>
  );
}
