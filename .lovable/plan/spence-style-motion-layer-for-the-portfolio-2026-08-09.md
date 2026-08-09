# Spence-style Motion Layer for the Portfolio

Bring the reference site's feel — branded intro loader, buttery smooth scrolling, text that reveals line by line, images that drift on scroll, cursor-aware buttons — to the existing site, without changing content, brand colours or structure.

## What the reference does (and what we'll adopt)

1. **Branded intro loader** — the site opens on a full-screen dark panel with the logo centred, then wipes away. Ours: "Farhat Tyagi" wordmark + a thin progress rule, shown once per session, wiping upward to reveal the hero.
2. **Smooth / inertial scrolling** — page scroll is eased rather than snapping. Adds a premium weight to every other animation.
3. **Line-by-line text reveal** — headings clip-mask in from below, word or line at a time, as they enter view.
4. **Parallax + reveal on imagery** — project images sit inside a mask that opens on scroll while the photo drifts slightly slower than the page.
5. **Sticky / pinned section transitions** — the hero and section headers hold briefly while content scrolls past.
6. **Magnetic, cursor-aware buttons and links** — primary CTAs pull slightly toward the pointer; underlines wipe in on hover.
7. **Counting stats** — credibility strip numbers count up when they scroll into view.
8. **Scroll progress + refined header** — a thin progress bar, and a header that hides on scroll down and re-appears on scroll up.

## Approach

Replace the current basic `Reveal` (opacity + translate on IntersectionObserver) with a proper motion system:

- Install **GSAP** (with ScrollTrigger) for scroll-driven timelines and pinning, and **Lenis** for smooth scroll — the same pairing the reference site uses.
- Add a `MotionProvider` in the root layout that boots Lenis, syncs it to GSAP's ScrollTrigger ticker, and cleans up on route change.
- Build a small set of reusable primitives so every section uses the same vocabulary:
  - `SplitText` — heading that masks in per line
  - `Reveal` — rewritten on GSAP, same API so existing usages keep working
  - `ParallaxImage` — masked reveal + drift
  - `MagneticButton` — pointer-follow CTA
  - `CountUp` — stat counter
  - `ScrollProgress` — top progress rule
  - `Preloader` — one-time intro
- Apply them across hero, credibility, expertise, projects, timeline, leadership, contact — each section keeps its current layout and copy.

## Performance and accessibility (non-negotiable)

- Everything animates only `transform` and `opacity`; no layout thrash.
- `prefers-reduced-motion` short-circuits the whole system — Lenis off, GSAP timelines set to final state, preloader skipped.
- GSAP and Lenis are client-only and loaded after hydration, so SSR output and first paint are unchanged; no text is hidden from crawlers (reveals start visible in the SSR HTML and are masked on the client).
- Preloader gated to once per session so repeat navigation isn't slowed.
- All triggers killed on unmount to avoid leaks between routes.
- Verify after: production build, typecheck, all routes 200, no console errors, and a mobile pass at 375px for jank and no horizontal overflow.

## Technical notes

- Packages added: `gsap`, `lenis`.
- New files under `src/components/motion/*`; `src/components/site/reveal.tsx` is rewritten to delegate to the new engine so existing imports are untouched.
- Lenis is mounted in `src/routes/__root.tsx` inside a client-only boundary; `html { scroll-behavior: smooth }` in `src/styles.css` is removed since Lenis takes over (native smooth scroll conflicts with it).
- Anchor links and the skip-to-content link are routed through Lenis' `scrollTo` so keyboard navigation still works.
- No content, data or backend changes.
