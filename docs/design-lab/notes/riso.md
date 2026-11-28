# riso — "Risograph print shop"

Worktree: D:\Start-up 3\agency\.worktrees\riso\web · branch design/cand-riso

## Concept
The whole page is a two-ink riso print: every coloured thing is either the Fluorescent Pink drum, the Blue drum,
or the two multiplied together (a deep royal blue that is also the body-text ink). Overprint is used as meaning:
in the case-study drawings, the place where the inks overlap is where the systems join (three sources inside one
tracker; storefront and admin sharing auth, roles and one schema). The brand idea is literal: the headline
"Software & AI, built to stand on." stands on a pink plinth (halftone top face + flood front face).

## Palette (real Riso inks)
- Paper        #F7F6F1 (+ faint fibre texture, public/riso/paper.png)
- Riso Fluorescent Pink #FF48B0
- Riso Blue    #0078BF
- Deep / text  #001F7A  (pink x blue overprint = #002284, held slightly darker so it passes AA on the pink flood)
- Deep-2       #33479A  (secondary text, paper grounds only)
True multiply: `mix-blend-mode: multiply` on the pink drum layer for display type, figures, map, contact flood.

## Type (all OFL, all Collletttivo, self-hosted via next/font/local)
- Mattone Black (Nunzio Mazzaferro) — display, ink treatment
- Apfel Grotezk Regular/Mittel/Fett — body and UI, always crisp (no texture on paragraphs)
- Necto Mono — only data: stack tags, colophon, map distance, "You get" labels

## Signature
Two-drum hero headline: Blue key layer + Pink layer multiplied on top, a hair out of register, with an ink-grain
mask (stencil mottling + dropouts, generated tileable PNG). Load = the print run: Blue pass wipes down the sheet,
then the Pink pass lands out of register and settles into near-register; the plinth flood prints with the pink
pass. On fine pointers the cursor turns the "registration knob" (Pink drum follows the cursor, spring-lerped).

## Motion (all of it)
- Hero load (CSS keyframes, runs before hydration): pass / settle / show.
- Hero cursor misregistration (rAF lerp, only while moving; pointer:fine; off under reduced motion).
- Hover on a service row or case-study drawing pulls the pink drum into register.
- Contact flood prints when scrolled into view: pink pass, then blue pass multiplies over it (IntersectionObserver,
  pending state is only set by JS when the section starts off-screen; reduced motion = static).
Nothing else moves. No scroll-jacking, no fade-up-on-every-section.

## Sections
Nav (sticky, mobile full-screen sheet) · Hero · What we build (4 services, AI with a "how we test it" highlight) ·
Things we've built (2 case studies with overprint diagrams, facts unchanged) · Proof before press (5-step process on
a pink flood, "Signed off" stamp on the Proof step) · What clients say (3 testimonials verbatim) · Why it's called
Plinth (+ halftone map of Alberta with Edmonton/Red Deer) · Contact (both drums, full flood, knocked-out headline
with misregistration fringes) · Footer with a true colophon (inks, typefaces, built where).

## Content changes
- Dropped unsupported stats (2+ years, 100%, infinity). No invented clients, numbers, prices.
- Added to site.config.json: meta.title, hero, services[].note (AI), work[].stack, process, about, testimonials.heading,
  contact.heading/body/cta, colophon. data.ts exports them (processData, not `process`).
- Response promise used verbatim from config everywhere: "We'll get back to you within 24 hours."

## Packages added
None. (Textures generated offline with Python/numpy; fonts copied from the lab downloads.)

## Known issues / honest weaknesses
- Testimonials are the client's verbatim quotes; their names read like the default AI cast (can't change: brief).
- Diagram labels in the case-study SVGs scale down on phones (~10–12px for the smallest).
- Process steps say "a written scope and quote" and "walk your team through it": process descriptions, not
  verified policies; the client should confirm.
- Alberta map's west border is an approximation of the Continental Divide.
- Mattone's curly quote renders as two slanted bars (used as a graphic quote mark).

## Verify
3 verify runs. Last report.json: build ok, consoleErrors [], notes [] (no mobile overflow, no text hidden under
reduced motion), desktop 11 chunks / 8468px, mobile 14 chunks.
After the last run, one CSS-only spacing fix was committed without a re-shoot: more room above the quotes on
narrow screens, because the lead quote mark touched the "What clients say" heading at 390px.

## Refinement

Refined against the three jury files and REFINE.md. World, palette, type and the signature (two-drum hero headline
with the live print run and the cursor "registration knob") are unchanged. 2 verify runs; last report.json:
build ok, consoleErrors [], notes [] (no mobile overflow, nothing hidden under reduced motion), desktop 10 chunks /
7674px, mobile 18 chunks. The impeccable detector (`detect --changed`) returned no findings.

### A. Truth & copy
- H1 is now the plain offer: "Software & AI / for Alberta / businesses." (no "stand on" pun). The hero intro now
  sits on paper ("Plinth is a small, engineer-led studio in Red Deer and Edmonton…"). The pink plinth holds only
  short labels (the four services) and the CTAs: "Start a project" plus an "Email us" button. The raw gmail address
  is gone from the hero and stays in contact/footer. The mobile menu also uses "Email us".
- Section headings rewritten in the print-shop voice: Jobs we take on / Off the press / Proof before press (kept) /
  In their words / Base layer first / Send us the rough draft. No lab-stock headings remain.
- The "A plinth is the block a sculpture stands on" paragraph is deleted. About now says what only Plinth can say:
  under both builds sits the same unseen work (sign-in and roles that keep admin away from customers; one schema
  that keeps three practice sites in step), so they design that layer before the screens. The brand idea appears
  once, in that heading.
- Work leads with E-Commerce, and each case has a "Relevant if…" line. The DSA tracker's LLM step is named only as
  "LLM query refinement" / "queries refined by an LLM" inside the dataset pipeline, never as an AI build.
- Testimonials are verbatim at equal weight: three columns at 19–22px, attribution directly under each, no
  highlights. They are no longer the biggest type on the page.
- Process has no new commitments: "A written scope and quote" became "A plan for the first version", Scope is now
  decided "together", and "walk your team through" became "show your team how it works". The 24-hour reply stays.
- Services: the fluffy sub-headings are dropped ("AI that does a real job" and the others). Each plate now has
  two concrete "For example" chores, and the inherited "code your next developer won't resent" line is rewritten.
- Footer tagline replaced. The dead `meta.ogImage` is removed.

### B. Jury fixes
- Buyer: the case figures are redrawn as real flows in HTML ink blocks. E-commerce: Storefront (pink) and Admin
  (blue) stand on "JWT sign-in, then a role check" and "One PostgreSQL schema" (both inks). DSA: LeetCode /
  GeeksforGeeks / Code360 (blue) feed "One relational schema" (both inks), which feeds the tracker (pink); a problem
  dataset block (search APIs, LLM-refined queries, company tags) feeds the same schema. Each figure has a legend
  ("Both inks: shared by both"). On desktop the figures stay sticky beside the case text.
- Slop: services are now four print plates (Riso Blue / Fluorescent Pink / Blue 30% screen / Pink + Blue). Each
  shows a small drawing of the product shape: admin screen, phone, three sources into a table, and an email
  overprinting a record. The AI plate is the overprint. Section headers are stacked (H2, then lede), replacing the
  heading-left/lede-right skeleton. Process steps sit on paper slips on the pink flood, so running text is no
  longer set on fluorescent pink. Mattone's "//" quote glyph is replaced by a drawn two-ink "66" mark with an exact
  overprint (an SVG clipPath intersection).
- Craft: Mattone is now used only for H1/H2 (plus the wordmark and the process numerals). Plate, case, slip and
  ticket titles are in Apfel Grotezk Fett at 24–34px. Section padding is capped at clamp(64px, 8vw, 112px). The
  ink-grain mask is off for section H2s below 860px (where they drop under 48px), for the nav wordmark and for the
  footer wordmark below 960px, and finer (180px) on the mobile hero. Live `mix-blend-mode: multiply` now appears
  only in the hero H1 and the contact flood. Section H2s, the logo, figures, process, map and quote marks use a
  baked overprint (pink and blue copies underneath, overprint colour #002284 on top, or exact clip-path overlaps).
  Figure and map labels are HTML at 13px or larger. There is no white text on Fluorescent Pink anywhere; small
  labels on blue use #fff (4.7:1). Focus outlines on the pink slab are deep blue, not Riso Blue.

### C. AI proof (2 steals: node-canvas's order email with sure:false → person, source-view's today → after)
- A printed "Job ticket: Order emails into orders" sits under the plates. The pink header band is flagged
  EXAMPLE. Below it: Today / With an AI step. Then an In / Out / Check table with two emails: one sure (fields
  filled, `sure true`, stamped FILED) and one unsure ("bump it up a bit" → `quantity ?`, `sure false`, stamped TO A
  PERSON, "the order waits for a person, who checks with Kim"). The footer carries the test-on-real-examples note
  and "Example written for this page, not client data." On mobile the table stacks with column labels.

### D. Hygiene
- `app/icon.svg`: the Mattone "P" from the wordmark (glyph outline extracted with fontTools), printed blue + pink
  with an exact overprint. The default `favicon.ico` is deleted.
- `app/opengraph-image.tsx`: next/og card with paper, the H1 in Mattone (the two-ink look baked as layered copies),
  and a pink plinth carrying the four services. It is prerendered at build. WOFF copies of Mattone and Apfel Fett
  were added to app/fonts because satori can't read WOFF2.
- Uninstalled unused packages: gsap, @gsap/react, lenis, motion, @vercel/analytics (grep found no imports).
  `public/` had no boilerplate SVGs. Visible focus and reduced motion still hold: verify reports no hidden text, and
  the hero/contact animations sit behind `prefers-reduced-motion: no-preference`.

### Deliberately not done
- No "When we'd talk you out of it" lines and no autonomy levels: the brief allows at most 2 steals.
- No founder name, photo, pricing line, FAQ or AI data-handling copy: the client would have to supply all of these.
- I kept the process numerals in Mattone. They encode a real sequence and are display, not headings.
- The repo's CLAUDE.md still mentions motion and @vercel/analytics (stale and outside the site); I left it alone.
- Ink-grain specks remain behind the small labels in the figure blocks (coarser screen, 520px). This is a
  deliberate print texture, and the labels pass contrast on the flat ink.

### Client must confirm
- The testimonials (Fynlo, Stackform, Circula): real people and companies, with links if possible.
- Process: "A first call to talk it through", "A plan for the first version", "Your sign-off before code" and "show
  your team how it works" describe a typical project. Confirm this is how they actually run.
- AI note: "we test it on real examples from your work and agree with you where a person checks its output".
- A studio email on the plinth.agency domain to replace devcodes2206@gmail.com.
