### kinetic-type — OVERALL 6.4  (orig 7 / pers 5 / craft 7 / sig 7 / mobile 7)
Verdict: The best typographic idea here (the headline is a plinth, its weight settling into the bottom line) on a page that sells the typeface harder than the studio: AI and proof sit below the specimen effects, and the proof is thin and can't be checked.

Strengths:
- The hero belongs to Plinth and nobody else. Three lines are held flush to one measure on Anybody's width axis while weight pours in from the top until the base line is heaviest. The filmstrip (100→1300ms) reads at every frame, settles by 2200ms, and reduced-fold.png matches the final state exactly. The CSS ships precomputed `--wd` values, so a visitor without JS or with reduced motion still gets justified lines on first paint.
- Copy discipline is mostly good. The unsupported stats are gone, and so are "lightning fast" and "deeply optimized". The AI service names real tasks: answers with the source linked, unsure invoices flagged, uncertain cases passed to a person. "Start a project" is the one CTA label in the nav, hero and contact, and email is the fallback everywhere.
- Robustness is clean: 0 console errors, no mobile overflow, no text hidden under reduced motion, no new packages. Anybody + Familjen Grotesk is a fresh pairing, not starter-kit fonts. There's a skip link, a field-tinted `:focus-visible`, Escape closes the menu, the big CTA reacts to focus as well as hover, and the 390px hero fits (fold-mobile).

Slop tells found:
- L2: "Software your business can stand on." (fold-desktop) fits any dev shop. Only the brand pun ties it to Plinth, and AI shows up only in 17px body copy.
- V4-adjacent: the page opens on warm cream paper `#F2F0EB`, which is almost exactly the "AI beige" `#F4F1EA`. No serif or terracotta saves it, just.
- L9: every section uses the same header. A big heading sits left and a one-line lede sits right in "What we build" (d-01), "Read how we built it…" (d-03/04), "How a project runs" (d-06) and "What clients say" (d-07).
- C6: every service has exactly three examples of about the same length (d-01–d-03). The page also has three testimonials of the same length and "Three sources".
- C10 (inherited, but amplified): "Marcus Holt" and "Priya Nair", the default cast, each with a metric punchline. They're set in the largest running text on the page on a black field (d-07/d-08), and they mention a Flutter app and a data pipeline that appear nowhere in Work.
- L14 (partial): Talk → Plan → Build → Support, numbered 1–4 with no durations or deliverables (d-06/d-07). The weight-ramped numerals are nice, but the step content is the generic template.
- C12-adjacent: the "Measure 1,325 px · wght 380 · 640 · 900" readout sits right under the H1 (fold-desktop, fold-mobile). It's true but means nothing to a founder: specimen cosplay in the most valuable slot on the page.
- [J] The giant pink "Plinth" footer slab (d-12) is the stock Awwwards-studio footer wordmark.
- P7: `app/favicon.ico` is the create-next-app default (25,931 bytes). `public/` still holds next.svg, vercel.svg, file.svg, globe.svg and window.svg. `meta.ogImage` points to `/og-image.png`, which doesn't exist, and `layout.tsx` never passes an image to openGraph.

Must-fix (ranked):
1. Get AI and a trust signal above the fold. In `components/Hero.tsx`, delete the `.measure` readout (the `readM`/`readW` spans and the frame() code that writes them). Use that slot for one plain, true line that names AI work, e.g. "Including AI features that answer from your own documents, with the source linked." Make the sub's first clause say who it's for and what they get, instead of "Plinth is a small studio…".
2. Remove commitments the brief doesn't support (`lib/site.config.json`) or get the client to confirm them first:
   - `process.steps[1]`: "write down … what it costs" (a written-quote promise)
   - `process.steps[3]`: "for as long as you want us around" (open-ended support)
   - `about.body[1]`: "we'd rather come and watch how the work is done today" (on-site visits)
   - `services[0].body`: "settled before the first screen is built"
   - `services[1].body`: "so the two never disagree" (an absolute)
   - `servicesIntro.lede`: "Most projects need two or three of these at once" (a generalisation from a two-project portfolio)
   - `contact.note`: "within 24 hours" was already in the original config, but confirm it's true, because it's the page's only stated promise.
3. Stop the least verifiable content from getting the loudest type. In `components/Voices.tsx`/`.quote*` CSS, drop the quotes to roughly body-lead size (24–28px). Move the figcaption directly under each quote in the same column; it currently floats about 500px right (d-08). Leave the text verbatim. If the client can't confirm the three people and companies before launch, set `testimonials.show: false`.
4. Make Work read as proof, not wireframes.
   - The empty "plinth diagram" boxes (d-04 LeetCode/GeeksforGeeks/Code360, d-05 Customers/Admins) look like missing images. Put real screenshots in them, or collapse each box to its label height.
   - Lead with the e-commerce platform, which is closer to what a founder buys, not the coding-practice tracker.
   - Raise `.case__title` line-height from 0.88 to about 0.96: the descenders of "progress" land on the ascender of the "k" in "tracker" (d-04).
   - Stop the base slab breaking as "multi-/address" (d-06): use `white-space: nowrap` on "multi-address" or shorten the copy.
5. Fix the per-frame layout thrash.
   - `Hero.tsx` frame() calls `fb.apply()` (style writes on three huge lines) and then reads `fb.els[0].clientWidth`. That forces a synchronous style recalc, text reshape and layout on every animation frame. Cache the width in `FitBlock.size()`.
   - In `Services.tsx` update(), `getBoundingClientRect()` and `apply()` interleave across four labels, so each scroll frame can force up to four layouts. Read all four rects first, then write.
   - The Services scroll listener is page-global. Gate it with an IntersectionObserver on `#services`, and skip `apply()` when `g` hasn't changed.
   - Turn off the hero pointer effect on `(hover: none)`.
   - The `tweens` array in Hero grows on every pointer enter and leave. Kill and remove finished tweens.
6. Stop the cursor from inverting the concept. In `Hero.tsx` `desired()`, the pointer target (240 + 660·gauss) replaces the graded weights, so a mouse over line 1 makes the top heaviest and the plinth turns upside down. Make the pointer a modulation instead (graded[i] ± ~120), so the base line always stays heaviest.
7. Make the Services lens read in a static frame, and make sure AI gets its turn. In any frozen frame, two labels are heavy pink and two are hairline white, which looks like two inconsistent styles (d-01, d-02). "AI features", the differentiator, is hairline in every captured frame (d-02, d-03).
   - Raise `LIGHT` from 230 to about 420.
   - Put `svc__heading` under each giant label to fill the dead left column.
   - Add bottom padding to `.svc-list` so the last row can reach the 48% lens line.
8. Hygiene and duplicates:
   - Replace the default favicon. Delete the five create-next-app SVGs. Create `/og-image.png` and wire it into `metadata.openGraph.images`.
   - Contact has the giant "Start a project" link and an "Open the project form" button one line below it, both pointing to the same form URL (d-11). Make the second action the email.
   - `Nav.tsx` probes the field at y=32 while the bar is about 64px tall, so a forest bar sits over a pink section (m-04). Probe at the nav's bottom edge.
   - The Work SplitText ripple animates wght at a fixed wdth of 80, so letters slide right as earlier characters gain width. That contradicts the "nothing moves" claim and risks CLS. `fromTo` immediate-render also flashes the titles from 780 to 140 on hydrate. Fit the ripple with the engine, or animate only after the trigger with `immediateRender: false`.

Steal-worthy: `lib/fit.ts` with precomputed CSS `--wd` fallbacks. It solves the width axis for any weight from a 5×5 measured table, so a display line keeps its exact measure while its weight animates, and first paint, no-JS and reduced-motion visitors are already justified. Any candidate with giant type could use it to animate weight without reflowing.
