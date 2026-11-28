# prairie — "Built in Alberta"

Branch `design/cand-prairie` · worktree `D:\Start-up 3\agency\.worktrees\prairie\web`

## Concept
A local studio told as one prairie day. Scrolling moves the sky from dawn to noon, afternoon, golden hour,
sunset, dusk and night. The colour is a pure function of scroll position, never a hijack, and scrolling back
reverses the day. The brand idea is literal: things stand on a base. Four grain elevators on the dawn horizon
carry the services (WEB, APPS, DATA, AI). AI is the concrete one, the newest building in the yard on the same
ground. The case-study diagrams show each system standing on its PostgreSQL "plinth".

## Section → time of day
Hero = dawn (dark field land, elevators, power poles, sun rising) · Services = noon (blue sky over a canola-yellow
field; big condensed elevator lettering in red) · Work = afternoon (2 case studies, "stands on" diagrams) ·
Testimonials = golden hour · Process = sunset (an empty sky interlude where the sun sets into an umber field, then
4 numbered steps) · Local = dusk (Edmonton–Red Deer strip map, Highway 2, about 150 km, remote beyond) · Contact =
night (stars, a geometrically accurate Big Dipper, which never sets at Alberta's latitude) · Footer = night land
with distant town lights.

## Palette (tokens)
ink #111a21 · chalk #f4eee2 · night #0a1018 · canola #efc12f · elevator red #a7362a (primary buttons) ·
umber #2a1c15 (+ dawn land #17222c). The sky keyframes live in `web/lib/sky-palettes.json` and are mixed in OKLab.

## Contrast system (the hard requirement)
- Text that sits on the sky uses static ink per section: dark by day, chalk from dusk. Every day keyframe gives
  dark ink ≥5.07:1 against the sky's top, middle and horizon colours. Dusk and night give chalk ≥7.86:1.
  `scratchpad/prairie-contrast.mjs` samples every keyframe pair in OKLab, the same way the engine mixes them.
- The ink flip happens over the empty sunset interlude and the opaque umber process band, so no text is on
  screen while the sky passes through mid-luminance. Dark ink still holds ≥4.65:1 at the golden→sunset midpoint.
- The fixed nav is a strip of the same sky. Its background is nudged in OKLab L until its ink reaches ≥4.6:1.
- Copy that needs fixed contrast sits on solid land bands: dawn, canola, umber and night.
- No JS: the inline head script never runs, so every section shows its own static sky gradient.

## Fonts
Archivo (Google, variable width axis): expanded (wdth 118–125) for horizon-wide headlines and condensed
(wdth 62) for the elevator lettering. Radio Canada (Google), drawn for Canada's public broadcaster, for body
and UI text.

## Signature
The scroll-driven day: a fixed sky layer of gradient, sun disc and stars. Its CSS custom properties are set by
`components/sky/Sky.tsx` from `data-sky` markers placed in the sections (rAF-throttled, passive scroll,
ResizeObserver re-measure). The nav dial shows the sun's arc and names the current time of day.

## Motion
One orchestrated load, all CSS so it doesn't wait for hydration: a predawn veil lifts, the sun rises from behind
the land, the H1 lines rise out of their baselines, the horizon line draws in, and the land copy enters. After
that, only scroll-linked sky motion. The sun leads the colour: it leaves the frame after dawn, so it is never
behind body copy, and drops into the sunset sky. Hovers: buttons lift and press, nav underlines draw, link
underlines move further from the text, elevators brighten.
Reduced motion: no load animation, no sun. The sky colour still follows scroll; colour is the only change.

## Packages
None added. Uses next/font/google only. Removed the old UI primitives.

## Copy changes (facts unchanged)
- New hero, section heads, process steps and local section, all in `site.config.json`.
- Case-study descriptions: removed "lightning fast" and "deeply optimized". Added prose subheads, a stack list
  and diagram data taken from the prose.
- Testimonials kept verbatim. The services keep their client voice; the AI body is kept verbatim, split into a list.

## Known issues / for the client to confirm
- Process steps ("written plan with cost before code", "short rounds", "stay on to fix and extend") and
  "we can sit with the people who'll use the software" are proposed commitments; the client must confirm them.
- "Highway 2, about 150 km" is from general knowledge (Red Deer–Edmonton). Verify it before launch.
- The final marker tweak (golden-hour hold at 25% of the viewport, which widens the sunset-sun window) landed
  after verify run 3. It is maths-checked but not screenshotted.
- Diagram labels in the small source blocks are 12.5px condensed. They read small on mobile.
- No sky texture or clouds. Pill clouds were tried and removed because they read as UI bars. Between dawn and
  sunset the sky is a pure gradient.
- Gmail address as the studio email, as in the config.
