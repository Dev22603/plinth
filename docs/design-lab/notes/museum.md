# museum — "The Plinth Gallery"

Branch: `design/cand-museum` · worktree `D:\Start-up 3\agency\.worktrees\museum\web`

## Concept
- The brand name made literal: the page is an exhibition. You enter at a title wall ("We build the software your
  business stands on.") with a row of plinths in a real-time 3D gallery behind the lettering.
- Scrolling walks you down the gallery: the camera dollies to each plinth while its museum wall label (title in
  italics, object type, medium = the real stack in small caps, curatorial text, "Relevant if…") sits beside it.
- The walk ends at an empty plinth with a red "Reserved" dot: this plinth is for your project. Services are rooms on a
  floor plan with a red route from "You are here"; the page ends with the headline standing on a plinth.

## Palette (5 + one label tint)
| token | hex | role |
|---|---|---|
| wall | `#f2f2ee` | gallery wall, page ground (neutral, not cream) |
| label | `#fbfbf8` | wall-label cards, reviews ground |
| plinth | `#d9d5cd` | warm-grey plinth, active room fill, contact plinth face |
| graphite | `#5a5752` | secondary text (6.4:1 on wall) |
| ink | `#151515` | vinyl lettering, buttons, footer floor |
| red | `#d0231b` | the one wayfinding colour: gallery red dot, routes, room tiles, focus, selection (4.8:1 on wall) |

3D-only materials: floor `#cfcac1`, bronze `#8c6a45`, black frame `#1b1b1b`.

## Type
- **Libre Franklin** (variable, next/font/google): signage voice. Franklin Gothic is the historic American
  museum-signage face (MoMA's identity was built on it). Headlines 700 at -0.034em, the city names 800.
- **Source Serif 4** (variable, opsz + italic): wall labels and long text. Work titles in italic like real labels;
  the medium line in `all-small-caps`.

## Signature
Real-time React Three Fiber gallery (`components/gallery/`): three plinths at different heights — a bronze braid
(three strands → one stem: three data sources into one record, for the DSA tracker), a black open frame around a white
core (access control around the data, for the e-commerce platform), and an empty reserved plinth with a red-dot wall
label. Soft directional shadows, spot pools, RoomEnvironment reflections, contact shadows, Neutral tone mapping.
The camera dollies between four shots as the walk scrolls (damped, hold-and-glide easing). Shots use a lens shift
(setViewOffset), like an architectural shift lens.

**Fallback:** `StageFallback.tsx` is a vector still projected from the *same* scene description (`scene.ts`) through
the same entrance camera and lens shift (container-query units), so the 3D fades in on top of it without a jump. It
renders on the server, so the first paint is already the gallery. Without WebGL (or with Save-Data) the still stays and
dims the plinths that aren't being described. The 3D is `dynamic(..., { ssr: false })`, mounted after `load` +
`requestIdleCallback`, probed for WebGL first, wrapped in an error boundary, paused offscreen (frameloop `never`),
and drops to static/low-DPR on software renderers (SwiftShader/llvmpipe).

## Motion
- Hero: lines of the title rise out of a mask once (1.15 s expo-out, staggered 110 ms), intro settles after.
- The walk: scroll-driven camera dolly, damped (k = 2.4/s) — slow, considered. Sculptures turn slowly on GPUs.
- Floor plan: the red route draws from "You are here" to the room you are reading (stroke-dashoffset, 1 s).
- Buttons: the red dot grows to fill the button on hover (the "sold" sticker), press moves 1 px.
- Reduced motion: no entrance, camera cuts between stops, sculptures still, all transitions instant. No scroll-jacking
  anywhere (sticky stage + normal document scroll).

## Content changes (site.config.json)
Added `hero`, `collection`, `reserved`, `rooms`, `visit` (info + FAQ), per-work `kind` / `medium` / `labelText` /
`relevantIf`, per-service `room` / `onView`, `contact.heading/body/include`. Case-study facts unchanged; prose lightly
de-puffed ("lightning fast", "deeply"). Testimonials verbatim. Old About stats removed. FAQ answers use only facts in
the config (remote clients, Flutter = one codebase, AI wired into existing software, 24-hour reply).

## Packages added
`three@0.187`, `@react-three/fiber@9.8`, `@types/three` (dev). No drei (RoomEnvironment from three/examples).

## Last verify (run 3 of 3)
build ok · consoleErrors: [] · notes: [] (no mobile overflow, nothing hidden under reduced motion) · desktop 12 chunks /
8571px · mobile 14 chunks.

## Known issues / weaknesses
- At scroll 0 the R3F canvas leaves the bottom ~64px of the stage uncovered (it fills correctly once you scroll), so the
  vector still shows through there. Cause not pinned down (not the canvas resize; `offsetSize` + a forced re-measure did
  not change it). Mitigated after the last verify by giving the still's floor the render's floor tone (`#ece6dc`);
  that change is unverified in a screenshot.
- White plinths on a white wall are authentic but low-contrast; at the entrance the plinths read faintly, especially on
  mobile, where the intro card also covers their bases.
- At stop 1 the corner of the black frame sculpture still peeks out past the right edge of the label card.
- The three tiny wall labels hung in the 3D room can read as smudges at entrance scale (they pay off in close-ups,
  where the reserved one shows its red dot).
- Headless capture lands between camera stops, so stop 3 (the empty reserved plinth) is only partly shown in the
  sheets. On a GPU the sculptures turn slowly; on software renderers they hold still by design.
- Case-study year is omitted (unknown; the direction asked for title/year/medium). No process section: no true,
  documented sequence beyond "send the form, we reply within 24 hours", which is in the FAQ and contact copy.
- Testimonial names (Marcus/Priya/Jordan) match the research's "default cast" tell, but they are kept verbatim per the brief.
