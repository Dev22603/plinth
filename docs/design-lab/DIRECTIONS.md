# 14 candidate directions (one builder each)

## museum — "The Plinth Gallery"
World: contemporary art gallery / museum. The brand name made literal: projects exhibited as works on plinths, each
with a museum wall label (title, year, medium = real stack, short curatorial text from the case study). Services as
gallery rooms/wings. Signature: real-time 3D white plinths (React Three Fiber) with an abstract sculpture per project
under soft gallery lighting; camera dollies between them on scroll (lazy-loaded, static image fallback). Palette:
gallery walls, plinth warm-grey, ONE wayfinding color (not terracotta). Type: museum signage grotesk + wall-label
small caps. Motion: slow, considered.

## blueprint — "Drafting table"
World: engineering/architectural drawings. Hero: a technical drawing of the Plinth "stack" that draws itself line by
line (GSAP DrawSVG) with dimension lines, section markers and a real title block (drawing title, scale, rev, date).
Case studies as drawing sheets with title blocks; hovering parts reveals callout annotations. Avoid flat
"blue bg + white text" cliché — consider white drafting film with blue + red pencil linework, or true cyanotype
Prussian blue with paper texture. Type: technical lettering / DIN-like + a drafting mono.

## workshop — "Workshop" (evolution of the current site the client LOVES)
Keep the family of the current neo-brutal palette (pink/yellow/teal/blue on black/white — read current globals.css)
and its confident chunky type, but push craft way up. Signature: hero physics — chunky blocks labeled with real
services/stack (Flutter, Next.js, PostgreSQL, Pipelines, LLMs, Agents) drop with matter-js physics and stack onto a
plinth; draggable/throwable; reduced-motion = static stacked arrangement. Tactile buttons that press, sticker-like
details, hard shadows used with discipline. Must read crafted and adult, not childish.

## scope-builder — "Start with the problem"
World: a superbly made product tool. Hero IS an interactive project scoper: visitor picks what they need (mobile app /
web platform / data automation / AI assistant or agent), stage (idea / have designs / existing product), and what
worries them (speed, security, scale, AI accuracy). The right side live-composes "What we'd build first": phases,
stack, deliverables, first milestone — deterministic rules, no invented prices. CTA carries their selections into a
prefilled email (mailto with body) + the form link. Light, precise, crisp Motion layout animations. Avoid shadcn look.

## node-canvas — "Systems, drawn as they run"
World: node-based editors (Blender nodes, TouchDesigner, ComfyUI, n8n). Hero = canvas with nodes
(Form → Clean → LLM → PostgreSQL → Dashboard) connected by bezier wires with packets flowing; sockets color-coded by
data type (color encodes truth). The LLM node shows a real prompt + output. Scroll pans/zooms a camera across a large
canvas where each section is a node cluster (on mobile: a stacked, simplified flow). Avoid dark+neon; consider a
mid-grey or tinted canvas. Type: compact UI sans + mono.

## instrument — "Hardware"
World: industrial design — Braun/Dieter Rams, Teenage Engineering, lab instruments. The page is a device with
physical controls that actually work: a rotary selector picks a service and an LCD/segment readout shows its
details; a toggle switches on the "AI module"; sliders/knobs with detents (Motion springs). Palette: light warm
aluminium greys, black, ONE signal color (justify it). Type: tiny utilitarian labels + an LCD/dot-matrix face for
readouts + a clean body face.

## riso — "Risograph print shop"
World: indie riso printing — two fluorescent inks overprinting (multiply), grain, misregistration, halftone. Hero:
huge type printed in two inks with slight misregistration that shifts with the cursor; project imagery rendered as
halftone (SVG filter or shader). Paper texture, crop marks, print-run details (true ones only). Fun but credible
for someone buying software. Must not resemble the workshop direction (no hard shadows/borders; ink, not plastic).

## one-bit — "1-bit"
World: early Macintosh / bitmap graphics / ordered dithering. Signature: a real-time three.js scene (a plinth with
objects) rendered through a Bayer dithering shader to pure 1-bit; pixel-precise UI chrome, bitmap pattern fills,
maybe one highlight color. Pixel display face for headings + a highly readable body face. Modern and usable, not a
parody or a fake OS.

## exploded-stack — "Exploded view"
World: product engineering exploded-view diagrams. Hero: an isometric stack of layers (Interface / API / Data / AI)
that, pinned on scroll, separates into an exploded view with leader-line labels; each service maps to a layer; case
studies light up the layers they touched. GSAP ScrollTrigger scrub + CSS 3D or SVG isometric (no WebGL needed).
Palette: deep ink (navy/oxblood family) or light — but NOT black + neon and NOT purple gradients.

## kinetic-type — "Specimen"
World: type foundry specimens and kinetic posters. Type IS the design: monumental variable-font headlines whose
weight/width axes respond to scroll and cursor; GSAP SplitText reveals; sections as flat color fields that swap.
Minimal imagery. Pick a free variable font with dramatic axes. One orchestrated moment per section, not chaos.

## source-view — "View source"
World: code editors, diffs, git history. Signature: a global "Rendered ⇄ Source" toggle — every section can flip to
its own annotated source (real JSX of that section, with margin comments explaining decisions). Hero types a short
diff/commit that "builds" the hero. Light IDE-like theme with a CUSTOM syntax palette (not VS Code dark). Mono +
humanist sans. Credibility for technical buyers without excluding non-technical ones.

## concrete — "Monument"
World: brutalist architecture (Tadao Ando, Barbican, Lina Bo Bardi). Raw concrete texture, monumental geometry,
light and shadow; the plinth as a concrete base. Signature: a raking sunlight shaft moves across the concrete as you
scroll, casting long shadows from the headline letters. Greyscale + warm sunlight. Restrained, slow, luxurious.

## prairie — "Built in Alberta"
World: the Canadian prairie — big sky, horizon line, grain elevators, wide-open light. A grounded local studio
serving Red Deer and Edmonton. Signature: scroll advances the time of day (dawn → noon → golden hour → night with
stars by the contact section) — the sky color is a function of scroll. Wide horizontal compositions. Modern, not
rustic kitsch; no wheat clip-art.

## transit — "Wayfinding"
World: transit maps and wayfinding signage (Vignelli, Beck, airport signage). The process from idea → launch is a
transit line with stations (a true sequence: Discovery, Design, Build, Launch, Support); services are colored lines
that interchange (AI line meets Data line); case studies are stations. Signage-style headings (pictogram arrows,
panels). Motion: the line draws along scroll (GSAP), a train marker travels it.
