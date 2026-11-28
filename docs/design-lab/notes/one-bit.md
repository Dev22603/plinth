# one-bit — builder notes

Branch: `design/cand-one-bit` · worktree `D:\Start-up 3\agency\.worktrees\one-bit\web`

## Concept
A 1-bit page: two colours only, every tone made from an 8x8 Bayer ordered-dither pattern, the way an early
Macintosh drew shade. The hero is a real-time three.js still life (a stone plinth carrying a browser window,
a phone on a dock, a database and a document stack with an answer bubble: the four services) rendered to pure
ink/paper with outlines. The brand idea is literal and useful: the things we build, standing on a solid base.

## Palette (two colours, no greys)
- Ink `#101010`
- Paper `#F3F3EF`
- Every in-between tone is a dither pattern (`lib/dither.ts` → `tone()`, `ramp()`), never a hex grey.
- Selection, hover, active service and "selected object" are all shown by inversion, the 1-bit idiom.

## Type
- Display: **Bitcount Prop Single** (Google, variable wght; proportional bitmap face by Petr van Blokland)
- Body: **Atkinson Hyperlegible Next** (variable) — chosen for legibility, the brief's "highly readable" ask
- Data/labels only: **Atkinson Hyperlegible Mono** (stacks, flow diagram nodes, map labels, notes)

## Signature
`components/plinth/PlinthCanvas.tsx` + `lib/plinth-scene.ts`
- One scene definition shared by two renderers:
  - live: three.js rasterises boxes/cylinders with a custom ShaderMaterial (Lambert + analytic shadow rays
    against the primitive list) into a small render target (lum, id+face, 16-bit depth); a post pass applies
    the Bayer threshold, draws id/face-crease outlines, inverts a selected object, and does a dither reveal.
  - offline: `scripts/render-stills.ts` (plain Node, no browser) ray-casts the same primitives with the same
    camera/light/edge rule/Bayer matrix and writes true 1-bit indexed PNGs (2–4 KB each) to `public/still/`.
    Run: `node scripts/render-stills.ts` from `web/`.
- The still is first paint (SSR `<picture>`), the reduced-motion view and the no-WebGL view; the canvas is
  `dynamic(..., { ssr:false })`, mounts 350 ms after hydration, dither-dissolves in over the still, pauses
  off-screen / hidden tab, and has a visible "Scene motion" toggle (WCAG 2.2.2).
- Labels on the scene ("Web platform", "Flutter app", "Data pipeline", "AI assistant") are projected from the
  3D anchors each frame; hovering/focusing one inverts that object in the render and draws marching ants
  around it; clicking jumps to that service.
- Echoes: services use solo renders of each object on a small pedestal; the closing CTA shows the same plinth
  empty and inverted, with a marching-ants box reserved for "Your project".

## Motion (all of it)
1. Hero h1 resolves line by line through 9 ordered-dither mask levels (stepped, ~0.7 s).
2. Live scene: slow light drift + camera sway, pointer steers light and camera; reveal by dither dissolve.
3. Services: the sticky figure swaps with a short dither dissolve as rows cross the viewport middle.
4. Process: the progress bar fills with a 50% checker, scroll-linked via CSS `animation-timeline: view()`.
5. Marching ants on selections. Hover/press = invert.
Reduced motion: no masks, no ants, no canvas, bar full; everything visible.

## Copy / content
- All copy in `lib/site.config.json`; added `hero`, `process`, `faq`, `about`, `contact.heading/body`,
  service `stack`/`object`, work `stack`/`flow` (flow rows restate case-study facts only).
- Dropped nothing true; no stats/clients/prices invented. Testimonials verbatim. Contact note kept verbatim.

## Packages added
- `three@0.181.2`, `@types/three@0.181.0`

## Verify history
1. Build ok; GLSL3 materials had no declared fragment output in three r181 (shader compile errors) — the
   still fallback carried the hero, which proved the no-WebGL path. Fixed with an explicit out vec4 declaration.
2. 0 console errors, no overflow, nothing hidden under reduced motion. Live render matched the still except
   the sky beyond the floor plane drew ink (three premultiplies the clear colour by alpha) — fixed.
   Also fixed: colliding scene tags (now placed up/left/down per object), map labels moved outside the
   province with leader lines, phone hero reordered so headline, offer and button come before the scene.
3. Final run: build ok, 0 console errors, no mobile overflow, 0 reduced-motion-hidden items; desktop 8123px
   (11 chunks), mobile 18 chunks. Live canvas hands off from the still without a visible seam.

## Known issues / weaknesses not fixed
- Bitcount renders round dot elements at this weight: more dot-matrix than square-pixel Mac bitmap. It is
  legible and distinctive, but a purist would want square pixels (ELSH axis not loaded to save bytes).
- The service figures and closing plinth are static stills; only the hero is live 3D.
- No real product screenshots exist, so case studies use 1-bit data-flow diagrams built from case-study
  facts instead of UI. Both case studies have null live/demo links, so no outbound proof links show.
- Process steps and FAQ answers are new copy (allowed by the brief) describing a reasonable way of working;
  the client should confirm them. No durations or prices were added.
- The canvas internal resolution is width/2, so on non-integer stage widths the still→live hand-off can shift
  dither phase by a pixel; invisible at the shipped desktop width (600px) but not guaranteed at all widths.
- Hero leaves ~150px of paper under the content at 1440x900 (hero is one full screen by design).
- Scroll-linked progress fill uses CSS view timelines; Safari/Firefox show it full (by design, no JS).
