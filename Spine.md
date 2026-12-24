# Spine — British College of Nursing Website

## Project Overview
- **Project**: British College of Nursing public website.
- **Stack**: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide, and shadcn-related utilities.
- **UI assets**: Stitch exports and images are stored under `public/stitch/`; Stitch helpers are in `src/lib/stitch.ts`.
- **Shared site UI**: `src/components/SiteShell.tsx`, `src/components/Navbar.tsx`, and `src/components/Footer.tsx`; application flow is provided by `src/components/ApplyModalProvider.tsx`.
- **Admin panel / backend**: Laravel 13 application in `backend/`; authenticated content-management foundation is implemented, with Next.js content integration still pending.

## Key Dependencies
Versions are managed in `package.json` and `package-lock.json`.
- Next.js 16.5.3, React 19.3.1, and TypeScript 5.
- Tailwind CSS 4.3.3 and `@tailwindcss/turbopack`.
- Framer Motion, Lucide React, Base UI, and shadcn.
- `clsx`, `tailwind-merge`, `class-variance-authority`, and `tw-animate-css`.

## Routes
- `/` — Homepage.
- `/events` and `/events/[id]` — Events listing and event details.
- `/news` and `/news/[id]` — News listing and article details.
- `/admissions/eligibility` — Eligibility overview and offerings without published criteria.
- `/admissions/eligibility/[slug]` — Eligibility details for Generic BSN, Post RN BSN, LHV, CMW, and CNA.
- Laravel admin UI: `/admin/login`; public published-content API: `/api/v1/content` and `/api/v1/content/{section}`.

## Completed Website Work
- Refined homepage sections, including the light editorial About section, simplified admissions availability, and consistent crimson application actions.
- Standardized the five Offered Nursing Courses cards and removed the two unrequested program cards.
- Added the Faculty section's responsive expanding portrait-card interaction with four profiles; the fourth profile is temporary placeholder data pending replacement.
- Reworked the homepage Events showcase as a responsive pocket-card stack with event thumbnails, links, and a route to `/events`.
- Built responsive course, Student Affairs, and QEC navigation menus, plus Gallery, Articles Published, and E-Library entries. Course entries with eligibility pages link directly to them; courses without verified criteria are visibly unavailable rather than linked to an unrelated page.
- Added PNMC-based eligibility pages for the five listed programs and identified the 15 requested short courses still needing verified admission criteria.
- Embedded the supplied Google Maps location in the campus location section.
- Added Laravel section-based content CRUD, administrator-only session login, media uploads, draft/published state, sorting, and a public read-only content API for site, navigation, hero, About, programs, accreditations, clinical pathway, admissions, events, news, faculty, location, footer, and eligibility.

## Implementation Notes
- The project uses the Next.js App Router with reusable React/TypeScript components and data modules under `src/data/`.
- Global styles and Tailwind configuration are in `src/app/globals.css` and `tailwind.config.ts`.
- Keep eligibility requirements tied to verified sources; do not invent criteria for courses that lack an official source.
- Keep the faculty fourth profile clearly marked as placeholder content until real faculty details and a portrait are supplied.
- Laravel section items store nested content as JSON; media is stored on the public disk. Create the first admin with `php artisan admin:create` after migrating.
- The Next.js site still renders its existing local content; connect it to the Laravel API before admin edits can change the live public website.

## Verification Status
- `npm run lint` — passed with 0 errors and 10 warnings (9 raw `<img>` optimization warnings and 1 unused `ref` warning in `SplitHtmlPage.tsx`).
- `npm run build` — passed on Next.js 16.5.3, including TypeScript validation and generation of 39 pages.
- Laravel `composer install` — completed with Laravel Framework 13.48.0; PHP modules `fileinfo`, PDO, `pdo_sqlite`, and `sqlite3` were confirmed enabled in the user's shell.
- Laravel feature tests — not run: the agent terminal cannot start PHP 8.6.1 because it loads an incompatible Visual C++ runtime (14.44 instead of 14.52).
- No test script is defined in `package.json`.

## Work Log
- 2026-12-21: Scaffolded the Next.js project, configured Tailwind, added initial routes, and verified the initial build and preview.
- 2026-12-22: Completed the current homepage, navigation, events, faculty, campus-location, and admissions-eligibility work; lint and production build passed. Started the Laravel admin backend; public-site integration and backend test execution remain follow-ups.
