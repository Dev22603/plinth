# Plinth design lab (Nov 26–28, 2026)

Record of the session that produced the `ui-v3-*` branches: what was done, every branch and what it is, scores, and
open questions. Everything under `docs/design-lab/` was copied from the session's scratchpad so it persists.

## What was done
1. Research (3 agents): motion/visual libraries (`research/motion-stack.md`), reference sites + AI-slop blacklist +
   conversion notes (`research/references-and-slop.md`), fonts + copy positioning (`research/type-and-copy.md`).
2. Skills installed globally: impeccable, GSAP official skills (core/react/scrolltrigger/timeline/plugins/utils),
   design-taste-frontend (Taste), awwwards-animations, ui-ux-pro-max, copywriting, threejs-fundamentals.
3. `design/base` = `ui-v2` + an honest "AI Features & Agents" service + gsap, @gsap/react, lenis.
   14 builder agents each built a different direction on `design/cand-<name>` (brief: `BRIEF.md`, directions:
   `DIRECTIONS.md`), verified through a RAM-limited queued tool (`tools/verify.mjs`, `tools/lineup.mjs`).
4. Critics (`CRITIC.md`) wrote deep critiques for 3 candidates; 3 jurors (`JURY.md`: slop / buyer / craft) scored all 14
   (`critiques/jury-*.md`).
5. 5 refiner agents fixed the finalists (`REFINE.md`); a final audit (`critiques/final-audit.md`) passed all; transit got
   3 small copy fixes.

## Branches
| Branch | What it is | Status |
|---|---|---|
| `main` | Original site ("works", Mar 2) | keep |
| `dev` | 4 commits ahead of main; this docs folder lives here | keep |
| `ui-v2` | Neo-brutalist pink/yellow/teal site the owner loves | keep (baseline) |
| `ui-v1` | First UI attempt (was 790d119) | deleted locally; `origin/ui-v1` still exists |
| `ui-v3-blueprint` | FINAL. Engineering drawing set; self-drawing section A–A hero. Barlow Condensed/Barlow/B612 Mono. Jury 7.8 | deliverable |
| `ui-v3-transit` | FINAL. Transit map; 4 service lines, interchanges = shared parts. Switzer. Jury 7.15 | deliverable |
| `ui-v3-scope-builder` | FINAL. Hero is a 3-question scoper producing an emailable draft scope. Newsreader + Funnel Sans. Jury 7.0 | deliverable |
| `ui-v3-riso` | FINAL. Two-ink risograph print, multiply overprint; closest to v2 energy. Mattone/Apfel Grotezk. Jury 6.95 | deliverable |
| `ui-v3-instrument` | FINAL. Studio hardware: service dial, AI switch, autonomy fader. Archivo/Atkinson/Doto. Jury 6.9 | deliverable |
| `design/base` | Common start of all candidates | delete last |
| `design/cand-workshop` | Direct evolution of v2: matter-js stack-block hero (6.05) | keep if wanting a v2-like option |
| `design/cand-node-canvas` | Page as node-editor canvas; LLM order-email demo (6.7, just missed top 5) | idea source |
| `design/cand-kinetic-type` | Width-axis fitted headline, `lib/fit.ts` (6.6) | idea source |
| `design/cand-museum` | R3F gallery with wall labels (6.55) | optional |
| `design/cand-one-bit` | 1-bit dithered three.js plinth + offline ray-cast stills (6.2) | optional |
| `design/cand-source-view` | Page/Source toggle, real build-time source, services as diffs (6.05) | idea source |
| `design/cand-prairie` | Scroll-driven dawn-to-night sky, grain elevators (5.95) | optional |
| `design/cand-concrete` | WebGL sunlight shaft casting DOM letter shadows (~5.3) | optional |
| `design/cand-exploded-stack` | Pinned isometric exploded stack (~5.3) | optional |

The five `design/cand-<finalist>` duplicates were deleted (identical to their `ui-v3-*` twins). Each branch's own
notes (palette, fonts, signature, packages, weaknesses, refinement) are in `notes/<name>.md`.

## Jury scores (slop / buyer / craft → combined)
blueprint 7/7/9 → 7.8 · transit 8/4.5/8.5 → 7.15 · scope-builder 5.5/8.5/7 → 7.0 · riso 7.5/5/8 → 6.95 ·
instrument 5.5/7.5/7.5 → 6.9 · node-canvas 7/8/5.5 → 6.7 · kinetic-type 5.5/6.5/7.5 → 6.6 · museum 6.5/6/7 → 6.55 ·
one-bit 7.5/4.5/6.5 → 6.2 · workshop, source-view ≈ 6.05 · prairie 6.5/6/5.5 → 5.95 · concrete, exploded-stack ≈ 5.3.

## Open questions for the owner (no design can fix these)
- The 3 testimonials (Marcus Holt/Fynlo, Priya Nair/Stackform, Jordan Ellis/Circula) have no links and read as
  fabricated to every critic. Verify and link them, or set `testimonials.show` to false.
- Contact email is a gmail address (`devcodes2206@gmail.com`); a plinth.agency address would be more credible.
  `meta.url` assumes https://plinth.agency.
- Process-step wording and "a person checks unsure AI output" must match how the studio actually works.
- No founder name/photo anywhere; none was invented.
- No real project screenshots exist, so case studies use diagrams.

## Cross-cutting lessons
- 9 of 14 candidates converged on the "…stand(s) on" headline pun because the research copy suggested it; finalists use plain
  offer headlines instead.
- Ideas worth borrowing across designs: node-canvas AI demo (`sure:false` → a person), instrument's Answers/Drafts/Acts
  fader, source-view's services as today→after diffs, scope-builder's "When we'd talk you out of it", kinetic-type's `lib/fit.ts`.

## Tooling notes
- Machine had ~16 GB RAM nearly full: builds ran through `tools/verify.mjs` (2-slot queue, build → `next start` → Playwright
  captures at 1440 and 390, reduced-motion pass, contact sheets). Needs `playwright` installed beside it.
- Skills were installed with `npx skills add … -g -y`.
