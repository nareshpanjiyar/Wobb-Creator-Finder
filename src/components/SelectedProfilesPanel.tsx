import { Link } from "react-router-dom";
import { Trash2, X } from "lucide-react";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";
import { formatCompactNumber } from "@/utils/formatters";
import { getPlatformLabel } from "@/utils/dataHelpers";

export function SelectedProfilesPanel() {
  const selectedProfiles = useSelectedProfilesStore(
    (state) => state.selectedProfiles
  );
  const removeProfile = useSelectedProfilesStore((state) => state.removeProfile);
  const clearProfiles = useSelectedProfilesStore((state) => state.clearProfiles);

  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Selected list</h2>
          <p className="mt-1 text-sm text-slate-500">
            {selectedProfiles.length === 0
              ? "Build a shortlist from the results."
              : `${selectedProfiles.length} profile${
                  selectedProfiles.length === 1 ? "" : "s"
                } saved`}
          </p>
        </div>
        {selectedProfiles.length > 0 && (
          <button
            type="button"
            onClick={clearProfiles}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-slate-400"
            aria-label="Clear selected profiles"
            title="Clear selected profiles"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-5 space-y-3">
        {selectedProfiles.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            No profiles selected yet.
          </div>
        ) : (
          selectedProfiles.map(({ id, platform, profile }) => (
            <div
              key={id}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <img
                src={profile.picture}
                alt={`${profile.fullname} avatar`}
                className="h-11 w-11 shrink-0 rounded-full object-cover"
                loading="lazy"
              />
              <div className="min-w-0 flex-1 text-left">
                <Link
                  to={`/profile/${profile.username}?platform=${platform}`}
                  className="block truncate text-sm font-semibold text-slate-950 hover:text-indigo-700"
                >
                  {profile.fullname}
                </Link>
                <p className="truncate text-xs text-slate-500">
                  @{profile.username} - {getPlatformLabel(platform)} -{" "}
                  {formatCompactNumber(profile.followers)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeProfile(id)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-white hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-slate-400"
                aria-label={`Remove ${profile.fullname} from selected list`}
                title="Remove"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
