import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Platform, UserProfileSummary } from "@/types";

export interface SelectedProfile {
  id: string;
  platform: Platform;
  addedAt: string;
  profile: UserProfileSummary;
}

interface SelectedProfilesState {
  selectedProfiles: SelectedProfile[];
  addProfile: (profile: UserProfileSummary, platform: Platform) => void;
  removeProfile: (id: string) => void;
  clearProfiles: () => void;
  isSelected: (id: string) => boolean;
}

export function getSelectedProfileId(
  profile: Pick<UserProfileSummary, "username">,
  platform: Platform
) {
  return `${platform}:${profile.username.toLowerCase()}`;
}

export const useSelectedProfilesStore = create<SelectedProfilesState>()(
  persist(
    (set, get) => ({
      selectedProfiles: [],
      addProfile: (profile, platform) => {
        const id = getSelectedProfileId(profile, platform);

        set((state) => {
          if (state.selectedProfiles.some((item) => item.id === id)) {
            return state;
          }

          return {
            selectedProfiles: [
              ...state.selectedProfiles,
              {
                id,
                platform,
                profile,
                addedAt: new Date().toISOString(),
              },
            ],
          };
        });
      },
      removeProfile: (id) =>
        set((state) => ({
          selectedProfiles: state.selectedProfiles.filter((item) => item.id !== id),
        })),
      clearProfiles: () => set({ selectedProfiles: [] }),
      isSelected: (id) =>
        get().selectedProfiles.some((item) => item.id === id),
    }),
    {
      name: "wobb-selected-profiles",
      version: 1,
    }
  )
);
