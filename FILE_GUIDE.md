# File Guide — British College of Nursing (Next.js Client Portal)

This document explains every custom file created for the project, its purpose, and its professional classification.

## Root Configuration

### `bc-nursing/tailwind.config.ts`
- **Type**: Tailwind CSS configuration module (design-token registry).
- **Purpose**: Centralizes the entire design system exported from the Stitch HTML: brand colors (royal-purple, sky-blue, etc.), surface/container palettes for light & dark themes, border radii, spacing scale (gutters, section, page-margin), font families (DM Serif Display, Poppins, Inter), fluid type scale (display/headline/title/body/label), and motion tokens (durations & easing curves).
- **Professional term**: "Design-token configuration" / "theme manifest". Consumed by Tailwind at build time to generate utility classes.

### `bc-nursing/components.json`
- **Type**: shadcn/ui configuration.
- **Purpose**: Declares component aliases, Tailwind paths, CSS variables, and base color so the shadcn CLI can scaffold UI primitives consistently.
- **Professional term**: "Component registry manifest".

## App Layer (Next.js App Router)

### `bc-nursing/src/app/layout.tsx`
- **Type**: Root layout component (Server Component).
- **Purpose**: Wraps every route. Defines the HTML document shell (`<html>`, `<head>`, `<body>`), injects Google Fonts (DM Serif Display, Inter, Poppins) and Material Symbols icon font, and imports global styles. Sets default metadata (title/description).
- **Professional term**: "Root layout" / "application shell".

### `bc-nursing/src/app/globals.css`
- **Type**: Global stylesheet.
- **Purpose**: Imports Tailwind v4, tw-animate, shadcn theme; declares the `@config` link to tailwind.config.ts; defines CSS variables for shadcn tokens; appends all Stitch custom CSS (animations, dropdown panels, slideshow, faculty flip, glow button, etc.).
- **Professional term**: "Global stylesheet" / "design-system CSS entrypoint".

### `bc-nursing/src/app/page.tsx`
- **Type**: Route component (Home page).
- **Purpose**: Server Component that loads the Stitch home design via `loadStitchPage("british_college_of_nursing")` and renders it through `RawHtmlPage`.
- **Professional term**: "Route handler component" / "page module".

### `bc-nursing/src/app/events/page.tsx`
- **Type**: Route component (Events listing).
- **Purpose**: Renders the events listing design from Stitch.

### `bc-nursing/src/app/events/[id]/page.tsx`
- **Type**: Dynamic route component (Event detail).
- **Purpose**: Renders the event detail design. `[id]` is the dynamic segment; currently serves the single Stitch event-detail template.

### `bc-nursing/src/app/news/page.tsx`
- **Type**: Route component (News listing).
- **Purpose**: Renders the news listing design from Stitch.

### `bc-nursing/src/app/news/[id]/page.tsx`
- **Type**: Dynamic route component (News detail).
- **Purpose**: Renders the news article detail design.

## Component Layer

### `bc-nursing/src/components/RawHtmlPage.tsx`
- **Type**: Client Component (`"use client"`).
- **Purpose**: Bridge between static Stitch HTML and React. Receives `body` (HTML string) and `scripts` (JS string). Renders markup via `dangerouslySetInnerHTML`, then executes embedded scripts in a `useEffect` so the original interactivity (slideshow, dropdowns, counters) works. Cleans up injected script on unmount.
- **Professional term**: "Adapter component" / "HTML hydration wrapper".

### `bc-nursing/src/components/ui/button.tsx`
- **Type**: shadcn/ui primitive.
- **Purpose**: Reusable, accessible button with variants (default, destructive, outline, secondary, ghost, link) and sizes, built on `class-variance-authority`. Available for future React-native sections.
- **Professional term**: "UI primitive" / "design-system component".

## Library / Utilities

### `bc-nursing/src/lib/stitch.ts`
- **Type**: Server-side data loader utility.
- **Purpose**: Reads a Stitch `code.html` file from `public/stitch/<folder>/`, rewrites relative image paths to public URLs, rewrites legacy relative links to Next.js routes, extracts the `<body>` inner HTML and inline `<script>` blocks, and returns a `StitchPage` object. Keeps page components thin.
- **Professional term**: "Content adapter" / "data-mapper utility".

### `bc-nursing/src/lib/utils.ts`
- **Type**: Utility helper.
- **Purpose**: Provides `cn()` (clsx + tailwind-merge) for conditional, conflict-free class merging. Standard shadcn helper.
- **Professional term**: "Classname utility" / "style helper".

## Static Assets

### `bc-nursing/public/stitch/*`
- **Type**: Static design assets (HTML + images).
- **Purpose**: Original Stitch exports consumed at build/runtime by `loadStitchPage`. Images served from `/stitch/<folder>/images/...`.

## Notes for Future Developers
- The current pages are "HTML-injected" adapters preserving the exact Stitch design. For the Laravel-backed admin portal phase, replace `loadStitchPage` calls with API data and rebuild sections as native React components using the primitives in `src/components/ui`.
- Add new routes under `src/app/...` following the App Router convention; each route needs a `page.tsx`.
- Extend design tokens in `tailwind.config.ts`, not inline styles, to keep theming consistent.
