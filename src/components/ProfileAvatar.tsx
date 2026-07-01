import { useState } from "react";

interface ProfileAvatarProps {
  src?: string;
  name: string;
  className: string;
  loading?: "eager" | "lazy";
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function ProfileAvatar({
  src,
  name,
  className,
  loading = "lazy",
}: ProfileAvatarProps) {
  const [hasError, setHasError] = useState(false);
  const initials = getInitials(name) || "?";

  if (!src || hasError) {
    return (
      <div
        className={`${className} inline-flex items-center justify-center bg-slate-900 text-sm font-bold text-white`}
        aria-label={`${name} avatar`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} avatar`}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
