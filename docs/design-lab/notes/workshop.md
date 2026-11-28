# workshop — "Workshop" (evolution of the current site)

Branch: `design/cand-workshop` · worktree: `D:\Start-up 3\agency\.worktrees\workshop\web`

## Concept
- The client's neo-brutal pink/yellow/teal/blue world, made adult: one material system (3px ink borders, 12–16px radii) and one rule for shadows: **anything you can press or grab has a 5px thickness straight down; anything you only read is flat.**
- The brand idea is set literally: "Custom software and AI, built from the database up." The hero is a plinth with real stack blocks dropped onto it in build order: PostgreSQL lands first, AI on top.
- Colour encodes the kind of work everywhere (web = yellow, app = pink, data = teal, AI = blue): hero blocks, the plinth's colour key, service slabs, case-study layer diagrams and testimonial topic chips.

## Palette
`#0E0E0E` ink · `#F7F6F2` paper · `#FF90E8` pink · `#F6D800` yellow · `#23A094` teal · `#7BA4DB` blue (white `#FFFFFF` for panels).
Section rhythm keeps the client's own: paper hero → ink services → paper work → pink clients → yellow about → teal contact → ink footer.

## Fonts
- Display: **Bricolage Grotesque** (next/font/google, variable opsz/wdth/wght; set at opsz 96, wdth 85–92, weight 800).
- Body: **Uncut Sans Variable** (self-hosted woff2 in `web/app/fonts`, SIL OFL).
- Outfit removed (it was on the banned list). No monospace.

## Signature
`components/hero/physics.ts` + `HeroStage.tsx`: matter-js 0.20 physics on real DOM blocks (crisp type, transforms per frame).
- Gate: an inline head script sets `html[data-physics]` before first paint only when the screen is ≥1024px, the pointer is fine and motion is allowed. Otherwise the server-rendered static tower shows. That covers mobile, tablet, reduced motion, no JS, and a 3.5s timeout fallback.
- Drop: the static tower's laid-out positions are the landing targets. Blocks fall in bottom-up (115ms apart) with rotation locked, so the opening stack lands neat and identical every time. The first grab hands rotation back to all bodies.
- Throw: a custom pointer constraint (stiffness 0.16, free swing around the grab point). On release the velocity blends in the last 90ms of pointer motion, capped at 34px/step. The headline lines, paragraphs and buttons are static colliders, so blocks bounce off and can rest on the type. The ceiling sits under the nav, the walls are the hero edges, and anything that escapes respawns over the plinth.
- Shadows are separate screen-space elements, so the thickness always points down whatever the block's rotation.
- "Restack" button and "Grab a block. Throw it." hint on the plinth face (physics mode only). The engine pauses when the hero is off screen; a ResizeObserver rebuilds the colliders.

## Other motion
- Buttons rise 2px on hover and press down by their 5px thickness on click.
- The case-study layer diagrams drop in from the base up once, when scrolled into view. They are only armed when below the fold and motion is allowed, so nothing visible is ever hidden.
- No scroll reveals elsewhere, no marquees, no smooth-scroll library.

## Content changes (facts unchanged)
- Removed: the "Available for new projects" pill, floating letter coins, keyword marquees, the 01/02/03 numbers, the "2+ / 100% / ∞" stats, "Demo coming soon" buttons, the fake "All systems operational" status and eyebrow labels.
- Added to the JSON (exported from data.ts): hero copy, blocks, colour key, service parts and proof links (each service links to its evidence: a case study or a testimonial), case-study layers/summary/prose labels/sources, about copy plus four working principles, contact steps (a real 1-2-3 sequence), and the Alberta map (real coordinates for Edmonton and Red Deer).
- Testimonials verbatim. Form URL, email, LinkedIn and service areas kept.

## Packages added
`matter-js@0.20.0`, `@types/matter-js`

## Known issues / weaknesses
- The physics feel (throw strength, swing) was tuned by reasoning and only verified in headless screenshots, never by hand. Someone should throw blocks on a real mouse and trackpad.
- Desktop hero has an empty paper area between the CTA note and the plinth (by design: thrown blocks land there), which can read as slack.
- No real project imagery exists, so the case studies rely on the layer diagrams and text. Screenshots of both products would make the section much stronger.
- Testimonials keep the default-cast feel (three quotes, round numbers) because they must stay verbatim.
- The footer's giant wordmark is a familiar closing move.
- Tablet (1024–1279px) gets physics with a narrower copy column. It was not screenshotted at that width.
