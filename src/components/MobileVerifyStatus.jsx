import { CheckCheck, Loader2, ShieldAlert } from "lucide-react";

export function MobileVerifyIcon({ status }) {
  if (status === "idle") return null;

  return (
    <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
      {status === "checking" && (
        <Loader2 size={15} className="animate-spin text-slate-400" aria-hidden="true" />
      )}
      {status === "verified" && (
        <CheckCheck size={16} className="text-emerald-600" aria-hidden="true" />
      )}
      {status === "failed" && (
        <ShieldAlert size={16} className="text-red-600" aria-hidden="true" />
      )}
    </div>
  );
}

export function MobileVerifyMessage({ status, message }) {
  if (!message) return null;

  return (
    <p
      className={`text-xs font-medium mt-1 ${
        status === "verified" ? "text-emerald-700" : "text-red-600"
      }`}
      role={status === "failed" ? "alert" : undefined}
    >
      {message}
    </p>
  );
}
