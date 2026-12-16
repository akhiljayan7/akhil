import type { VerificationStatus } from "@/types/portfolio";

interface VerificationBadgeProps {
  status: VerificationStatus;
}

export function VerificationBadge({ status }: VerificationBadgeProps) {
  if (status === "verified") {
    return null;
  }

  return (
    <span className="inline-flex items-center rounded-[6px] border border-black/15 bg-white px-2.5 py-0.5 text-[12px] font-medium tracking-[-0.01em] text-[#475569]">
      Pending confirmation
    </span>
  );
}
