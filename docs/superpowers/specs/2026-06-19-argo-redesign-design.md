# Argo Growth — Homepage Redesign Spec

Date: 2026-06-19

## Goal
Make the marketing site cleaner, smoother, more cohesive and "refractive/beautiful."
Fix the overuse of green, add liquid glass + 3D, and restructure the homepage into a
leaner, cinematic 6-section flow.

## Locked design decisions
- **Palette:** Monochrome glass base (black / charcoal / off-white). All richness from
  glass refraction, light edges, and real platform logos. **Green demoted** to subtle,
  blurred accents only (metric pills, faint ambient glows) — never headings/borders/cursor.
- **Type:** Inter Tight = primary system (UI, body, most headlines). Fraunces = editorial
  accent for select headline words / key section titles. Drop Cormorant + Lora.
- **3D logo:** True 3D via three + @react-three/fiber + drei. Extrude `public/icon.svg`
  peak shape into a frosted-glass mesh with a green inner glow. Spins; lazy-loaded.
- **Hero:** Pinned scrollytelling. Scroll scrubs through phases:
  1. "become the obvious choice" blurs in
  2. blurs out → "in your industry" blurs in
  3. blurs out → 3D logo spins in and slides left → releases into next section
- **Liquid glass nav:** floating glass bar — layered blur, refraction, specular edge.

## New homepage flow (6 sections)
1. **Hero** — pinned scrollytelling + 3D logo (rebuilt)
2. **What Argo Does** — 3 pointers (left) + 3 reel stills 9:16 (right) (rebuilt; folds in WhatWeDo/ArgoDifference)
3. **We Drive Growth Across Platforms** — darker, 3D shine on social logos (reskin of Platforms)
4. **Trusted by people who compound in public** — testimonials, darker glass, green only on metric pills (reskin of SocialProof)
5. **The Gap** — black→white via vortex transition; layout "looks like a gap"; carries the positioning message (absorbs Problem). NEW.
6. **Close — Book a Call** — final CTA; returns to dark to bookend the page (reskin of CTA)

### Removed from homepage
- Philosophies (per user)
- Argo Difference (folded into §2)
- Who It's For (cut for cleanliness)
- Problem (message absorbed into §5 The Gap)

(Removed section components stay in repo; just unlinked from `page.tsx`. Their routes/other pages untouched.)

## Assets
- Reel stills: placeholder 9:16 glass frames rendered in-app. User drops real files in
  `public/reels/` (reel-1..3.jpg or .mp4) to swap. Convention documented in the component.

## Implementation order
Foundation (fonts → theme → nav) → 3D logo → Hero → §2 → §3 → §4 → §5 → wire page + verify build.

## Constraints
- Keep Lenis smooth scroll + Framer Motion. Respect prefers-reduced-motion.
- Lazy-load three.js so first paint isn't blocked.
- Verify `npm run build` passes before claiming done.
