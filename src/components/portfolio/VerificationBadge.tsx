import type { VerificationStatus } from "@/types/portfolio";

interface VerificationBadgeProps {
  status: VerificationStatus;
}

export function VerificationBadge({ status }: VerificationBadgeProps) {
  if (status === "verified") {
    return (
      <span className="inline-flex items-center rounded-[6px] bg-[#f5f5f5] px-2.5 py-0.5 text-[12px] font-medium tracking-[-0.01em] text-black/60">
        Verified
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-[6px] border border-black/15 bg-white px-2.5 py-0.5 text-[12px] font-medium tracking-[-0.01em] text-black">
      Confirmation required
    </span>
  );
}
