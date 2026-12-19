import { formatINR } from "../../utils/emiCalculator";

export default function EmiDonutChart({ principal, totalInterest, principalSharePct, interestSharePct }) {
  const radius = 72;
  const strokeWidth = 22;
  const circumference = 2 * Math.PI * radius;
  const safePrincipalPct = Math.max(0, Math.min(100, Number(principalSharePct) || 0));
  const principalDash = (safePrincipalPct / 100) * circumference;
  const interestDash = Math.max(0, circumference - principalDash);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
      <div className="relative w-48 h-48 shrink-0">
        <svg
          viewBox="0 0 180 180"
          className="w-full h-full -rotate-90"
          role="img"
          aria-label={`Principal ${safePrincipalPct}% and Interest ${Number(interestSharePct || 0)}% breakdown`}
        >
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="#0D9488"
            strokeWidth={strokeWidth}
            strokeDasharray={`${principalDash} ${circumference}`}
            strokeLinecap="butt"
          />
          {interestDash > 0.5 && (
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="#0F172A"
              strokeWidth={strokeWidth}
              strokeDasharray={`${interestDash} ${circumference}`}
              strokeDashoffset={-principalDash}
              strokeLinecap="butt"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#475569]">
            Principal Share
          </span>
          <span className="text-xl font-bold text-[#0F172A]">
            {safePrincipalPct.toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full sm:w-auto min-w-[180px]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#0D9488] shrink-0" />
            <span className="text-sm text-[#475569]">Principal</span>
          </div>
          <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
            {formatINR(principal)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#0F172A] shrink-0" />
            <span className="text-sm text-[#475569]">Total Interest</span>
          </div>
          <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
            {formatINR(totalInterest)}
          </span>
        </div>
        <p className="text-xs text-[#475569] pt-1 border-t border-[#E2E8F0]">
          Interest makes up {Number(interestSharePct || 0).toFixed(1)}% of total repayment.
        </p>
      </div>
    </div>
  );
}
