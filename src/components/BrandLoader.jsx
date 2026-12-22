import React from "react";

/**
 * Stylish branded page loader using the official ArthoVista emblem.
 * Used as the Suspense fallback across public and admin routes.
 */
export default function BrandLoader({ minHeight = "min-h-[70dvh]", label = "Loading..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center w-full ${minHeight} px-4 bg-transparent select-none`}
    >
      <div className="relative flex items-center justify-center w-24 h-24">
        {/* Soft ambient brand glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#0961C8]/20 via-[#F65408]/15 to-[#087F32]/20 blur-md animate-pulse"
        />

        {/* Outer brand orbital ring */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-[3px] border-[#E8EDF4] border-t-[#0961C8] border-r-[#F65408] border-b-[#087F32] animate-spin"
          style={{ animationDuration: "1.1s" }}
        />

        {/* Inner white medallion holding the ArthoVista emblem */}
        <div className="relative z-10 w-16 h-16 rounded-full bg-white border border-[#E8EDF4] shadow-md flex items-center justify-center p-2.5">
          <img
            src="/logo-emblem-sm.png"
            alt="ArthoVista"
            width={192}
            height={168}
            decoding="async"
            className="w-full h-full object-contain animate-pulse"
            onError={(e) => {
              e.currentTarget.src = "/logo-icon.png";
            }}
          />
        </div>
      </div>

      {/* Brand Wordmark & Progress Bar */}
      <div className="mt-4 flex flex-col items-center gap-2">
        <div className="font-display text-base font-black tracking-tight text-[#101E36]">
          Artho<span className="text-[#F65408]">Vista</span>
        </div>

        <div className="w-28 h-1 rounded-full bg-[#E8EDF4] overflow-hidden">
          <div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#0961C8] via-[#F65408] to-[#087F32] animate-pulse"
          />
        </div>

        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#52647A]">
          {label}
        </span>
      </div>
    </div>
  );
}
