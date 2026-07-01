import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { AddToListButton } from "@/components/AddToListButton";
import { Layout } from "@/components/Layout";
import { SelectedProfilesPanel } from "@/components/SelectedProfilesPanel";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import type { FullUserProfile, ProfileDetailResponse } from "@/types";
import { getPlatformLabel, isPlatform } from "@/utils/dataHelpers";
import { formatCompactNumber, formatEngagementRate } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";

interface ProfileStat {
  label: string;
  value: string;
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platformParam = searchParams.get("platform");
  const platform = isPlatform(platformParam) ? platformParam : "instagram";
  const [profileData, setProfileData] = useState<ProfileDetailResponse | null>(
    null
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!username) return;

    let cancelled = false;
    setLoaded(false);
    setProfileData(null);

    loadProfileByUsername(username).then((data) => {
      if (cancelled) return;
      setProfileData(data);
      setLoaded(true);
    });

    return () => {
      cancelled = true;
    };
  }, [username]);

  if (!username) {
    return (
      <Layout title="Invalid profile">
        <p className="text-slate-600">This profile route is missing a username.</p>
        <Link to="/" className="mt-4 inline-flex text-indigo-700">
          Back to search
        </Link>
      </Layout>
    );
  }

  if (!loaded) {
    return (
      <Layout title={`@${username}`} eyebrow="Loading profile">
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-slate-500 shadow-sm">
          Loading profile details...
        </div>
      </Layout>
    );
  }

  if (!profileData) {
    return (
      <Layout title={`@${username}`} eyebrow="Profile not found">
        <div className="rounded-lg border border-rose-200 bg-white p-8 text-left shadow-sm">
          <p className="text-rose-700">
            Could not load profile details for {username}
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to search
          </Link>
        </div>
      </Layout>
    );
  }

  const user: FullUserProfile = profileData.data.user_profile;
  const optionalStats: Array<[string, number | undefined]> = [
    ["Engagements", user.engagements],
    ["Posts", user.posts_count],
    ["Avg likes", user.avg_likes],
    ["Avg comments", user.avg_comments],
    ["Avg views", user.avg_views],
  ];
  const stats: ProfileStat[] = [
    { label: "Followers", value: formatCompactNumber(user.followers) },
    { label: "Engagement rate", value: formatEngagementRate(user.engagement_rate) },
    ...optionalStats
      .filter(([, value]) => value !== undefined && value > 0)
      .map(([label, value]) => ({
        label,
        value: formatCompactNumber(value as number),
      })),
  ];

  return (
    <Layout
      eyebrow={getPlatformLabel(platform)}
      title={user.fullname}
      description={`Review @${user.username}'s profile metrics and add them to your persistent campaign shortlist.`}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <article className="rounded-lg border border-slate-200 bg-white p-5 text-left shadow-sm sm:p-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to search
          </Link>

          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
            <img
              src={user.picture}
              alt={`${user.fullname} avatar`}
              className="h-28 w-28 rounded-full object-cover ring-4 ring-slate-100"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center text-2xl font-bold text-slate-950">
                <span className="truncate">@{user.username}</span>
                <VerifiedBadge verified={user.is_verified} />
              </div>
              <p className="mt-1 text-slate-500">{user.fullname}</p>

              <div className="mt-5 flex flex-wrap gap-3">
                <AddToListButton
                  profile={user}
                  platform={platform}
                  className="min-w-32"
                />
                {user.url && (
                  <a
                    href={user.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    View profile
                  </a>
                )}
              </div>
            </div>
          </div>

          {user.description && (
            <p className="mt-6 whitespace-pre-line rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              {user.description}
            </p>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <p className="text-xs font-semibold text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
              </div>
            ))}
          </div>
        </article>

        <SelectedProfilesPanel />
      </div>
    </Layout>
  );
}
