import { useNavigate } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { AddToListButton } from "@/components/AddToListButton";
import type { Platform, UserProfileSummary } from "@/types";
import { formatCompactNumber, formatEngagementRate } from "@/utils/formatters";
import { VerifiedBadge } from "./VerifiedBadge";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
  searchQuery: string;
  onProfileClick?: (username: string) => void;
}

export function ProfileCard({
  profile,
  platform,
  searchQuery,
  onProfileClick,
}: ProfileCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onProfileClick) onProfileClick(profile.username);
    navigate(`/profile/${profile.username}?platform=${platform}`);
  };

  return (
    <article
      onClick={handleClick}
      className="group cursor-pointer rounded-lg border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
      data-search={searchQuery}
      tabIndex={0}
      aria-label={`Open ${profile.fullname} profile details`}
      onKeyDown={(event) => {
        if (
          event.currentTarget === event.target &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <img
          src={profile.picture}
          alt={`${profile.fullname} avatar`}
          className="h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-slate-100"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center text-base font-bold text-slate-950">
            <span className="truncate">@{profile.username}</span>
            <VerifiedBadge verified={profile.is_verified} />
          </div>
          <div className="mt-1 truncate text-sm text-slate-500">
            {profile.fullname}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm sm:max-w-md sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-slate-400">
                Followers
              </p>
              <p className="font-semibold text-slate-900">
                {formatCompactNumber(profile.followers)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">
                Engagement
              </p>
              <p className="font-semibold text-slate-900">
                {formatEngagementRate(profile.engagement_rate)}
              </p>
            </div>
            {profile.avg_views !== undefined && (
              <div>
                <p className="text-xs font-semibold text-slate-400">
                  Avg views
                </p>
                <p className="font-semibold text-slate-900">
                  {formatCompactNumber(profile.avg_views)}
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <AddToListButton profile={profile} platform={platform} />
          <span
            className="hidden h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-400 transition group-hover:text-indigo-700 sm:inline-flex"
            aria-hidden="true"
          >
            <ExternalLink size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}
