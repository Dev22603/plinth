# Jury: BUYER lens (persuasion and conversion)

Two prospects, blended 50/50:
- **(a) Owner of a 25-person logistics company in Red Deer.** Not technical, decides in under a minute, wants staff to stop re-keying orders, doubts agencies and AI hype.
- **(b) Seed-stage founder in Edmonton or remote.** Needs an MVP with an LLM feature, and is technical enough to spot fake credibility.

Questions I asked of each candidate:
- In 5 seconds, do they know what Plinth builds, that AI is part of it, and why to trust it?
- Is the way to make contact obvious and low-friction?
- Does the proof build trust or wear it down?
- Would they actually get in touch?

Evidence used: the lineups, every sheet-desktop and sheet-mobile, the filmstrips where load timing mattered, and every candidate's `site.config.json`. All 14 builds are clean: 0 console errors and no overflow.

## 1. Scores (best to worst)

| name | score /10 | one-line reason |
|---|---|---|
| scope-builder | 8.5 | The only page that does the buyer's thinking for them. Three clicks produce a draft scope, and "When we'd talk you out of it" is the strongest trust copy in the lab. The H1 never says what Plinth builds. |
| node-canvas | 8 | The hero literally is prospect (a)'s problem. Order emails, forms and voicemail are filed as records by an LLM with "sure: false → a person checks", and the real prompt and JSON are shown for prospect (b). The dim grey canvas and camera-pan chrome get in the way. |
| source-view | 7.5 | The services' "today → after" lines name the buyer's exact pain ("Orders arrive by email, and someone retypes them into a spreadsheet"), and the process says what you get at each step. The H1 has no offer and no AI, and the Page/Source chrome clutters mobile. |
| instrument | 7.5 | The Answers/Drafts/Acts autonomy slider ("You decide where a person checks the work") is the clearest AI-trust device here. It also has a real FAQ, the only sticky mobile CTA, and an adult palette. The hero dial hides three services behind a knob. |
| blueprint | 7 | It reads as "careful engineers" fastest. The process table gives a deliverable per stage ("A clear yes or no on whether we are the right fit"), and the case studies are drawn as systems. AI is abstract, and the title-block costume is noise to prospect (a). |
| kinetic-type | 6.5 | The best plain-English examples in the lab ("The Monday report, built before you get in", "Emailed invoices read into your system, unsure ones flagged"), but the first viewport sells a typeface rather than the offer. |
| workshop | 6.5 | The client's energy, AI in the H1, services that link to their proof, and a 3-step "what happens next". The hero art is a pile of tech names (Next.js, PostgreSQL) that means nothing to prospect (a). |
| prairie | 6 | "Custom software, built in Alberta" plus the in-person line is the best local hook for prospect (a). Prospect (b) finds no AI substance, and a whole screen is empty sky (d-06). |
| museum | 6 | The "Relevant if…" line on each case study and the "This plinth is for your project" slot are smart conversion beats. The bronze sculptures say "art gallery", not software or AI, and services start about 4 screens down. |
| exploded-stack | 5.5 | Clear and honest ("AI: Not part of this build"; "We'll tell you which layers it needs"), but the buyer has to think in abstract "layers", and there is no concrete AI job. |
| concrete | 5.5 | Excellent copy: an "A typical job: In / Out / Check" box, and contact says "send the messy version: the spreadsheet, the email thread". It is buried in grey-on-grey, low-contrast type that reads like an architecture firm. |
| riso | 5 | Passes the 5-second test loudest ("Software & AI, built to stand on" plus the offer list). The zine and print-shop costume makes a skeptical owner doubt the engineering, and the halftone blobs show no product. |
| one-bit | 4.5 | The copy is solid (its FAQ answers "How do you know an AI feature works before it ships?"), but pixel headings and dithering read as retro novelty, which is the wrong signal for "modern AI". |
| transit | 4.5 | "From a rough idea…" speaks only to founders. The hero map is a decoding exercise and the offer sits in tiny inline glyphs. The good "You leave with" process arrives too late. |

## 2. Top 5

### #1 scope-builder (8.5): why it should ship
This is the only candidate where reading the page and qualifying the lead are the same act.
- **Default state.** The draft is filled in on load (web platform / an idea), so a visitor who never clicks still sees a concrete first milestone: "A clickable prototype of the main screens, on a link you can send to a customer."
- **For prospect (b).** "LLM picked by test score · Retrieval over your documents · Evaluation set" and the AI-accuracy answer are method, not adjectives. That answer reads: "Answers cite their sources, a test set scores every change, and a person approves anything that goes to a customer."
- **For prospect (a).** Data automation + a live product gives "One manual export replaced by a scheduled job, running next to the old process", which is exactly the low-risk first step a skeptic will buy.
- **Talk-you-out-of-it column (d-02).** Lines like "If a rule, a search box or a form would do the job, use that. It's cheaper and never makes things up" prove the studio will turn work down. Nothing builds more trust.
- **Hand-off.** The CTA carries the visitor's own answers into the email, so the first reply can be specific.

**Fixes:**
1. **Put the offer in the H1.** `hero.title` ("Tell us what you're building. See what we'd build first.", d-00 / m-00) names neither what Plinth builds nor AI. The offer sits in the 13px lede.
   - Make the H1 the offer, for example "Custom software and AI features for Alberta businesses".
   - Demote the current line to the tool's heading above "What are you building?".
2. **Add problem presets for non-technical buyers.** Prospect (a) doesn't know whether "re-keying orders" is "Data automation" or "AI assistant or agent".
   - Add 3 plain chips above the tiles in `scoper`: "We retype orders from email", "Our crew needs an app", "I have a product idea".
   - Each chip preselects needs and stage, so the first click is the visitor's own problem.
3. **Cut the sheet actions to one primary.** "Email this draft · Copy as text · Copy link · Print or save PDF" plus "Use the project form instead" (d-01, m-03) is five choices at the moment of conversion.
   - Keep "Email this draft" as the primary and the form as a text link.
   - Fold copy, link and PDF into a single "More" control.
   - While there, reserve yellow for "changed". It currently also marks the milestone, step 2 and the CTAs, so the highlight means nothing.
4. **Stop calling the DSA tracker an AI build.** `work[0].needs` contains `"ai"`, so the DSA tracker is tagged "AI assistant or agent" under "Built" (d-03).
   - An LLM that rewrites search queries is not an assistant, and prospect (b) will catch it and discount everything else.
   - Tag it web + data, with a note that "an LLM refines the search queries".
   - Lead Work with E-Commerce, the client-shaped build.
5. **Make the testimonials the same size.** The Marcus Holt quote is set at about 36px as the lead (d-06), so the least verifiable content gets the biggest type.
   - Give all three the same size, and link the company or person if they are real.
   - Get the client to confirm the new process promise "a written scope with an estimate for that milestone" (d-05) before shipping.

### #2 node-canvas (8): why it should ship
It is the only hero that proves the AI claim in the first viewport, using the buyer's own mess.
- **The demo.** "Hi! Could we move Thursday's delivery to Friday?… Sent from my iPhone" becomes `{customer, request: "change", items, date, sure: true}`. That fills a PostgreSQL row and a Monday report with a "Waiting for a person" line.
- **Why it lands.** Prospect (a) sees his own order inbox. Prospect (b) sees a real prompt, a JSON schema and an explicit uncertainty flag.
- **Honest labelling.** It is captioned "Example data. This is the kind of system we build."
- **Contact.** "What happens next" is drawn as the same node flow (d-08: form → reply within 24h → call → written plan → build), so the path is explicit.

**Fixes:**
1. **Remove the nav minimap.** The "▮▮ 100% Pause motion" pill next to the logo (d-00) reads as a stray dev widget to a non-technical visitor.
   - Remove it from the nav.
   - The demo already has its own "Pause / Next message" buttons; put the global motion toggle in the footer.
2. **Show the human check within 5 seconds.** The loop opens on Dana (sure: true) with "Waiting for a person 0".
   - Start on the Hilltop "big cups" message (sure: false → "a person checks"), or pre-seed the counter at 1. The first thing a skeptic sees should then be the AI handing an unclear order to a human.
   - Add one buyer line under the demo label: "If your team retypes orders from email, forms or voicemail, this is that job."
3. **Fix camera mode.** Mid-pan frames cut sections in half (d-01, d-06), and the notes say clusters are hidden before hydration.
   - Server-render every section visible.
   - Keep each cluster fully framed for most of its scroll span.
   - Use the stacked mobile flow below about 1320px, where the camera already shrinks text to 90–95%.
4. **Lift the canvas.** The whole page sits on mid-grey (about #a8ada7). It reads overcast, and the lede and section ledes on bare canvas are the dimmest text on the page.
   - Raise the canvas lightness, or seat the hero lede and section intros on the light card surface.
5. **Add an objections node.** There is no FAQ and no process beyond the contact flow. Add four short Q&As:
   - where order and customer text goes when the AI reads it (model provider, Canadian privacy);
   - who owns the code;
   - the rough monthly running cost of an AI step;
   - who maintains it after launch.

   Also lead Work with E-Commerce, and give each build a "Relevant if…" line. The DSA graph (d-03) repeats the hero's visual language with less relevance.

### #3 source-view (7.5): why it should ship
It has the best buyer copy in the lab, set in a device that also proves craft to prospect (b).
- **Services as today → after diffs (d-01/d-02).** "Monday morning: export three spreadsheets, paste them together, fix the totals" → "A job that builds the report overnight and flags anything that looks wrong". The AI pair ends with "anything uncertain goes to a person to check".
- **Case studies translated for the buyer.** "If your business takes orders, the parts that matter most are who can see what, and whether the data stays consistent." "A lot of business automation looks like this: getting useful data out of places that never offered a clean API."
- **Process.** It promises "A straight answer on fit" and "Results on your own examples".

**Fixes:**
1. **Put the offer in the H1.** "We build software carefully, and we show our work." (d-00) has no offer, no AI and a virtue word (C9).
   - Lead with the offer, for example "Custom software and AI features, with the work shown", and keep the yellow highlight on "show our work".
2. **Change the hero diff.** It currently shows the `site.config.json` hero (d-00, m-01), which means nothing to prospect (a).
   - Render the AI service's today → after pair as the hero diff instead: "Someone opens every emailed PDF and types the fields…" → "The fields fill in automatically…".
   - It keeps the same signature and becomes legible to buyers.
3. **Strip the code chrome on mobile.** At 390px, two Page/Source toggles stack above the H1, and every section repeats "Hero.tsx · 61 lines · Page | Source" strips (m-00, m-01).
   - Keep one global toggle, hide the filename strips on phones, and give the freed header slot to "Start a project".
4. **Trim the craft section.** It (d-07/d-08) is 30+ lines of TSX, a wall for prospect (a).
   - Cut it to the 8–10 annotated lines.
   - Add the buyer payoff in one sentence: "you own the code, and any developer can pick it up". Confirm ownership with the client first.
5. **Reorder Work.** Lead with E-Commerce, and move each card's buyer callout ("If your business takes orders…", m-08) to the top of the card, ahead of the checklist. Add 4 FAQ items covering ownership, maintenance, AI data handling and how quotes work; there is no FAQ today.

### #4 instrument (7.5): why it should ship
It is calm, adult and specific: the page a cautious owner trusts on sight.
- **AI autonomy slider (d-02 / m-05).** Answers ("shows which source it used"), Drafts ("A person approves them before they are saved") and Acts ("Anything it is unsure about goes to a person") turn the AI-hype objection into a choice the buyer controls.
- **FAQ (d-09).** It answers the questions owners actually ask: can you add AI to what we already use, who will I be talking to, and how fast will I hear back.
- **Mobile.** It is the only candidate that keeps "Start a project" in the mobile header (m-00…m-09). The contact LCD shows the address with Copy and Open buttons.

**Fixes:**
1. **Show all services without touching the dial.** The hero device (d-00) shows one service at a time, so a visitor who doesn't turn the knob never sees app, data or AI in the device, and the H1 has no AI.
   - Auto-step the dial once on load (APP → WEB → DATA, then land on AI ON), with a static list under reduced motion.
   - Add "and AI features" to the first line of `hero.sub`.
2. **Make the autonomy slider concrete.** On the Drafts readout, use prospect (a)'s words: "Order emails become order records. A person approves each one."
   - Make the hero's AI MODULE switch scroll to it, so the best trust device isn't parked mid-services.
3. **Retitle the about section.** "Why it's called Plinth" (d-08) answers a question no buyer asks.
   - Retitle it "Who you'll work with" and lead with "The person on the first call writes your code".
   - Add the founder's name, photo and LinkedIn. The 04:51 MDT clock stays.
4. **Fill the FAQ gaps (d-09).** Add four questions: who owns the code, what happens after launch (fixes and maintenance), where data goes when an AI feature reads it, and how quotes are given. Use only answers the client confirms.
5. **Reorder Work.** In "Two builds with the covers off" (d-03–d-05), lead with E-Commerce and add a one-line "Useful if…" to each build. The DSA tracker otherwise reads as a LeetCode side project to prospect (b).

### #5 blueprint (7): why it should ship
It signals "careful engineers" before a word is read: a drawing of the stack, plus "General notes" that are actually promises.
- **General notes.** "Data model drawn before the first screen", "Sign-in and roles checked on the server", "AI features tested on real examples before launch".
- **Process table (d-07).** Every stage has a "You get" column, starting with "A clear yes or no on whether we are the right fit", which is the line that disarms a skeptic.
- **Case studies.** Drawn as systems with labelled parts, so prospect (b) can check the architecture.

**Fixes:**
1. **Draw a buyer job for AI.** The AI is abstract: the H1 has none, and the AI detail drawing (d-02, m-05) is "Your docs → LLM → A/B/C".
   - Redraw it as a buyer job: emailed order → LLM → order record, with an "unsure → person" branch.
   - Promote note 3 ("AI features tested on real examples") into the lede.
2. **Cut the costume.** Remove the sheet strips between sections ("PLINTH | WHAT WE BUILD | DETAILS 1–4 | SHEET 02/08", d-03, d-06, d-08) and the "Sheet 08 of 08 · issue for construction" row in contact (d-10).
   - Keep the one title block in the hero.
   - The rest is noise to prospect (a) and dilutes the CTA panel.
3. **Re-flow the drawings on mobile.** "Swipe sideways to see the whole drawing" (m-07, m-09) means sideways-scrolling diagrams with hover-only callouts on touch.
   - Re-flow the drawings vertically at 390px and print the part notes inline.
4. **Remove the testimonial underlines.** The red underlines on "saves us 20+ hours of manual work every week" (d-06) and on "half the time" put emphasis on the least verifiable claims.
   - Remove the underline unless the client can link a source.
5. **Lead Work with E-Commerce, and add "what happens next".** Lead the drawings (d-03–d-05) with E-Commerce. Add workshop's 3-step "what happens next" to the contact panel next to "Within 24 hours" (d-09).

## 3. Near-misses (ranks 6–8)

- **kinetic-type (6.5).** Make the first viewport answer "what, and AI" instead of showing a type specimen.
  - Shrink the three-line specimen to about 60% of the fold.
  - Lead `hero.sub` with one of its own examples ("Emailed invoices read into your system, unsure ones flagged").
  - Drop the "Measure 1,325 px / wght 380·640·900" type-nerd labels.

  Its copy is top-3 quality: the service examples, and "If you're nearby, we'd rather come and watch how the work is done today". The hero just hides it.
- **workshop (6.5).** Relabel the hero blocks as jobs instead of tech: "Orders from email", "Monday report", "Crew app", "Answers from your docs", "Your database".
  - The physics tower then tells prospect (a) what Plinth does for him.
  - Today it is the baseline's tech-keyword marquee in a physical costume.
  - Everything below the hero is already conversion-competent.
- **prairie (6).** Fill the empty golden-hour screen (d-06) with one concrete AI and automation job, using concrete's In / Out / Check box: "A work order arrives by email as a PDF → the customer, site and parts list are filled in → anything it isn't sure of waits for a person".
  - The local trust is already the best in the lab; prospect (b) just needs AI substance.

## 4. Convergence

**Same idea, same tells:**
- **The "stand on" pun.** Nine of 14 heroes run on it: blueprint, one-bit, kinetic-type and concrete share the exact H1 "Software your business can stand on."; museum and instrument use "…stands on."; node-canvas, riso and transit use variants. Workshop and exploded-stack share "built from the database/data up". After the shortlist, only one finalist should keep the pun in the H1, and the others should lead with the offer.
- **"Read how we built it before you call us."** The line is identical in kinetic-type, concrete and source-view.
- **Inherited service copy.** "AI that does a real job." and "We add AI where it earns its place:" appear nearly verbatim in about 10 candidates, as does "code your next developer won't resent". This is brief copy, not authored voice.
- **Same skeleton.** What we build → Two builds → What clients said → How a project runs → Small studio in Red Deer → Tell us what you want built. Five candidates explain the pun in an about section ("A plinth is the block a sculpture stands on"), and five quote "150 km on Highway 2".
- **The same diagram twice.** Stacked "data at the bottom" diagrams appear in exploded-stack, workshop, concrete, prairie and blueprint. Boxes-and-arrows case-study graphs appear in node-canvas, scope-builder, source-view, instrument and one-bit. The finalists should not end up with both.
- **The "You get" column.** blueprint, one-bit, source-view, concrete, riso and transit all give a deliverable per process step. This convergence is good: keep it.

**Worth stealing into finalists:**
- **museum:** the per-case-study "Relevant if…" line ("your data lives in several tools and nobody trusts the totals"). It is the cheapest fix for the DSA tracker reading as a student project. Also take the "This plinth is for your project" slot as a mid-page CTA.
- **scope-builder:** the "When we'd talk you out of it" line per service, and the prefilled mailto that carries the visitor's context into the email.
- **node-canvas:** the order-messages demo with its `sure: false → a person checks` branch, as the AI proof. Blueprint could draw it, and instrument's LCD could play it.
- **instrument:** the Answers / Drafts / Acts autonomy slider, and the sticky mobile "Start a project".
- **source-view:** today → after pairs as the service copy.
- **concrete:** the "In / Out / Check" typical-job box, and "send the messy version: the spreadsheet, the email thread" in contact.
- **kinetic-type:** "If you're nearby, we'd rather come and watch how the work is done today" for the about section. Prospect (a) would call on that line alone.
- **prairie:** "built in Alberta" as a kicker under any finalist's H1.
- **workshop:** each service ending in a link to its proof, and the 3-step "what happens next" beside the contact CTA.
- **exploded-stack:** the "AI: Not part of this build" marker, which states plainly where AI was not used.
- **one-bit:** the FAQ answer "show you where it gets things right and where it gets them wrong".

**Shared trust risks no candidate can fix alone (raise with the client before shipping any finalist):**
1. **Testimonials.** The three come from Marcus Holt (Fynlo), Priya Nair (Stackform) and Jordan Ellis (Circula). Each has a metric punchline, none links anywhere, and the names match the default-cast pattern (C10).
   - Prospect (b) will search for "Fynlo". If the companies can't be found, the whole page loses credibility.
   - I can't verify them. The client must confirm them and supply links, or the finalists should set them small.
2. **The email address.** `devcodes2206@gmail.com` as the studio address undercuts "studio" for both prospects. Seven candidates print it in or near the hero.
   - Use an address on the plinth.agency domain (the site's meta URL).
   - Until then, prefer an "Email us" button over showing the raw address.
3. **The founder is never shown.** Every page says "you talk to the engineer who writes the code", but no candidate shows that engineer's name or face. Add a name, a photo and the LinkedIn link.
4. **No pricing signal.** This is correctly not invented. Several processes now promise "a quote", "an estimate" or "what it costs" (kinetic-type, prairie, source-view, riso, scope-builder), so the client should confirm those promises and, ideally, supply a "projects usually start at…" line.
5. **AI data handling.** Only scope-builder touches on it, with a PIPEDA/PIPA question. No candidate says where data goes when the AI reads it, which model provider is used, or what an AI step costs to run each month, and that is prospect (a)'s first AI objection.
6. **Case-study order.** The DSA tracker comes first everywhere. To both prospects a LeetCode tracker reads as a side project, so lead with E-Commerce in every finalist.
