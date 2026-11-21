"use client";

import { useFormStatus } from "react-dom";
import { FiArrowRight } from "react-icons/fi";

export function SubmitButton({ idleLabel, pendingLabel }: { idleLabel: string; pendingLabel: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#3e4956] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_rgba(62,73,86,0.3)] transition-colors hover:bg-[#35404c] disabled:cursor-not-allowed disabled:opacity-80"
    >
      {pending ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
      ) : null}
      <span>{pending ? pendingLabel : idleLabel}</span>
      {pending ? null : <FiArrowRight className="text-sm" />}
    </button>
  );
}
