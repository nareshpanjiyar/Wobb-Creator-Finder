import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";
import type { Platform, SearchData, UserProfileSummary } from "@/types";

const platformData: Record<Platform, SearchData> = {
  instagram: instagramData as SearchData,
  youtube: youtubeData as SearchData,
  tiktok: tiktokData as SearchData,
};

export function getSearchData(platform: Platform): SearchData {
  return platformData[platform];
}

export function extractProfiles(platform: Platform): UserProfileSummary[] {
  const data = getSearchData(platform);
  return data.accounts.map((item) =>
    normalizeProfile(item.account.user_profile)
  );
}

export function findProfileByUsername(
  platform: Platform,
  username: string
): UserProfileSummary | undefined {
  const normalizedUsername = username.toLowerCase();

  return extractProfiles(platform).find(
    (profile) => profile.username.toLowerCase() === normalizedUsername
  );
}

function normalizeProfile(profile: UserProfileSummary): UserProfileSummary {
  const fallbackUsername =
    profile.username || profile.handle || profile.custom_name || profile.user_id;

  return {
    ...profile,
    username: fallbackUsername,
    fullname: profile.fullname || fallbackUsername,
  };
}

export function filterProfiles(
  profiles: UserProfileSummary[],
  query: string
): UserProfileSummary[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return profiles;

  return profiles.filter((p) => {
    const matchUsername = p.username.toLowerCase().includes(normalizedQuery);
    const matchFullname = p.fullname.toLowerCase().includes(normalizedQuery);
    const matchHandle = p.handle?.toLowerCase().includes(normalizedQuery);
    return Boolean(matchUsername || matchFullname || matchHandle);
  });
}

export const PLATFORMS: Platform[] = ["instagram", "youtube", "tiktok"];

export function getPlatformLabel(platform: Platform): string {
  if (platform === "instagram") return "Instagram";
  if (platform === "youtube") return "YouTube";
  return "TikTok";
}

export function isPlatform(value: string | null): value is Platform {
  return PLATFORMS.includes(value as Platform);
}
