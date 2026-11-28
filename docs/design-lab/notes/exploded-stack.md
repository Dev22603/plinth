# exploded-stack — "Exploded view"

Branch: `design/cand-exploded-stack` · worktree `D:\Start-up 3\agency\.worktrees\exploded-stack\web`

## Concept
Plinth's software drawn as a product-engineering exploded view. The hero is an isometric stack (Interface /
Logic & API / AI / Data) resting on a red plinth. On load it assembles from the data up; on scroll it comes apart
along a dash-dot axis and leader lines name the layer, the service that builds it, and one plain line.
The same drawing is reused as the proof system: each case study is drawn with the layers it really touched
in red and the ones it didn't in phantom (dashed) lines; the process is drawn as assembly instructions.

## Palette (two-colour technical manual)
- paper `#E6E7E2`, paper-2 `#DCDED7`, part highlight `#F5F6F2`
- ink (blue-black) `#141B2B`, ink-2 `#454D5E`, rule `#BFC3BB`
- navy plate `#1A2640` (testimonials, contact, footer), on-navy `#ECEDE8` / `#B3BCCB`
- red `#C23B2A` (lit faces `#CF4733 / #AC3929 / #8A2C21`, red text `#9C2E21`)
Red has one meaning: built / in focus (the plinth, lit layers, the primary action). Phantom = not part of it.

## Type
- Hubot Sans (Google, variable wght + wdth): headings, diagram labels, UI. Squared, technical shapes.
- Radio Canada (Google, variable): body. Humanist grotesk drawn for Canada's public broadcaster.
- No mono. Numerals only where order is real (process balloons).

## Signature
Pinned exploded stack (GSAP ScrollTrigger, native scroll, scrub 0.5, pin distance +110% of viewport ≈ 1 screen).
Timeline completes at ~74% of the pin and holds, so mid-scroll screenshots land on a finished plate.
Hovering a label lights its layer red. "Layers" in the nav jumps to the exploded state.
Only when `(min-width:1100px) and (min-height:700px) and (prefers-reduced-motion:no-preference)`; otherwise the
hero shows the assembled stack and a separate Layers section shows the exploded plate (desktop) or a vertical
parts list with slab icons on a dash-dot axis (phone/tablet). No scroll-jacking, no Lenis.

## Motion
- Load (CSS keyframes, runs before hydration): plinth rises, then data → AI → logic → interface drop in
  (150 ms apart, exponential ease-out, no bounce); headline/lede/actions rise once.
- Scroll: the one pinned plate. Nothing else animates on scroll.
- Hover: case-study BOM rows lift + light their layer; buttons step/press; nav underline draws.
- Reduced motion: every animation off, all content visible.

## Content changes (lib/site.config.json)
Added hero, layersIntro, foundation, process, about, contact copy; each service maps to a layer; each case study
has a per-layer "what we built" (taken only from the existing prose; AI marked "not part of this build" for
e-commerce). Dropped "lightning fast", "deeply optimized", "scalable … you can depend on", and the 2+/100%/∞ stats.
Testimonials kept verbatim, tagged with the layers they mention.

## Packages added
None (gsap, @gsap/react already installed). Fonts via next/font/google.

## Client must confirm
- Process steps ("you sign off before any code", "stay on for changes") are written as how the studio works,
  with no durations or prices; confirm they are true.
- "Founder-led … you talk directly to the engineer leading your build" comes from the brief.
- Testimonials contain metrics not backed anywhere else; keep only if real and approved.
- Case-study links are null, so no live/demo buttons are shown.

## Verify history
1. Build ok, 0 console errors, no overflow, nothing hidden under reduced motion. Fixed after review: fold stack
   too small, plate axis running into the nav, plinth and lit layers merging into one red block (plinth now a
   darker red), phantom process stacks moiréing (bigger gap), sparse mobile process (figure beside text),
   sticky BOM hover on touch (hover media query), quotes moved to the body face.
2-3. The pinned fold drew the scaled stack low and right, cut off (the exploded end state at scale 1 was right):
   GSAP's SVG origin handling on a pre-transformed, scaled group. `smoothOrigin:false` did not cure it.
4. Fixed by tweening a plain {x,y,s} proxy and writing the group's transform attribute in onUpdate.
   Final report.json: build ok, 0 console errors, no mobile overflow, 0 hidden text under reduced motion,
   10 desktop chunks (7068px), 14 mobile chunks. 4 verify runs used.

## Known issues / weaknesses
- The pinned explode only runs at ≥1100px wide and ≥700px tall; tablets and short laptops get the static
  exploded plate or the parts list instead (by design, but they never see the motion).
- Label hover (lighting a layer) is mouse-only; on touch the layers stay neutral grey.
- A fully built case study (DSA tracker) reads as one big red block; the red-means-built rule is honest but heavy.
- About section is typographic only (copy + spec sheet), the quietest section on the page.
- No real project imagery exists (both case-study links are null), so proof is drawn, not photographed.
- If JS fails on a pinned-size desktop, the separate Layers section is hidden by CSS and the plate labels stay
  invisible (services content then only reachable via the case-study tables).
