import type { VerificationStatus } from "@/types/portfolio";

interface VerificationBadgeProps {
  status: VerificationStatus;
}

export function VerificationBadge({ status }: VerificationBadgeProps) {
  if (status === "verified") {
    return (
      <span className="inline-flex items-center rounded-full border border-[#b6cabd] bg-[#edf4ef] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[var(--accent-forest)]">
        Verified Record
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[var(--accent-bronze)]">
      Confirmation Required
    </span>
  );
}
