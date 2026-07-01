import { BadgeCheck } from "lucide-react";

interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) return null;
  return (
    <BadgeCheck
      className="ml-1 inline-block align-[-2px] text-sky-500"
      size={17}
      aria-label="Verified profile"
    />
  );
}
