# kinetic-type — "Specimen"

Branch `design/cand-kinetic-type` · worktree `D:\Start-up 3\agency\.worktrees\kinetic-type\web`

## Concept
- The page is a type specimen for a studio whose promise is solidity: weight is the variable, the measure is the constant.
- Every large line is fitted to its column on Anybody's width axis, so it keeps exactly the same width at any weight (cursor, scroll, hover).
- The hero headline is literally a plinth: three lines that start light and take on weight from the top down until the base line is heaviest.

## Palette (four flat fields that swap by section)
| token | hex | used for |
|---|---|---|
| paper | `#F2F0EB` | hero, process |
| ink | `#121211` | testimonials, footer, type on light fields |
| forest | `#143A2D` | services, contact, the AI note |
| rose | `#F2B5CA` | work, about, the footer slab, active service |

Muted text is tinted per field (`#57544D` on paper, `#BFD0C6` on forest, `#4B3540` on rose, `#B3AFA6` on ink), all ≥ 6.5:1.
Sequence: paper → forest → rose → paper → ink → rose → forest → ink. Nav takes the field of the section under it.

## Type
- **Anybody** (Etcetera Type Co., Google, OFL), variable `wght` 100–900 and `wdth` 50–150, loaded via `next/font/google` with `axes: ["wdth"]`. Picked after rendering Anybody, Science Gothic and Roboto Flex side by side: Anybody has the widest usable width range with real poster character (hairline condensed to black extended), and it isn't on any slop list.
- **Familjen Grotesk** (Google, OFL), variable 400–700 + italics, for all reading text. Slightly condensed and quirky, so it sits next to Anybody without looking like a default.
- No mono. Tabular numerals only in the measure readout.

## Signature: the fit engine (`lib/fit.ts`)
Measures each line once at 100px on a 5×5 grid of wght × wdth, then interpolates, so solving the width for any weight costs no layout reads per frame. CSS sizes the type with container units (`font-size: calc(100cqw / R)`) and ships precomputed `--wd` fallbacks (solved offline with fontTools/PIL), so first paint, no-JS and reduced-motion are already justified; JS corrects to the pixel. `text-align-last: justify` closes sub-pixel gaps.

## Motion (one moment per section)
- **Hero, load:** lines appear at 100ms in a light, already-fitted state; weight pours in top to bottom (expo out, staggered) to 380/640/900. Legible in every filmstrip frame.
- **Hero, cursor (mouse only):** the line nearest the pointer takes the weight, the others relax; all stay flush. A hairline dimension mark under the headline reads out the live measure and weights.
- **Services, scroll lens:** the service label nearest mid-screen goes heavy, condensed and rose; the rest relax to hairline extended. Re-fitted every frame.
- **Work, SplitText:** each case title fills in as a left-to-right weight ripple (hairline → 780), no position change.
- **Process:** numerals 1–4 carry increasing weight (200/430/660/900) and build to it when the section arrives. True sequence, so numbers are legitimate.
- **Contact:** the giant "Start a project" link presses in on hover/focus (480 → 820, 900 on press) and stays flush.
- Reduced motion: no intro, no lens, no ripple; everything rendered at final weights and still fitted. Native scroll, no smooth-scroll library, no pinning.

## Content changes (all in `lib/site.config.json`)
- New hero ("Software your business can stand on."), sub copy naming all four services incl. AI, founder-engineer line.
- Services rewritten with concrete examples per service; AI copy names jobs (answers from your docs with sources, invoices read in with unsure ones flagged, support email triage) and keeps "tested against real examples" from the original config.
- Case studies: facts unchanged; dropped "lightning fast" / "deeply optimized"; added summaries, a true "where the LLM did work" note, stack lists and typographic "plinth diagrams" (sources/sides standing on one PostgreSQL schema).
- Process (Talk → Plan → Build → Support) without durations, prices or guarantees.
- Testimonials kept verbatim. Removed the old unsupported stats ("2+ years", "100% remote", "∞").
- Footer tagline replaced ("scalable … you can depend on" was unsupported); colophon explains the fitting.

## Packages added
None. Uses the preinstalled `gsap` (ScrollTrigger, SplitText) and `@gsap/react`. `motion` and `lenis` are unused.

## Known issues / for the client
- Process copy ("write down … what it costs", "for as long as you want us around") and the about line about visiting nearby clients are reasonable but unconfirmed commitments; check them.
- Testimonials (named people, metrics) are kept verbatim per brief; confirm they are real and approved before launch.
- The services lens and hero cursor effect rely on per-frame `font-variation-settings` changes on very large text; smooth on desktop, untested on low-end Android.
- The live measure readout under the hero is a craft detail; a non-technical visitor may ignore it.
