# node-canvas — "Systems, drawn as they run"

Branch: `design/cand-node-canvas` · worktree `D:\Start-up 3\agency\.worktrees\node-canvas\web`

## Concept
The whole page is one node-editor canvas. Each section is a cluster of nodes; wires between sockets carry
data, and the wire colour says what kind (Text, Records, Screens, Actions). The hero is a working example
system in the founder's language (Your inbox → Tidy it up → AI reads it → Your database → Weekly report),
and the LLM node shows the real prompt plus the JSON it returns, including the `sure: false` path where a
person checks the answer. Case studies are drawn as the systems they actually were.

## Palette (6 + data set)
- Canvas `#A7ACA8` (mid grey, faint green), dot grid `rgba(21,24,27,.26)` at 28px — a real canvas, so the grid is earned
- Ink `#15181B` · Ink-2 `#41484D` (on paper only) · Paper `#F4F4EF` · Paper-2 `#E6E7E1` · Code `#1B1F22`
- Data types = the client's existing brand colours, given one job each:
  Text `#F2CF1D` · Records `#1FA090` · Screens `#78A5E6` · Actions `#F28AD9` · neutral tour wire `#F4F4EF`
- Body text on canvas is always ink (7.7:1). Ink-2 is only used on paper (≈9:1).

## Type
- Radio Canada (Google, variable wght + wdth 75–100; drawn for CBC/Radio-Canada). Headlines at wdth 80 / 650,
  node titles wdth 90, body wdth 100.
- Spline Sans Mono for data only: socket tech labels, JSON, table rows, zoom readout.

## Signature
Native scroll drives a camera across a 2D canvas (desktop ≥1240×640, motion allowed). Clusters are laid
out as a descending staircase; scrollY maps to (x, y, zoom): inside a cluster the camera pans 1:1 like
normal scrolling, between clusters it eases sideways along the white tour wire and dips to ~62% zoom so
you see both clusters and the wire joining them. No wheel interception, no pinning library. A minimap in
the nav (editor-toolbar style) shows clusters, the live viewport box and zoom %, and flies to a cluster
on click. Keyboard focus moves the camera to the focused element; hash links fly.

## Motion
- Hero load: nodes settle left→right (110ms stagger), wires draw between them, then one message travels
  through the system; JSON lines type in; the row lands in the database; the report counts update.
  Three example messages loop (one is ambiguous and is held for a person). Pause / Next message controls;
  global "Pause motion" in the nav map. Demo idles when off screen.
- Ambient packets travel the wires of visible clusters only (rAF, getPointAtLength).
- Hover on a node = editor selection outline. Buttons lift/press. Nothing fades up on scroll.
- Reduced motion: flow layout (no camera), no packets, demo shows a finished example; everything visible.

## Layouts
- Camera mode: ≥1240w, ≥640h, motion allowed.
- Wide flow (reduced motion ≥1400w): same cluster graphs, stacked, joined by short vertical tour wires.
- Stacked flow (<1240 or reduced <1400, incl. 390px phones): purpose-built vertical flow; nodes stack with
  a coloured spine wire and sockets in a 44px gutter; packets run down the spine (CSS, composited).

## Content changes (lib/site.config.json)
- New: hero (title, lede, CTA labels, example-system data + prompt), data-type key, services I/O sockets
  and tech lines, work summaries + stack chips, testimonial "about" tags, about copy + plinth definition,
  contact steps ("What happens next"), meta title/description.
- Dropped unsupported claims: "lightning fast", "deeply optimized", "scalable … depend on". Testimonials,
  both case-study facts, form URL, email, LinkedIn and service areas kept. The only time promise used is
  the client's own "We'll get back to you within 24 hours."
- Example-system data (Riverbend Café etc.) is labelled on the page as example data.

## Packages added
None (Next 16, React 19, Tailwind v4 already present; motion/gsap/lenis unused by this direction).

## Files
`app/{layout,page}.tsx`, `app/globals.css`, `components/canvas/{CanvasStage,parts,engine}.tsx|ts`,
`components/clusters/*`, `components/{Nav,Footer}.tsx`, `lib/{data.ts,site.config.json}`.

## Known issues / weaknesses
- Camera mode needs JS to place clusters; before hydration only the hero is shown (others hidden).
- Between 1240 and ~1320px wide the camera zooms clusters to ~90–95%, so body text renders a little small.
- Mid-transit frames (zoomed-out views between clusters) are intentional but a screenshot critic may read
  them as "in between" states.
- The minimap's cluster buttons are small (desktop only; nav links duplicate them).
- Testimonials are verbatim from the config; their names/metrics are not verified anywhere in the repo.
- Process steps ("A call about the work", "A written plan") describe a sensible method; the client should
  confirm they match how they work.

## Verify
2 verify runs. Last report.json: build ok, consoleErrors [], notes [] (no mobile overflow, no text hidden
under reduced motion), 10 desktop chunks (page 7349px tall in camera mode), 14 mobile chunks.
Commit: fdeb916 on design/cand-node-canvas.
