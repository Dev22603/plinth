# source-view — "View source"

Branch: `design/cand-source-view` · worktree `D:\Start-up 3\agency\.worktrees\source-view\web`

## Concept
Plinth's pitch is "We build software carefully, and we show our work." The page proves it literally: every
section sits under a file tab (its real path) with a Page / Source switch, and Source shows the actual file that
drew it, read from disk at build time and highlighted with a custom light syntax palette. The files' own
`// why:` comments are lifted out into yellow margin notes (code-review style), with line numbers that match the
file. Default view is a plain, persuasive page for a non-technical founder; the code is the reward for the curious.

## Signature
1. **Page ⇄ Source switch** on every section (plus a global one in the nav). Source is fetched lazily from a
   static `/source.json` built by a route handler (shiki at build time, zero highlighter JS in the browser).
   The reader's scroll position is kept when sections change height.
2. **Hero builds from a real diff**: the hero pane shows the actual `"hero"` block of `lib/site.config.json`
   with its real line numbers and a computed unified-diff hunk header (`+6 −0`, true against `main`). On load
   the patch "applies" line by line (CSS only) and each headline element arrives as its line lands. Hovering a
   diff line outlines what it draws and vice versa (CSS `:has()`, no JS).
3. **"Code your next developer won't resent."** (the client's own line) — a mid-page section that shows the
   real `SourceSection.tsx` with its margin notes in the default view, so the signature is visible without
   flipping anything.

Other in-world devices that carry persuasion: services as red/green before-and-after diffs of a real chore;
case studies as ticked task lists (every item from the write-up) with system diagrams that only name parts the
write-ups name; process as a commit-graph line (true sequence, drawn once); testimonials as a review thread;
contact as an empty `new-project.md` buffer that opens a prefilled email; footer as an editor status bar;
`/llms.txt` generated from the same JSON.

## Palette (light editor, custom syntax)
- paper `#F1F2EE` · surface `#FCFCFA` · chrome `#E8E9E3` · ink `#15171A` · rule `#D6D8D1`
- highlighter / human colour `#FFD23F` (notes, selection, main button, logo slab, contact band)
- syntax: keyword/deletion `#B4232A`, string/addition `#0B7558`, tag `#2347A6`, attribute `#8A5300`,
  comment `#6B7078` (Commit Mono italic axis)

## Type
- Radio Canada Big (display) + Radio Canada (body) — humanist sans drawn for CBC/Radio-Canada, a quiet local nod.
- Commit Mono VF (OFL, self-hosted in `app/fonts`) for code, paths and line numbers only.

## Motion
One orchestrated load (the patch applying → words arrive with blur-in → highlighter sweeps "show our work.");
one scroll moment (process line draws once, nodes pop in order; nothing hidden); source panes open with a
clip reveal; hover: diff strike-through on services, button lift/press, :has() source linking. All off under
reduced motion.

## Packages added
- `shiki@4.6.0` (server/build only; `serverExternalPackages`)

## Content changes (site.config.json)
Added `hero`, `process`, `craft`, `about`, contact `heading`/`prompt`, per-service `today`/`after`, per-case
`stack`/`steps`/`takeaway`. Removed "lightning fast", "deeply optimized", "scalable … depend on". Testimonials
verbatim. No prices, stats or new claims.

## Known issues / to confirm with the client
- Process steps (call → plan → build → test → launch) and "you talk to the engineer who writes the code" are
  written from the brief's "founder-engineer led"; confirm they match how Plinth actually works.
- Testimonials are kept verbatim per the brief, but research flagged they may not be real; confirm before launch.
- No OG image (`/og-image.png` is referenced in config but doesn't exist).
- The Source view itself (per-section and global) is never captured by verify.mjs; it was checked by
  inspecting the built `/source.json` (20 files, 166 KB raw, notes parsed onto the right lines), not by a
  screenshot. Scroll-anchoring on flip is untested in a real browser.
- Two Page/Source switches sit close together at the top (nav "All sections" + the hero's own tab).
- Alberta map is a simplified outline plotted from ~14 border points.

## Last report.json (verify run 2)
build ok · 0 console errors · no mobile overflow · no text hidden under reduced motion · 12 desktop chunks
(9173px) · 19 mobile chunks.
