# Jury: slop lens (juror 1 of 3)

Lens: originality and freedom from AI tells (layout templates, type defaults, palette clichés, decorative structure,
motion clichés, copy tells, convergence between candidates), and whether the boldness is earned and executed.
Evidence used: all three lineups; every candidate's filmstrip, desktop sheets 1–2, mobile sheet 1 (where it mattered)
and report.json; all 14 builder notes; the 3 existing critiques; references-and-slop.md section 2; and a grep of the
14 worktree `site.config.json` files for shared phrases (results in section 4). All 14 report.json files are clean:
build ok, 0 console errors, no mobile overflow, nothing hidden under reduced motion. Robustness doesn't separate them, so these scores don't weigh it.

## 1. Scores (best to worst)

| name | score /10 | one-line reason |
|---|---|---|
| transit | 8.0 | The signature is pure information. Interchanges mean real shared parts, case studies are stations, and colour means a service line everywhere. Almost no decoration, but the headline and section titles are stock. |
| one-bit | 7.5 | Owns an asset no one else can copy (an offline ray-caster plus a live Bayer shader of the same scene), and the world is held on every interaction. The H1 is word-for-word the lab default. |
| riso | 7.5 | The loudest page, and the only one that matches the client's energy without reusing Gumroad hexes. Overprint carries meaning. Stock section skeleton, a shared "plinth = statue base" paragraph, and paragraphs set on fluorescent pink. |
| blueprint | 7.0 | A coherent drawing set where the drawings carry real data (section A–A, title block, revision table, site plan). It falls into the navy cyanotype cliché in Work/Contact and uses too much mono. |
| node-canvas | 7.0 | The best AI proof in the lab: a live LLM node with the real prompt, the JSON it returns and a `sure:false` hand-off to a person. The grey canvas is muddy and the node-card language repeats into monotony. |
| prairie | 6.5 | The most locally ownable picture (grain elevators labelled WEB/APPS/DATA/AI) and one of only 3 heroes that avoid the pun. Gradient skies, an empty full-screen interlude and a starfield contact pull it toward stock illustration. |
| museum | 6.5 | The R3F gallery, floor-plan rooms and reserved plinth form a real concept. After the walk it reverts to an editorial template: serif/italic labels on off-white, giant city names, an FAQ accordion. |
| source-view | 6.0 | Page/Source toggle and services-as-diffs are excellent ideas. The hero is an AI template: highlighter swash on the last phrase, blur-in words, a small code card at right. The skin is the same light-IDE look as scope-builder. |
| instrument | 5.5 | A charming working device and the best AI-autonomy control (Answers/Drafts/Acts). But TE/Braun orange-on-warm-grey is now a default in its own right, the device is a card in a split hero, and below it is a generic light agency page. |
| scope-builder | 5.5 | The best conversion idea, in a stock light-SaaS skin: the Funnel superfamily (no contrast), white rounded cards on grey, mono tags, yellow marker, an H2-left/lede-right template on every section. |
| kinetic-type | 5.5 | The weight-to-base hero is ownable. Everything around it is the 2024 "studio" template: flat forest/pink fields, a giant "Red Deer / Edmonton", a giant footer wordmark, a specimen readout as cosplay, and the default headline. |
| concrete | 5.0 | The DOM-cast shadow in a sun shaft is a genuinely new moment, spent on the default headline. The mid-page is taupe-on-taupe with a Literata serif, italic serif quotes, wide-tracked caps labels and a ghost footer wordmark, which is "quiet luxury" AI. |
| workshop | 5.0 | Well crafted, but the tells a design-literate founder spots first are all here: exact Gumroad hexes, Bricolage, a falling pile of tech-keyword blocks (L15 in a costume) and a giant footer wordmark. |
| exploded-stack | 4.0 | An isometric layer stack beside a left-aligned H1 is the most generic "platform" hero in SaaS. Its headline duplicates workshop's "built from the data up", in a navy/red/Hubot Sans skin you've seen before. |

## 2. Top 5

### 1. transit (8.0)
**Why it should ship:** It is the only candidate whose signature can't be decoration, because every mark on the map is a claim:
- All four lines share Discovery and Design, split for the build, and rejoin for Launch and Support.
- An interchange means two services really share a part (AI and web share "Your database").
- Past projects are black stations on the lines they used.
- Flutter honestly has no project station.

Colour brings back the client's colourful energy, and here every colour has a job: the M/W/A/D line bullets run from the hero lede through the services, case studies and testimonials. The signage panels (black bar, arrow tile) give each section a system instead of the eyebrow-plus-H2 template. Motion is one line-draw and one train, and both encode the sequence. The mobile stopping-pattern diagram (m-01, m-02) is a purpose-built re-composition, not a shrunken desktop.

**Five fixes:**
1. **Headline.** "From a rough idea to software you can stand on." is one of nine "stand on" heroes (section 4). Use a plain offer sentence that names the buyer and the artefacts, in signage voice. For example: "Web apps, Flutter apps, data and AI for businesses from Red Deer to Edmonton." The edit goes in `site.config.json` → `hero`, and shows on fold-desktop.
2. **Signage titles carry the lab's stock copy.** "What we build" (d-01), "How a project runs" (d-03), "What clients say" (d-06) and "Tell us what you're trying to build." (d-08) appear in 8–14 other candidates. "Projects we've built" and "Where we work" already sound like signs; write the others in that register ("Four lines", "Five stops on every project", "Riders' notes"), and keep them literal and short.
3. **Services repeat one full-width strip map four times** (d-01–d-03), and that is the most templated stretch of the page. Replace the four strips with one compact four-line strip under the services. Hovering or focusing a service isolates its line, using the same isolate behaviour the hero legend already has. Each service row then keeps only its "Change for [A]" interchange notes.
4. **The hero is a split template:** a black top band with the H1 left and lede plus CTA right, and the map underneath (fold-desktop). Make the map the first viewport. Set the H1 as a station sign over the empty upper-left of the map, and anchor "Start a project" to the "You are here" capsule at Discovery.
5. **Type.** Switzer comes from the same Fontshare catalogue as Satoshi, General Sans and Cabinet Grotesk (T6-adjacent). For a Vignelli/Unimark system, the face *is* the signage. Either tune it until it reads as signage (tighter cap-height-driven scale, tabular figures on stop numbers, heavier 700 on panel titles), or move to a neo-grotesk with real signage lineage. Also cut the mid-page case-study prose: the full write-up is repeated under each case's map (d-05, d-06). Keep the one-line outcome and the per-line breakdown.

### 2. one-bit (7.5)
**Why it should ship:** It owns something real. `scripts/render-stills.ts` ray-casts the same scene that the live three.js Bayer shader draws, so first paint, reduced motion and no-WebGL all show the identical 1-bit picture (filmstrip frames 0–5 hand off with no seam). Every state stays in-world:
- Selection is inversion.
- Focus gets marching ants.
- Sections change with dither-edged transitions (d-03, d-05).
- Progress fills with a checker.

Bitcount plus Atkinson Hyperlegible is a pairing no other page here has, and it stays readable (mobile m-02–m-05). Nothing on the page is a stock component.

**Five fixes:**
1. **The H1 is word-for-word "Software your business can stand on."**, the same as blueprint, kinetic-type and concrete. The scene already shows the four things on the plinth, so name them: "Web apps, Flutter apps, pipelines and AI, built in Red Deer and Edmonton." (`site.config.json` → `hero`).
2. **Too much mono (T4).** The reply line "We'll get back to you within 24 hours." is in mono under the CTA (fold-desktop), and every service has a row of boxed mono chips (Flutter/Dart/REST APIs…, d-01, d-02). Keep Atkinson Mono for the flow-diagram nodes. Set the reply line in the body face, and render stack chips as inverted bitmap labels or plain comma lists.
3. **Section heads and order are the lab template:** "What we build", "Two builds, start to finish", "What clients say", "How a project runs", "Questions owners ask", "A small studio in Red Deer and Edmonton" (d-01–d-08). Each also uses the same H2 + one-line lede. Rewrite them as the owner's questions, or from the 1-bit world. Let at least one section break the rhythm, for example services as the selectable still life, where clicking an object inverts it and opens its copy.
4. **Testimonials use initials-in-a-square avatars ("MH", "PN", "JE", d-05/d-06),** which is a template tell. Drop the squares, or give each quote a tiny dithered glyph of the service it mentions (database, phone, pipeline), using the solo renders you already have.
5. **One more colour, used only where it means something.** The direction allowed one highlight. Pure ink/paper reads cold next to the colourful site the client loves. Add a single second "plate" (the client's pink or yellow), used only for the active or selected state and the primary button, so the inversion idiom still governs. The closing empty "Your project" plinth (page 2) duplicates museum's reserved plinth: make the CTA *be* that box, so hover/focus inverts it.

### 3. riso (7.5)
**Why it should ship:** It is the only candidate that keeps the client's loudness and colour without copying the Gumroad palette, and the ink system follows rules:
- Two real Riso drums (Fluorescent Pink, Blue), with every third tone a true multiply overprint.
- Overprint is meaning: where the inks overlap in a case-study drawing is where the systems join.
- The hero load is the print run (filmstrip: blue pass, then pink lands out of register and settles). The cursor is the registration knob.
- "Proof before press" with a "Signed off" stamp makes the process metaphor true to the trade.
- The colophon names the real inks and faces.

Mattone Black is not a starter-kit face.

**Five fixes:**
1. **Hero copy.** "Software & AI, built to stand on." is the ninth pun. Keep the treatment and write a plain offer: "Software and AI tools for businesses in Red Deer, Edmonton and beyond." (`hero`, fold-desktop).
2. **Cut or rewrite "Why it's called Plinth: A plinth is the block a sculpture stands on. Nobody looks at it, and everything depends on it." (d-08).** The same paragraph is in scope-builder, node-canvas, instrument and transit. Replace it with something only Plinth can say, such as which parts of the two builds were the base (schema, auth).
3. **Long paragraphs on fluorescent flood vibrate and tire the eye:** the hero band, the process band (d-06) and mobile m-00, m-07, m-08. Keep floods for display type, CTAs and two-line labels, and move running text onto paper. The 13px body inside the hero band is the worst case.
4. **Case-study figures are stock infographic shapes:** a two-circle Venn for DSA (d-03, d-04) and three halftone bars for e-commerce (d-05). The overlap rule is great but the shapes say nothing. Draw the real flow (LeetCode / GFG / Code360 → one schema → tracker) as overprinted blocks, so the overlap lands on "one schema".
5. **Fix the section skeleton and the quote glyph.** "What we build", "Things we've built" and "What clients say" all use a heading left with the lede right (d-01, d-03, d-07). Services are the same heading/body rows as 8 other candidates. Give services a print-native layout, for example four plates that overprint into the AI one. Mattone's quote mark renders as two slanted bars that read as a glyph bug (d-07, m-09), so use Apfel's quote or a drawn two-ink mark.

### 4. blueprint (7.0)
**Why it should ship:** Nearly every drawing carries real data:
- Hero section A–A is the actual stack: screens on top, an auth/roles membrane drawn solid, logic with the AI service, a data footing fed by pipelines.
- Callouts 1–4 link to service details.
- The title block holds real fields (scale NTS, sheet 01 of 08 computed from the sheet list, issued date).
- The process is a revision table with a "You get" column, a true sequence with deliverables.
- The site plan places Red Deer and Edmonton from real coordinates with a true scale bar.

The red pencil is reserved for the primary action and redlines. Underlining the client's own phrase in each testimonial in red pencil (d-05) is a small idea no other candidate had.

**Five fixes:**
1. **The H1 is identical to one-bit, kinetic-type and concrete.** Write the offer in the drawing's voice: "Web, mobile, data and AI, drawn up before we build them." (`hero`, fold-desktop).
2. **The navy cyanotype bands are the cliché the direction warned about.** "Built from the schema up" (d-03–d-05) and the contact sheet (page 2) are the stock "blue ground + white linework" blueprint. The drafting-film sheets are the distinctive part. Print the as-built sheets on film with Prussian-blue and red-pencil linework, and keep navy only for the final "issue for construction" sheet, or for nothing.
3. **Mono beyond annotation (T4).** B612 Mono sets General Notes, the "Typical parts" lists, sheet strips and testimonial name boxes (fold-desktop, d-01, d-02, d-06). Keep it for dimension text and title-block fields. Set parts lists and attributions in Barlow.
4. **Headings are the lab's stock copy:** "What we build", "What clients say", "How a project runs", "A small studio in central Alberta", "Tell us what you need built." Your sheet strips already hold better titles ("DETAILS 1–4", "AS BUILT", "REVISIONS A–E", "SITE PLAN"). Pair each with a plain-English line instead of a generic H2.
5. **Give the signature the fold.** The section drawing takes about 40% of the hero, its labels are 8–9px (fold-desktop), and the left column ends in a wall of small mono General Notes. Enlarge the drawing to own the right two-thirds. Fold the three General Notes into the title block in readable type. After the draw finishes, auto-play one redline callout so visitors find the hover behaviour.

### 5. node-canvas (7.0)
**Why it should ship:** The hero is a working system: a message from "Your inbox" flows through "Tidy it up" to an "AI reads it" node that shows the actual prompt and the JSON it returns, then lands as a database row and updates the weekly report's counters. An ambiguous message is held "Waiting for a person" (filmstrip 2–5, m-01). That is the research's "demo, don't decorate" and "show the failure mode" advice, delivered above the fold. No other candidate makes AI this concrete. Wire colour is a type system (Text, Records, Screens, Actions) that gives the client's palette one job per colour. The dot grid is earned, because it is a canvas.

**Five fixes:**
1. **The palette is muddy.** Paper nodes on a #A7ACA8 mid-grey canvas give low separation, and the whole page reads tired (fold-desktop, d-02–d-08). Either darken the canvas so nodes pop, or move it to a light cool grey. Saturate the typed wire colours, since they carry the meaning.
2. **The headline is generic and set like a default:** "Custom software and AI that your business can stand on." in condensed 650 (fold-desktop). Point it at the demo instead, for example "We build systems like the one below, for your orders, inbox and reports."
3. **Between-cluster camera frames look broken in any still and on slow scroll:** half-visible clusters with tiny text (d-01, d-06). Shorten the transit share of each scroll gap, hold at 100% zoom inside clusters, or crossfade through the zoomed-out frame instead of dwelling in it.
4. **Monotony.** Every section is the same rounded card with a coloured header strip: services, case studies, testimonials and contact steps (d-02, d-05, d-08). In node editors, human notes are frames or sticky comments, not nodes. Render testimonials and "Who builds it" as canvas comments, so the nodes stay reserved for systems.
5. **Copy and labels.** Cut "A plinth is the base a statue stands on. Nobody comes to look at it…" (d-07), which is shared with 4 builds. The "Example data" label for Dana / Riverbend Café sits 9px above the demo (P4 risk). Put it on the inbox node itself, where it can't be missed.

## 3. Near-misses (ranks 6–8)
- **prairie (6.5).** One change: turn the gradient skies into flat time-of-day colour fields, as the canola band already is, and delete the empty full-screen sunset interlude (d-06) and the starfield/constellation contact. The gradients, dead screen and stars make it read as a stock flat-illustration template. The elevators labelled WEB/APPS/DATA/AI and the canola band with red condensed lettering are the real asset.
- **museum (6.5).** One change: keep the whole page inside the walk. After the reserved plinth it falls back to an editorial template: an H2/lede "What we build", Source Serif italic titles, a serif testimonial list on off-white, giant "Red Deer / Edmonton" (also kinetic-type) and an FAQ accordion. Hang the four services as rooms the camera visits, and the testimonials as visitor-book cards in the gallery, so the concept doesn't stop at d-04.
- **source-view (6.0).** One change: rebuild the hero as the services diff. The founder's chore is the red deleted line ("Your crew fills in a paper form on site, and someone types it up later"), Plinth's build is the green added line, and Page/Source flips that real component. This replaces the current AI-template hero: a highlighter swash under "show our work.", a blur-in word reveal, and a small code card on the right (filmstrip, L16-adjacent). It would also separate the page visually from scope-builder.

## 4. Convergence

**Shared copy (from grepping all 14 `site.config.json` files):**
- **Hero pun.** Nine of 14 heroes end on "stand(s) on": museum, blueprint, node-canvas, instrument, riso, one-bit, kinetic-type, concrete, transit. Four are character-identical: "Software your business can stand on." (blueprint, one-bit, kinetic-type, concrete). Two more share "built from the data(base) up" (workshop, exploded-stack). Only scope-builder, source-view and prairie escaped. Each finalist must get a headline from its own world or a plain who/what/where offer.
- **"A plinth is the block/base a statue/sculpture stands on. Nobody looks at it… everything depends on it":** scope-builder, node-canvas, instrument, riso, transit.
- **"AI that does a real job"** is in 10 configs (inherited from the baseline, never rethought).
- **Section titles:**
  - "How a project runs": 8 configs.
  - "What clients say/said": about 11.
  - "Tell us what you want / need built / you're building": all 14.
  - "Two builds, …": workshop, one-bit, exploded-stack, instrument, scope-builder.
  - "Read how we built it before you call us.": kinetic-type, concrete, source-view.
  - "A small studio in Red Deer / Central Alberta": 5.
  - "From the people we built for": instrument, prairie.
  - "Who you'll work with": workshop, source-view.
- **"the engineer who writes the code"** appears in the hero lede of at least 7.

**Shared structure:**
- An H2-left / lede-right section header in about 12 of 14.
- An "empty plinth reserved for your project" close: museum, one-bit, and exploded-stack's dashed stack.
- A giant footer wordmark: workshop, kinetic-type, concrete.
- Giant city names: museum, kinetic-type.
- An FAQ accordion: museum, instrument, one-bit.
- **Testimonials (all 14).** The default-cast quotes (Marcus, Priya, Jordan, each with a round number) are inherited from the brief. Most candidates amplify them to display size. Finalists should set them equal-weight at body-large size.

**Look-alike pairs:**
- scope-builder and source-view: light grey ground, white rounded cards, yellow marker, mono tags.
- instrument and concrete: warm grey with one warm accent.
- blueprint, exploded-stack and concrete: technical elevations of stacked layers. This is the same idea three times, and blueprint does it best.
- workshop and node-canvas: the client's pink, yellow, teal and blue reused. node-canvas gives each colour a job, while workshop uses them as section paint.

**Worth stealing into finalists:**
- source-view's **services as red/green diffs of a real chore** (the strongest services copy device in the lab; it fits transit's "Change for…" notes or riso's plates).
- instrument's **AI autonomy fader, Answers / Drafts / Acts**, each stating where a person checks the work. Put it on every finalist's AI service.
- node-canvas's **LLM node with the real prompt, JSON output and `sure:false` → person** as the AI proof in transit, one-bit or riso.
- scope-builder's **"When we'd talk you out of it"** line per service.
- exploded-stack's **"not part of this build"** phantom layer (e-commerce has no AI). Saying what a project did *not* include is rare honesty, and transit's per-case mini-maps could show the same with greyed lines.
- blueprint's **red-pencil underline of the client's own phrase** in testimonials, instead of pull quotes, and its **title block of real facts**.
- museum's **"Relevant if…"** line under each case study.
- prairie's **grain elevators labelled WEB/APPS/DATA/AI**, the only Alberta-specific image in the lab (it could be a landmark on transit's map or a dithered object in one-bit's scene).
- riso's **true colophon** and source-view's **/llms.txt**, both quiet AI-fluency signals.
- kinetic-type's **`lib/fit.ts`** for any finalist that animates the weight of a giant headline.
