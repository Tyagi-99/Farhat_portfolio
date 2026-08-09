# Farhat Tyagi — Infrastructure Project Controls Personal Brand Site

## Starting point

This workspace is a fresh TanStack Start template (blank placeholder home page, shadcn UI available, Tailwind v4). There is no existing portfolio code here to audit — the GitHub repo is not connected to this environment, so the site is built new from your brief rather than refactored.

## Design language

Executive engineering consultancy, not a portfolio template.

- Palette: deep navy base, charcoal, steel grey, off-white, one restrained engineering accent (amber-toned safety signal used sparingly for CTAs, indices, active states).
- Typography: strong editorial serif/grotesk heading pairing with a technical sans body; large type scale, generous whitespace, numbered section indices (01 — ...).
- Motifs: blueprint grid lines, thin rules, alignment marks, section numbering, tabular figures for data.
- Motion: restrained. Scroll reveals, an animated timeline progress line, number counters on the credibility strip, slow image scale on project cards. Full `prefers-reduced-motion` support.

## Pages and structure

Home (`/`) — the narrative spine:

1. Hero — name, role line (Lead Project Planner | Project Controls | PMO Leadership), positioning line "Planning complex infrastructure projects with precision, visibility and control.", 10+ years support copy, two CTAs (Explore Project Experience / Contact Farhat), Conakry-based + open to global opportunities indicator. Visual: generated aerial rail/bridge infrastructure imagery layered with a subtle blueprint grid and an animated alignment line. A clearly marked portrait slot is included and swapped in when you upload the photo.
2. Credibility strip — 10+ Years, India + West Africa, Lead Project Planner, MBA Project Management, Planning & Project Controls. No invented statistics.
3. Project Management Expertise — the eight numbered capabilities from your brief.
4. Featured Projects — five large visual case-study cards (Simandou/Simfer Rail Spur, Panipat–Shamli NH-709AD, Pratapgarh–Allahabad Bypass, Reliance Infra / Sasan Power, Carnation Green / Oakwood Court), each linking to its own page.
5. Current Role — visually dominant China Railway Construction Co., Ltd. block (Feb 2023 – Present, Conakry Region).
6. Career Timeline — interactive vertical timeline, entries expand to role, location, project, responsibilities, contribution, tools.
7. Infrastructure Experience — sector cards (railways, highways, tunnels, bridges, expressways, power, mining, high-rise, residential, utilities, industrial).
8. Professional Tools — Primavera P6, Tableau, Oracle Unifier, SAP ERP, AutoCAD, Road Estimator, Excel, MS Office, each with its project-management purpose.
9. From Project Data to Executive Decisions — the data-to-delivery flow diagram, animated on scroll.
10. Education, then Certifications & Recognition (listed exactly as supplied; PMP shown as specialization, not as held certification).
11. International Profile — "Indian Engineering Foundation. Global Project Experience."
12. Professional Philosophy — one statement, no quote wall.
13. Contact — "Planning a Complex Infrastructure Project?" with email and LinkedIn actions.

Dedicated case-study pages: `/projects` index plus `/projects/$slug` for each of the five projects, using the structure Overview, Environment/Challenge, Role, Planning Approach, Project Controls, Key Responsibilities, Infrastructure Scope, Tools, Contribution. Sections with no verified source content are omitted rather than filled — no invented outcomes, values, or clients.

`/contact` as a standalone page for direct sharing.

## Content accuracy

Only the profile facts you supplied are used. Where a project detail (value, client, dates, quantities) is not in the brief, it is left out. Any spot needing your input renders as a visibly marked placeholder so it can't be mistaken for verified content.

## Technical notes

- TanStack Start file routes: `index.tsx`, `projects.index.tsx`, `projects.$slug.tsx`, `contact.tsx`; shared header/footer in `__root.tsx`.
- Project content lives in a typed data module (`src/data/`) so copy edits don't touch components.
- Design tokens (navy/charcoal/steel/accent, radii, fonts) defined in `src/styles.css` under `@theme inline`; no hardcoded colours in components. Fonts loaded via `<link>` in the root head.
- Imagery generated as infrastructure visuals (rail spur, highway ROB, tunnel portal, power plant, township), stored in `src/assets`, lazy-loaded with explicit dimensions and honest alt text — labelled as representative imagery, never as project photographs.
- SEO: per-route `head()` with title, description, og/twitter tags, self-referencing canonical; Person + ProfilePage JSON-LD on home, and per-project structured data on case-study routes; `robots.txt` and `sitemap.xml` covering all routes.
- Accessibility: semantic landmarks, single `<main>`, keyboard-operable timeline and expandable sections via Radix primitives, visible focus states, AA contrast, reduced-motion fallbacks.
- Responsive from 320px to 1920px+, no horizontal overflow; timeline and case-study layouts restructure rather than shrink on mobile.

## Needed from you

- Farhat's email address (contact CTAs are wired to it; a marked placeholder is used until then).
- LinkedIn profile URL.
- The portrait image upload.
