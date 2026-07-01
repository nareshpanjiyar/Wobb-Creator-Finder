import { useMemo, useState } from "react";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { SelectedProfilesPanel } from "@/components/SelectedProfilesPanel";
import { extractProfiles, filterProfiles, getPlatformLabel } from "@/utils/dataHelpers";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");
  const selectedCount = useSelectedProfilesStore(
    (state) => state.selectedProfiles.length
  );

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);
  const filtered = useMemo(
    () => filterProfiles(allProfiles, searchQuery),
    [allProfiles, searchQuery]
  );

  return (
    <Layout
      eyebrow="Creator discovery"
      title="Find and shortlist high-signal influencers."
      description="Search across Instagram, YouTube, and TikTok, then keep a persistent shortlist for campaign planning."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <PlatformFilter
            selected={platform}
            onChange={(p) => {
              setPlatform(p);
              setSearchQuery("");
            }}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 text-left shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-950">
                {getPlatformLabel(platform)} results
              </p>
              <p className="text-sm text-slate-500">
                Showing {filtered.length} of {allProfiles.length} profiles
              </p>
            </div>
            <p className="text-sm font-semibold text-indigo-700">
              {selectedCount} selected
            </p>
          </div>

          <ProfileList
            profiles={filtered}
            platform={platform}
            searchQuery={searchQuery}
          />
        </div>

        <SelectedProfilesPanel />
      </div>
    </Layout>
  );
}
