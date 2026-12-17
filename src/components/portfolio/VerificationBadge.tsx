import type { VerificationStatus } from "@/types/portfolio";

interface VerificationBadgeProps {
  status: VerificationStatus;
}

export function VerificationBadge({ status }: VerificationBadgeProps) {
  void status;
  return null;
}
