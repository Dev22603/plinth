# concrete — "Monument"

Branch `design/cand-concrete` · worktree `D:\Start-up 3\agency\.worktrees\concrete\web`

## Concept
Plinth's page is an Ando-style board-formed concrete wall with the headline mounted on it in blackened-bronze
stand-off letters. One raking shaft of sunlight crosses the wall, and only inside the light do the letters cast
long shadows. Scrolling lowers the sun, so the shaft slides right, turns warmer and the shadows lengthen. The page
ends at dusk on the same wall ("Start a project.") and stands on a dark concrete plinth (the footer).
Brand idea used literally but quietly: every build in the Work section is drawn as an elevation standing on its
data layer, and the process is a flight of four concrete steps.

## Palette (6)
- slab `#CBC8C1` page concrete · shade `#A5A29C` wall in shade (CSS fallback; the shader computes its own)
- ink `#1B1A18` bronze-black text · sun `#F0BF78` sunlight, the only colour (light + primary button)
- dusk `#2E2C29` plinth/footer · paper `#ECE8E0` text on dusk
- secondary text `#46433F` (5.5:1 on slab)

## Type
- Archivo (Google, variable, `wdth` axis): headings at `font-stretch: 112.5%`, small labels at 125% caps.
- Literata (Google, variable `opsz`, italics): body, ledes, quotations.

## Signature
`components/sunwall/` — a WebGL1 wall in two passes:
1. bake (once per resize): procedural concrete (fbm mottle, per-panel pour tone, sparse bugholes, 2:1 formwork
   joints, 3×2 tie holes as shallow cones with normals) plus a bush-hammered plinth below `[data-plinth]`.
2. light (only when the sun moves): a slanted shaft band; shadows are ray-marched (28 + 8 taps) through a mask
   drawn from the real DOM words (`[data-cast] .w`) and buttons (`[data-cast-box]`), so shadows follow real text
   at every breakpoint. Letters are modelled 9px off the wall and 15px deep; sun elevation and azimuth come from
   scroll.
Renders on demand (scroll, 3.4s intro), pauses off-screen via IntersectionObserver, DPR capped at 1.5,
context-loss safe. No WebGL → CSS concrete + a still light band. Reduced motion → one still frame, no intro.
Used twice: hero (day, mode "top") and contact (dusk, mode "pass").
Section concrete elsewhere is CSS: feTurbulence mottle + sand tiles and an SVG formwork tile with tie holes.

## Motion
One authored moment: the sun. Hero load = shaft slides in from the left over 3.4s (cubic out) while the canvas
fades over the CSS wall. Scroll = sun position (time-based easing, ~320ms lag, feels heavy). Hover: button lifts
2px and presses, underlines thicken/draw. No scroll fade-ins anywhere.

## Content changes (site.config.json)
Added hero, servicesIntro, workIntro, process, studio, contact copy, per-service examples, AI "typical job"
sample (In / Out / Check), per-case `materials` + `layers` (drives the elevation drawings). Dropped unsupported
stats and "lightning fast"/"deeply optimized"; footer tagline no longer claims "scalable". Case-study prose and
testimonials kept verbatim (only "deeply" removed). Corridor fact: Red Deer–Edmonton about 150 km on Highway 2.

## Packages added
None (raw WebGL, no three/gsap at runtime).

## Last report.json (verify run 3 of 3)
build ok · consoleErrors [] · notes [] (no mobile overflow, no reduced-motion-hidden text) · 13 desktop / 16 mobile chunks · page 9324px.

## Known issues (not fixed)
- Mid-page (Services → Studio) is one warm-grey register; only the hero and contact walls carry the light. Quiet by
  intent, but a critic may call the middle flat or long (services rows and case-study prose are text-dense).
- The CSS concrete in the middle sections (feTurbulence tiles) is close to the shader concrete but not identical;
  the tie-hole grid there is subtle and could still read as a dot pattern to some eyes.
- At dusk the bush-hammered plinth under the gold shaft gets a fine glittery speckle.
- Canvas text mask relies on ctx.fontStretch/letterSpacing (Chrome, Edge, recent Safari/Firefox); where unsupported
  the shadows can drift a few px from the letters. No WebGL → still CSS light band, no shadows.
- Testimonials are kept verbatim per brief; the research notes flag them as unverifiable (names, metrics).
- Elevation drawings and the Highway 2 corridor are diagrams only; there are no product screenshots or live links
  (both `links` are null in the config).
- Did not test real touch devices or Safari; verify runs only headless Chromium (SwiftShader WebGL).
