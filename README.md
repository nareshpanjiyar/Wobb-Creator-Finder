# Wobb Creator Finder

A polished influencer search and shortlist app built with React, TypeScript, Vite, Tailwind CSS, and Zustand.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## What Changed

- Rebuilt the dashboard UI with responsive cards, clearer hierarchy, accessible controls, and a persistent selected-list panel.
- Implemented the full "Add to List" flow with add, duplicate prevention, remove, clear, and refresh persistence.
- Replaced ad-hoc local state for shared selection with a Zustand store persisted to `localStorage`.
- Redesigned the profile detail page with corrected metrics, loading and not-found states, profile actions, and the same selected-list management.
- Fixed search behavior to be trimmed and case-insensitive for both usernames and full names.
- Fixed incorrect engagement-rate display on the detail page.
- Removed stale debugging state and incomplete disabled buttons.
- Cleaned up project config so `npm install`, `npm run build`, and `npm run lint` complete successfully.

## Libraries Added

- `zustand` for lightweight persistent state management.
- `lucide-react` for consistent accessible icons.

## Assumptions

- The selected list is a single local campaign shortlist, so it is persisted in browser `localStorage`.
- A profile is considered unique by `platform + username`, which allows the same handle to exist on different platforms without conflict.
- Some search results do not have matching detail JSON files; those routes show a friendly not-found state instead of crashing.

## Trade-offs

- I kept the UI custom with Tailwind instead of adding a full component library because the app is small and benefits from fewer dependencies.
- Detail JSON files are still loaded lazily with Vite `import.meta.glob`, which keeps the initial bundle focused while preserving the starter project's data model.
- The selected list stores the summary profile object at the time it is added. For live APIs, I would store IDs and revalidate data instead.

## Verification

The following checks pass:

```bash
npm run build
npm run lint
```

## Future Improvements

- Add unit tests for filtering, duplicate prevention, and store persistence.
- Add drag-and-drop ordering or named campaign lists if the product needs multiple shortlists.
- Add deployment configuration for Vercel, Netlify, or GitHub Pages.
