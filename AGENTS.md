# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project snapshot
`cvmaker` is a Next.js 16 App Router frontend for building CVs in Polish. It uses React 19 + TypeScript, Tailwind CSS v4, and `lucide-react` icons. The app is currently fully client-side state (no backend/API/database layer in this repo).

## Development commands
- Install dependencies: `npm install`
- Run dev server: `npm run dev`
- Build production bundle: `npm run build`
- Run production server: `npm run start`
- Lint: `npm run lint`
- Type-check: `npx tsc --noEmit`

## Testing status
There is currently no test runner configured (`package.json` has no `test` script and there are no test config files).
- Run all tests: not available yet
- Run a single test: not available yet

## High-level architecture
### Routing and page composition
- `app/layout.tsx` defines global HTML shell (`lang="pl"`), loads Roboto via `next/font/google`, and imports `app/globals.css`.
- `app/page.tsx` is a minimal entry route that renders `CreatorPanel`.
- `app/editor/page.tsx` composes the editor screen (header + `Editor`) and contains the current export button placeholder.

### Core editor state flow
- `components/Editor.tsx` is the central state owner for the editor. It defines `CVData`, stores:
  - `activeSection` (which form section is being edited),
  - `cvData` (all resume content).
- `Editor` passes state down in a unidirectional flow:
  - `EditorSidebar` updates `activeSection`,
  - `EditorForm` mutates `cvData`,
  - `EditorPreview` reads `cvData` and can remove items via `setCvData`.
- There is no global store; all editing behavior is coordinated through this shared parent component.

### Form vs preview responsibilities
- `EditorForm` is section-driven UI with local temporary form buffers for array entries (experience, education, skills, languages, interests). Clicking add pushes buffered data into `cvData`.
- `EditorPreview` is a live A4-like render of `cvData`, including deletion UX:
  - item delete intent is stored as `deleteAction`,
  - `ConfirmDialog` confirms,
  - accepted action applies immutable array filtering updates.

### Image handling pipeline
- Photo upload starts in `EditorForm` (file input + `FileReader` to base64).
- `ImageCropper` (`react-easy-crop`) returns a cropped base64 JPEG via canvas.
- Cropped image is persisted in `cvData.photo` and rendered in `EditorPreview`.

### Styling and conventions
- Tailwind v4 is configured through `postcss.config.mjs` (`@tailwindcss/postcss`).
- Global theme variables + animated background styles are in `app/globals.css`.
- ESLint uses Next.js core-web-vitals + TypeScript presets (`eslint.config.mjs`).
- TypeScript path alias `@/*` points to project root (`tsconfig.json`).
- Keep user-facing copy in Polish to stay consistent with existing UX.
