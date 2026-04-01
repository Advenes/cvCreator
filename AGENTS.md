# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Overview

CVMaker ("Kreator CV") is a Polish-language CV/resume builder built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4. It uses `lucide-react` for icons and the Roboto font via `next/font/google`.

## Commands

- **Dev server:** `npm run dev` (starts on http://localhost:3000)
- **Build:** `npm run build`
- **Start production:** `npm run start`
- **Lint:** `npm run lint` (ESLint 9 flat config with `next/core-web-vitals` and `next/typescript`)
- **Type check:** `npx tsc --noEmit`

No test framework is configured.

## Architecture

This is a Next.js App Router project. All routing lives under `app/`.

### Routes

- `/` (`app/page.tsx`) — Landing page rendering `CreatorPanel`. Shows a card with two options: create new CV or import from file.
- `/editor` (`app/editor/page.tsx`) — Editor page with a header, `EditorSidebar` (section navigation), and `EditorPreview` (A4 page preview). Has an "Eksportuj PDF" button (not yet wired up).

### Components (`components/`)

- **CreatorPanel** — Client component. Landing card with animated dot-grid background that follows the cursor via CSS `mask-image`. Contains "Stwórz nowe" and "Zaimportuj z pliku" action buttons (not yet linked to routes/logic).
- **EditorSidebar** — Client component. Left sidebar with section navigation (Dane osobowe, Doświadczenie, Edukacja, Umiejętności, Języki, Zainteresowania, Podsumowanie). Tracks active section via local `useState`.
- **EditorPreview** — Client component. Renders a static A4-sized placeholder preview with skeleton blocks for CV sections. No dynamic data binding yet.

### Styling

- Tailwind CSS v4 via `@tailwindcss/postcss` plugin (configured in `postcss.config.mjs`).
- Global styles and custom animations (dot grid background) are in `app/globals.css`.
- Design uses a consistent pattern of `black/[opacity]` for text/border/shadow colors with rounded cards and subtle shadows.
- The `@theme inline` block in `globals.css` maps `--font-sans` to Roboto.

### Key Conventions

- The UI language is Polish — all user-facing labels and text should remain in Polish.
- Path alias `@/*` maps to the project root (configured in `tsconfig.json`).
- All components under `components/` are client components (marked with `"use client"`).
- The app currently has no state management, API routes, or database — it is a static UI scaffold.
