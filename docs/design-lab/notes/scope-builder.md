# scope-builder — "Start with the problem"

Branch: design/cand-scope-builder · worktree: D:\Start-up 3\agency\.worktrees\scope-builder\web

## Concept
The hero is the product: a three-question scoper (what you're building, where you're starting, what worries you)
that live-writes a "Draft scope" sheet: ordered phases with a deliverable per phase, a first milestone, answers to
each worry tied to the real case studies, a likely stack, and the questions Plinth would ask. No prices, no dates
(the sheet says so and why). The draft leaves the page as a prefilled email, plain text, a shareable link
(?need=web,ai&start=idea&worry=security) or print/PDF. The rest of the page reads the same state: Services rows have
"Add to draft" toggles and show the first milestone for your stage; case studies mark overlaps with your answers;
testimonials re-sort by closeness to your draft; the contact block repeats your current draft.

## Palette
ground #F1F1EE · paper #FFFFFF · ink #141414 · graphite #55574F (muted text, 6.5:1 on ground) ·
highlighter #FFE14D (+ pale #FFF4BA for the milestone) · flag red #C8361D (worries only). Rules #D8D8D2 / #E8E8E3.

## Type
Funnel Display (headings) + Funnel Sans (UI/body) via next/font/google; Commit Mono (local woff2, OFL) only for
data: deliverable tags, stack names, step numbers, the draft date.

## Signature
"Tracked changes": every answer rewrites the sheet and a highlighter stroke marks exactly what changed
(word-level LCS diff on the title and milestone; new phases, worries, questions and stack items get the mark), then
fades. Legend on the sheet explains it. Reduced motion: the mark stays static until the next change.

## Motion
- Load: the sheet "writes itself" (staggered clip-path wipe, CSS, ~1.8s) — the one authored moment.
- Interaction: Motion height/opacity enter-exit for phases, worries, questions; segmented-control pill slides
  (layoutId, bounce 0); testimonials reorder with layout="position". MotionConfig reducedMotion="user".
- No scroll-triggered reveals anywhere; no smooth-scroll hijack.

## Structure
Nav (with live "Your draft · N steps") → Scoper hero (sticky controls + sheet; phone gets a fixed "View draft"
bar) → Services as a 4-row table incl. "When we'd talk you out of it" → Work: two case studies filed in the
draft's fields + HTML flow diagrams built only from the case text → What happens after you send it (4 steps) →
What clients said (verbatim, sorted by relevance) → Studio (plinth elevation drawing: schema / sign-in / APIs
under "Your product") → Contact (ink band, email draft, form, copy address) → Footer.
Rules engine: web/lib/scope.ts; all copy incl. scoper rules in web/lib/site.config.json (scoper, process, about,
hero added; services/work tightened; unsupported stats dropped).

## Packages added
None (motion already installed). Commit Mono woff2 copied to web/app/fonts/.

## Verify (last run)
build ok · consoleErrors [] · notes [] (no mobile overflow, nothing hidden under reduced motion) ·
desktop 9 chunks / 7010px · mobile 19 chunks.

## Known issues / for the client to confirm
- Process step 3 and the section lede ("written scope with an estimate", "price and dates agreed at step three,
  for the first milestone only") describe a process I inferred; confirm or edit in site.config.json → process.
- Testimonials kept verbatim as instructed, but their figures (half the time, 6 weeks, 20+ hours) are the
  client's own unverified claims.
- No case-study screenshots exist; diagrams are simplified from the prose. Live/demo links are null, so hidden.
- Stack suggestions are generic starting points (labelled as such), not past-project claims.
- The highlighter + layout motion only show on interaction; static screenshots only show the load write-in.
- Google Form can't be prefilled without entry IDs; email carries the draft instead.
- Lead testimonial card has some empty space at 1440; mailto bodies (~1.2k chars) may be truncated by a few
  mail clients; impeccable/taste-skill checker scripts were not run (RAM rule).
- gsap and lenis remain in package.json from the base commit but are unused.

## Refinement
Commit 9f8cb29 on design/cand-scope-builder ("scope-builder: refine — jury fixes"). 3 verify runs. Run 2 used a temporary
default of the "orders" preset so the AI row could be checked; run 3 is the real default (web / idea).
Final report.json: build ok · consoleErrors [] · notes [] · desktop 10 chunks / 7060px · mobile 19 chunks.

### Changed
- **Visual voice.** Funnel Display dropped. Newsreader (Google, opsz, unused elsewhere in the lab) now sets everything
  Plinth "writes": H1/H2, the draft sheet's body, quotes, step numerals. Funnel Sans sets the tool (labels, controls,
  body copy). Commit Mono is only for data: date, revision number, stack names, extracted AI fields.
  The sheet is now a ruled document, with no soft shadow and no 16px radius: a 2px square-cornered paper edge, a
  title block (Draft scope · Revision N · date) over a 2px ink rule, margin labels, a phase table with "Step / You get"
  headers, deliverables with empty checkboxes, an ink-ruled milestone box, questions on dotted answer lines, an
  italic footnote and a closing double rule. The same language runs through the page: services as a ruled schedule
  whose rows in your draft sit on paper, process as numbered ruled lines, quotes between column rules, case diagrams
  on paper panels. Ground is darker (#E9E9E4) so the white paper reads without shadow. Radius scale: 6px controls,
  2px paper.
- **Template broken.** Services and client notes use a stacked head (H2 over the lede). Process puts the heading in the
  margin with the steps as ruled rows. Work keeps the split head, and it is the only section that does.
- **Yellow = changed or matches your draft, nothing else.** Milestone box, step-2 marker, "Your product" block, selected
  tiles/ticks, service rows, "Ships first", nav dot, phone-bar button and contact CTA are no longer yellow.
  The highlighter plays once on load (1.6s, 4.4s fade) over the title and the milestone. It shows in the 2200ms and
  4000ms frames. Under reduced motion it is a static mark for ~4s.
- **Sizes.** Hero hints, tags, deliverables, legend, date, stack items, case nodes and footer are all ≥14px. Chips are 44px.
- **Buyer.**
  - H1 is "Custom software and AI features for Alberta businesses.", full width on one line at 1440. The tool heading
    is "Answer three questions. See what we'd build first." The old line is not used: it is in the
    "Tell us what you're building" family.
  - Three presets ("We retype orders from email" → AI+data, idea, accuracy; "Our crew needs an app" → mobile+web,
    idea; "I have a product idea" → web, idea) sit above the tiles as aria-pressed buttons. The matching preset
    shows as pressed, so on load that is "I have a product idea".
  - The sheet has one primary "Email this draft", a "More" disclosure (copy text / copy link / print-PDF) and the form
    as a text link.
  - `SendDraft` keeps mailto as the default. On click it also copies the draft and opens a fallback panel: the
    address, Copy address, Copy the draft if the clipboard failed, the project form, and Close. It is used in the
    hero, the sheet and the contact band.
  - Desktop CTA is in the sticky tool column, inside the fold.
- **Truth.**
  - The DSA tracker's needs are now web+data. A new "AI in it" row says "One LLM step inside the data pipeline: it
    refines the search queries."
  - The process is reworded as "how a project usually starts": no written estimate and no price-at-step-3 policy.
  - The accuracy answer now starts "We'd set it up so…".
  - notDecided no longer promises anything "in writing".
  - Testimonials are verbatim at equal size (21px serif), attribution directly under each quote, no lead card, no
    initials circle.
  - Work leads with E-Commerce, has a "Relevant if…" line per case, and puts one "The hard part" paragraph in the
    left column (verbatim prose sentence). The repeated prose paragraphs are cut; their facts remain in the
    description, diagram and meta.
  - Section heads: "Past builds, filed like your draft.", "Client notes, closest to your draft first.",
    "The parts under the screens get designed first."
  - The "A plinth is the block…" paragraph is deleted. The brand idea survives only as the elevation drawing.
- **AI proof (2 steals: node-canvas + instrument).** When AI is in the draft, a row "The AI part, worked through"
  appears. It shows a made-up order email (labelled as made up), the fields read out of it in mono, a date field
  flagged "not sure" in red pen, and a line saying it is flagged for a person before saving. Below that is "How much
  it does on its own": Answers / Drafts / Acts, each saying where a person checks, with "We'd start here" on Drafts.
  AI need relabelled "AI feature". The AI service copy names real chores. The AI stack now ends in "Review queue for
  unsure cases".
- **Mobile.** The hero CTA is hidden below 960px, so the sheet's own send button comes after the draft, with the
  send note under it. The controls get 72px of bottom padding for the fixed bar, whose button is now paper, not
  yellow. On phones the elevation labels are ≥14px and the side notes render as a list under the drawing. The
  menu moves focus in on open and back to the button on close.
- **Hygiene.**
  - Added `app/icon.svg` (the mark) and `app/opengraph-image.tsx` (a draft sheet with the offer, highlighter on
    "AI features").
  - Removed the dead `meta.ogImage`, `app/favicon.ico` and the 5 boilerplate SVGs (`public/` is now empty).
  - Uninstalled gsap, @gsap/react, lenis and @vercel/analytics. None was imported.
  - Section copy moved into `site.config.json` → `sections`.

### Deliberately not changed
- The rules engine, URL state, tracked-changes diff, aria-live and native inputs are untouched. Only `ai` and
  `matchPreset` were added.
- The elevation drawing is kept (refinement preserves), even though the craft juror counts "stack on a slab" as
  a lab-wide tell.
- The worries chips keep the red pen. Testimonials stay `show: true` because the client must decide.
- The "What we'd ask you" list is not collapsed on mobile, so the default hero is still ~3.5 phone screens and the
  AI preset makes it ~5.
- The default draft stays web / idea and is not switched to the AI preset: the main offer is custom software.

### Client must confirm
- The testimonials (Marcus Holt / Fynlo, Priya Nair / Stackform, Jordan Ellis / Circula): real and approved? Links?
- A domain email instead of devcodes2206@gmail.com, which shows in the contact band and footer.
- Process wording: the 24-hour reply is theirs. "Talk through the first milestone" and "typically the first
  milestone is built and in your hands before later phases are planned" should be checked.
- That AI features would be built with a person checking unsure cases. It is now stated in the services and the
  draft as the way Plinth builds.
- The "founder-led engineering studio" line, and a founder name and photo if they want one.
