import { Check, Plus } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import {
  getSelectedProfileId,
  useSelectedProfilesStore,
} from "@/store/selectedProfilesStore";

interface AddToListButtonProps {
  profile: UserProfileSummary;
  platform: Platform;
  className?: string;
}

export function AddToListButton({
  profile,
  platform,
  className = "",
}: AddToListButtonProps) {
  const addProfile = useSelectedProfilesStore((state) => state.addProfile);
  const isSelected = useSelectedProfilesStore((state) =>
    state.isSelected(getSelectedProfileId(profile, platform))
  );

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        addProfile(profile, platform);
      }}
      disabled={isSelected}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-slate-400 ${
        isSelected
          ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
          : "bg-slate-950 text-white hover:bg-indigo-700"
      } ${className}`}
      aria-label={
        isSelected
          ? `${profile.fullname} is already in the selected list`
          : `Add ${profile.fullname} to selected list`
      }
    >
      {isSelected ? (
        <Check size={16} aria-hidden="true" />
      ) : (
        <Plus size={16} aria-hidden="true" />
      )}
      {isSelected ? "Added" : "Add"}
    </button>
  );
}
