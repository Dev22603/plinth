# blueprint — "Drafting table"

Branch: design/cand-blueprint · worktree: D:\Start-up 3\agency\.worktrees\blueprint\web

## Concept
The page is a drawing set for Plinth. Each section is a numbered sheet (01–08) with a zone-marked border or a
sheet strip. The hero is "Section A–A, a typical Plinth build": a plinth drawn in section whose courses ARE the
layers Plinth builds (data footing fed by pipelines and holding your docs, logic course with the AI service,
auth/roles cap drawn solid like a membrane, web + Flutter screens standing on top). Case studies are cyanotype
"as-built" sheets; the process is a revision table (A–E); the studio is a real site plan; contact is the last sheet.

## Palette (6)
- film #EEF1EF (page ground, drafting film)
- ink #15202B (technical-pen ink: text, outlines)
- line #1D4F91 (Prussian blue pencil: dimensions, annotations, links)
- construct #9FC9E3 (non-photo blue: construction grid only)
- red #C8361F (redline: the one primary action, hover markup, focus ring)
- print #133A66 (cyanotype ground for as-built sheets + closing sheet; print-ink #E4EEF7, print-2 #A9C6E3)

## Type
- Barlow Condensed 500/600 — display (DIN 1451 lineage: title-block and signage lettering)
- Barlow 400/500/600 — body and UI
- B612 Mono 400/700 — annotation only (labels, dimensions, title-block data); designed for Airbus cockpit displays
All via next/font/google.

## Signature
Self-drawing hero section drawing (GSAP DrawSVG): construction lines → ground → plinth courses → screens →
pipelines → poché/hatching (concrete, 45°, earth, solid membrane) → hidden lines → dimension chain → labels →
callouts. Callouts 1–4 are the four services; hover/focus redlines the part, shows the service heading, and
links to Detail n on sheet 02 (`.det:target` highlights it). Title block carries real data: studio, drawing title,
scale NTS, sheet 01 of 08 (computed from the sheet list), for, site, issued = build date.

Information the drawings encode (all true to the config):
- Hero: layers (screens / auth·roles / logic·AI / data), "web + mobile, one backend", pipelines in from forms,
  sheets, APIs, AI service reading your docs, PostgreSQL footing.
- Details 1–4: one Dart codebase → iOS + Android; Next.js → API (JWT·RBAC) → PostgreSQL; forms/sheets/APIs →
  clean → table on a schedule; docs → LLM → structured fields, tested on real cases.
- DSA sheet: LeetCode/GFG/Code360 → LLM refines query → search APIs; extension → company tags; PostgreSQL → Next.js
  app with infinite scroll + modals. Hover a part → note + the matching prose paragraph lights up.
- E-commerce sheet: storefront/admin through a JWT wall (door swings), admin through a second role-check wall,
  ER schema users/addresses/carts/orders/products with crow's feet.
- Site plan: Red Deer and Edmonton placed from real lat/long at 1.6 units/km on Hwy 2, ≈150 km dimension,
  true scale bar, north arrow, remote clients "off sheet".

## Motion
- Hero: one ~2.6 s GSAP timeline (DrawSVG + opacity), starts blank via a `.js` class set before paint, 3.5 s CSS
  failsafe reveal if JS never runs.
- Case sheets: redraw once when scrolled into view (ScrollTrigger, once).
- Testimonials: red-pencil underline under the client's own phrase draws once in view (CSS background-size).
- Everything else is hover/focus only (redline colour changes). No fade-ups, no smooth-scroll library.
- prefers-reduced-motion: drawings render complete, no timelines, smooth scroll off.

## Packages added
None (gsap, @gsap/react already installed; uses DrawSVGPlugin + ScrollTrigger from gsap).

## Copy changes
New fields in site.config.json: meta.title, hero{}, drawing{}, servicesIntro, workIntro, process{}, studio{},
contact.heading/body/formLabel/formHint, footer.colophon, testimonials.heading + per-item `highlight` (substring
of the verbatim quote), per-service callout/stack, per-case project/drawingTitle/stack/parts. Case-study prose and
testimonials kept verbatim (two case-study sentences had Title Case nouns lower-cased). Dropped the unsupported
stats from the old site. Services rewritten plainly.

## Known issues
- Hero drawing labels (dimension chain text) are hidden under 700px; mobile relies on the numbered key instead.
- Case drawings on phones are a sideways-panning sheet (min-width 620px) rather than a re-composed portrait drawing.
- Process stages (A–E) are reasonable but not client-confirmed; no durations given on purpose.
- "Typical parts" in service rows (e.g. "Scheduled jobs", "Reports") are generic descriptions, not client facts.
- No OG image (meta.ogImage points to /og-image.png, which does not exist in /public).
- Site-plan overflow clip (highway ran into the drawing title) was committed after the 3rd verify, so it is not in the screenshots.

Last report.json: build ok, 0 console errors, no mobile overflow, 0 text hidden under reduced motion; desktop 11 chunks (8393px), mobile 19 chunks. Commit bee6528.

## Refinement

Refined after the jury (ranked #1, 7.8). The world, the palette and the self-drawing section A–A stay. Changes:

**A. Truth & copy**
- H1 is now the plain offer in drafting voice: "Web, mobile, data and AI for Alberta businesses, drawn up before it's built."
  The "stand on" pun is gone. The brand idea survives once, in the services lede ("the same base… what stands on it").
- The lede now promises that AI is tested on the client's real examples. The hero keeps an "Email us" button; the raw
  address appears only in contact and the footer.
- Section heads take the old sheet-strip titles as a Prussian-blue reference, followed by plain words:
  "Details 1–4: apps, platforms, pipelines and AI", "As built: an online store and a practice tracker",
  "Comments received: three clients, word for word", "Revisions A–E: from first call to launch and after",
  "Site plan: Red Deer, Edmonton and off the sheet", and the close "Send us a few lines. We'll draw it up."
  No banned stock phrases remain.
- Work leads with e-commerce. Each case has a "Relevant if…" line. The DSA LLM is still described only as refining
  search queries inside the pipeline.
- Testimonials are verbatim, three equal columns at 19–22px with the attribution under each, and no highlights.
  The `highlight` fields and the red-pencil underline animation were deleted.
- Process copy no longer promises a written scope, on-device demos or open-ended support ("If you want us to, we stay on").
  The studio copy no longer claims in-person meetings. "Within 24 hours" stays.
- Footer tagline: plain offer, without "built from the data model up".

**B. Jury fixes**
- Cyanotype bands are gone. The as-built sheets are printed on the same drafting film with Prussian-blue linework and
  zone frames, ink text, and red pencil on hover or tap. Navy is reserved for the closing sheet and footer.
- Mono is cut back to annotation: title-block field labels, dimensions, drawing labels and detail refs. General notes,
  typical parts, testimonial names, "you get", the copy button, the form hint and the footer are now set in Barlow.
- The drawing gets more of the fold: the grid is 4.5/7.5 and the drawing renders about 750px wide at 1440. General
  notes are folded into the title block (a notes cell spanning two rows, Barlow 14.5px, one line each). The Scale cell
  was dropped because "Scale NTS" is already in the drawing title. The whole sheet, bottom zone band included, fits a
  1440×900 fold.
- Hero labels: d-labels are sized by CSS from `--k` (user units per px, set by a ResizeObserver), so they render at
  12.5px or larger at any width. The pipes were redrawn as three labelled feeds (FORMS / SHEETS / APIS). Callout 3
  moved to (120,338) with a vertical leader, clear of the labels. In-section labels are 12 units, and the PostgreSQL
  mask was widened. The layer label "Auth · roles" became "Sign-in".
- Drawing visibility: the `.js [data-drawing]` CSS hide, the 3.5s failsafe and the pre-paint `.js` script are removed.
  The drawing ships fully drawn in the HTML. GSAP hides and redraws it only inside the `prefers-reduced-motion:
  no-preference` branch, and only if hydration happened in the first 1000ms. A later hydration leaves the drawing
  as it is rather than resetting it.
- After the draw, callout 4 (AI) redlines once for about 2.4s and shows its note as a one-line strip in the empty
  band above the drawing. This happens only if the visitor hasn't interacted.
- Touch: on `(hover:none)` or ≤700px, the first tap on a key number or callout marks the part and opens an inline
  key-note (detail name, heading, "Read detail n" link). The second tap follows the link. Hover handlers only fire
  under `(hover:hover)`.
- Case drawings have portrait re-compositions under 700px (`DsaPortrait`, `EcomPortrait`: sources on top, schema
  below, 300-unit-wide viewBox, 11–12-unit labels). The sideways-panning container is removed. A tappable "key to
  parts" list (buttons with aria-pressed) replaces hover notes on touch screens and phones. GSAP animates only the
  visible composition, via `gsap.matchMedia` conditions.
- Site plan: the highway clip was confirmed in the shots. Labels were enlarged (11–12 units), and the scale bar moved
  up so it clears "TO CALGARY".
- Closing sheet: the title sets in two lines (smaller size, no 11ch cap). The "Sheet 08 · issue for construction"
  row was removed.
- Sheet strips between sections were deleted (SheetStrip.tsx removed). Their titles live on as the H2 references.

**C. AI proof (2 steals)**
- From node-canvas: Detail 4 is redrawn as a buyer job. An emailed order goes to the LLM, which fills the order
  record field by field (customer / items / date). A dashed "not sure" branch goes to "A person checks", which
  confirms into the record. The drawing is captioned "tested on real examples". The AI service copy is rewritten as
  today → after ("Today, someone reads each emailed order and types it in…"). General note 3: "When an AI step isn't
  sure, a person checks."
- From scope-builder: a "When we'd say skip it:" line on each of the four services.

**D. Hygiene**
- `app/icon.svg` (the brand mark on film) replaces favicon.ico.
- `app/opengraph-image.tsx` renders with next/og: film, the offer line in Barlow Condensed, the section drawing and a
  title-block strip. Fonts are local TTFs in `web/assets/og/`. The dead `meta.ogImage` was removed.
- The five create-next-app SVGs in /public were deleted.
- `npm uninstall lenis motion @vercel/analytics` (nothing imported them).
- Focus rings and reduced motion are unchanged: drawings render complete, and there are no timelines and no smooth
  scroll.

**Deliberately not done**
- No "what happens next" steps in contact (buyer suggestion). They would add process commitments the client hasn't
  made.
- No autonomy levels (Answers / Drafts / Acts), to stay within two steals.
- The detail figures on sheet 02 keep their small (7.5–10 unit) labels. They sit next to full prose, and on phones
  they scale up.
- The site-plan labels are still small on phones (about 7.5px). The facts list beside them carries the same
  information in text.
- "Typical parts" lists are still generic descriptions rather than client facts.

**Client must confirm:** the process stages A–E and their deliverables; general note 3 (a person checks low-confidence
AI output) as a standing practice; the "When we'd say skip it" advice lines; "Mountain Time" and "by video call";
the testimonials (names, companies and numbers come from the original site).
