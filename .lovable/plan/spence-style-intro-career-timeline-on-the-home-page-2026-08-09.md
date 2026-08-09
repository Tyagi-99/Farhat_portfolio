# Spence-style intro + Career Timeline on the home page

Two changes: make the opening loader match the reference (just the name, centred, held for about 2 seconds, then the page opens), and bring the career timeline onto the home page.

## 1. Intro animation

Reference behaviour: a full-screen dark panel with nothing but the wordmark centred, a beat of stillness, then the panel clears to reveal the page.

Current loader shows the name plus a role line and a progress rule. Simplify it to:

- Full-screen background panel, nothing but "Farhat Tyagi" centred in the display face, with the accent dot after it (matching the reference's period mark).
- Wordmark fades/masks up on entry (~0.7s), holds so the total on-screen time is ~2s, then the panel wipes upward to reveal the hero.
- Shown on every fresh page load of the home page rather than once per session, so the entrance always reads as intended. Scroll stays locked while it runs.
- Reduced-motion users skip it entirely; no change to SSR markup or SEO.

## 2. Career timeline on the home page

Add a "Career Timeline" section to the home page between Featured Projects and Leadership, using the same expandable timeline already on `/experience` (same data, same interaction), with a section heading and a link through to the full experience page for the deeper detail.

Section numbering on the home page shifts accordingly: Leadership 05, Philosophy 06, Contact 07.

## Technical notes

- `src/components/motion/preloader.tsx`: strip the role line and progress rule, retime the GSAP timeline (reveal → ~1.2s hold → wipe), drop the sessionStorage gate.
- `src/routes/index.tsx`: insert a `Section` with `SectionHeading` (index `04`, title "Career Timeline") rendering the existing `Timeline` component plus a link to `/experience`; renumber the sections below it.
- No data, backend or styling-token changes. Verify with a production build, typecheck and a browser pass on the intro timing and the new section.
