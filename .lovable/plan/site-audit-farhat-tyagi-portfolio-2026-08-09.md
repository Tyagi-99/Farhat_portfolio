# Site Audit — Farhat Tyagi Portfolio

## Overall rating: 7.5 / 10

A well-structured, genuinely premium-looking single-brand site with accurate content, real assets, clean routing and solid baseline SEO. What holds it back from a 9+ is content architecture (everything lives on one very long home page), missing social-share images, no lead-capture path beyond a mailto link, and unoptimised imagery.

### Scores by area
- Visual design & brand consistency: 8.5
- Content accuracy & positioning: 9
- Code structure & maintainability: 7
- SEO & shareability: 6.5
- Performance: 6
- Accessibility: 7.5
- Conversion / recruiter usability: 6

## What's strong
- Typed single-source content module (`src/data/profile.ts`) — no content scattered through JSX.
- Correct TanStack routing, per-route `head()` with canonical + OG text, case-study routes with `notFound()` handling.
- Design tokens used consistently; blueprint-grid motif and mono labels read as engineering-consultancy, not generic AI template.
- Reduced-motion is respected in CSS; real portrait, real CV, real contact details wired in.

## Findings, highest impact first

### 1. No social share image (high)
No route sets `og:image` / `twitter:image`, so any LinkedIn or WhatsApp share renders a blank card — the single most damaging gap for a personal brand shared on LinkedIn. Needs a designed 1200x630 share card (portrait + name + positioning line) and absolute URLs once the site is published.

### 2. Everything is one 518-line home page (high)
Twelve sections stacked on `/`. There is no `/about`, `/experience`, or `/expertise` route, so those topics can never rank, be linked, or be shared individually. Split into dedicated routes with their own metadata, keeping the home page as a narrative summary that links out.

### 3. No contact form (high for conversion)
Contact is mailto + LinkedIn only. Many recruiters won't switch to a mail client. Add a short enquiry form (name, organisation, message) backed by Lovable Cloud, with submissions stored and emailed.

### 4. Performance (medium-high)
Six full-size JPEGs (~1.1 MB total) are bundled from `src/assets` with no responsive `srcset`, no modern format, and the hero image carries no `fetchpriority="high"`. Move imagery to CDN assets, generate WebP/AVIF plus width variants, and mark the hero as the LCP element. Below-fold project images should be `loading="lazy"` + `decoding="async"`.

### 5. SEO details (medium)
- Duplicate `Person` JSON-LD: one on `__root`, one inside the home page's `ProfilePage`. Keep a single entity graph.
- `sitemap.xml` uses relative `<loc>` values (invalid per spec) and has no `lastmod`.
- Case-study pages have no `BreadcrumbList` and no `Article`/`CreativeWork` structured data.
- `robots.txt` has no `Sitemap:` directive (pending a published URL).

### 6. Accessibility (medium)
- Root 404 and error screens use `min-h-screen` instead of `h-dvh` (mobile browser-chrome bug); the app shell already does it correctly.
- No skip-to-content link despite a long page with a sticky header.
- Long sectioned home page has no landmark labelling (`aria-labelledby` per section).
- Hero text sits over a photo at 70% opacity — contrast should be measured and the overlay hardened if it fails AA.

### 7. Maintainability (medium)
`index.tsx` holds twelve inline section components. Extract each into `src/components/sections/*` so routes stay thin and sections become reusable across the new pages.

### 8. Missing niceties (low)
No analytics, no "last updated" signal, no print stylesheet for the CV-style pages, no 404 route-level metadata, and no automated test or Lighthouse budget.

## Proposed work, in order

**Phase 1 — Shareability & conversion**
1. Design and ship a 1200x630 OG share card; wire `og:image` + `twitter:image` on every leaf route (absolute URLs).
2. Add a contact form on `/contact` backed by Lovable Cloud (table + row-level security + notification email), keeping mailto and LinkedIn as alternatives.

**Phase 2 — Architecture**
3. Extract home sections into `src/components/sections/*`.
4. Add `/about`, `/experience` and `/expertise` routes with unique metadata; reduce the home page to a linked narrative summary.
5. Update sitemap (absolute URLs + `lastmod`) and add breadcrumb/article structured data on case studies; remove the duplicate `Person` JSON-LD.

**Phase 3 — Performance & polish**
6. Move project imagery to CDN assets with WebP + responsive `srcset`; set hero `fetchpriority`, lazy-load the rest.
7. Accessibility pass: `h-dvh`, skip link, section landmarks, contrast verification.
8. Add a print stylesheet and lightweight analytics.

## Technical notes
- New routes follow the existing `createFileRoute` + `head()` pattern; content continues to come from `src/data/profile.ts` (extended, not duplicated).
- The contact form uses Lovable Cloud (database + server function). No third-party form service.
- Absolute OG/canonical URLs can only be finalised after the site is published or a custom domain is set; until then relative canonicals stay and the OG image uses the CDN asset URL.
- No content will be invented — new pages only re-present verified profile data.
