### scope-builder — OVERALL 6.6  (orig 7 / pers 6 / craft 7 / sig 6 / mobile 7)
Verdict: This has the best conversion idea in the lab: the hero hands a founder a usable draft scope. But it sits in a competent, generic light-SaaS skin. Its signature highlighter never appears unless the visitor clicks, the proof is thin, and it adds a few process promises the client never made.

Strengths:
- The hero is a working tool. Three real form controls feed a deterministic rules engine (`lib/scope.ts`) that writes an ordered scope: a deliverable per phase, a first milestone that depends on the stage, a likely stack, and Plinth's questions. The draft leaves the page as an email, plain text, a share link or a PDF. This is the "demo, don't decorate" move the research asked for, and it also qualifies the lead. The default state (web/idea) is preselected, so the sheet is never empty on load (fold-desktop).
- The copy is the cleanest against the blacklist so far. The "When we'd talk you out of it" column (d-02) is real trust copy: Shopify or a booking app for web; "a rule, a search box or a form… never makes things up" for AI. AI is sold through method (a test-set phase, then a pilot where a person approves output). The PIPEDA/Alberta PIPA question is there. The unsupported stats are gone, no banned words appear, there are no eyebrows and no stats strip.
- The engineering is solid. The inputs are native and sit invisibly over their labels (`opacity:0`), and `:has(input:focus-visible)` gives the labels a focus ring, so tab and arrow-key navigation works. `aria-live` announces draft updates. `MotionConfig reducedMotion="user"` is set, and the CSS write-in only runs under `prefers-reduced-motion: no-preference`. There are no scroll reveals and no smooth-scroll hijack. No heavy dependencies were added (gsap and lenis are still in package.json but never imported). report.json shows 0 console errors, 0 overflow and nothing hidden under reduced motion.

Slop tells found:
- L9-lite, section template on repeat: every section opens with the same big H2 on the left and a small grey lede bottom-aligned on the right. Services, Work, Process and Testimonials all do it (d-01, d-03, d-05, d-06).
- V10-lite and L5-lite: 16px-radius white cards on a grey ground with a wide soft shadow (the sheet, fold-desktop/d-01). The same card language repeats for testimonials, the services table and the scoper tiles, and the case-study diagrams put rounded nodes inside a rounded grey panel (d-03/d-04). The overall look is a stock "light product UI".
- T2: Funnel Display and Funnel Sans are one superfamily, so there is almost no display/body contrast. At 1440 the page reads as one grotesk.
- T4-lite: Commit Mono is used on labels that aren't code: deliverable tags ("Written scope", "Prototype link", "Live product") and step numbers (fold-desktop). Stack names in mono are fine.
- C10, the default-cast testimonials: three quotes, each with a number and a punchline (half the time, 6 weeks, 20+ hours), from Marcus, Priya and Jordan. The brief requires them verbatim, but this build promotes the least verifiable content on the page to a ~36px display-size lead quote (d-06).
- P7: `meta.ogImage` points to `/og-image.png`, which doesn't exist in `public/`, so there is no social preview. `public/` still holds the Next boilerplate files (`next.svg`, `vercel.svg`, `globe.svg`…).
- L4-lite: a line pictogram sits above every service heading (d-02). This is mitigated because the same glyphs mark the four need IDs across the scoper, the tags and the services.

Must-fix (ranked, concrete, with location):
1. Fix what yellow means, and make the signature visible without a click. The legend says yellow = "what your last answer changed". Yet at rest the First milestone box (`--marker-pale`, fold-desktop), the process step-2 marker (`.step:nth-child(2) .step-n`, d-05), the "Your product" block (d-07), the selected service row and the CTAs are all yellow. A first-time visitor reads the milestone as "changed" and never sees the real highlighter, which is in no screenshot (I verified it only in `Diff.tsx`/`mark.chg`).
   - Reserve `--marker` for change/match only.
   - Restyle the milestone as an ink-ruled box and make step 2 ink like steps 1, 3 and 4.
   - On first load, after the write-in, play the highlighter once on the title and the milestone, as if they had just been set from an empty sheet.
2. Truthfulness, AI inflation. `work[0].needs` includes `"ai"`, so the DSA tracker shows "Built: AI assistant or agent" (d-03/m-07), and selecting AI makes it "overlap". The case only says an LLM refined search queries inside a data pipeline. Remove `"ai"` from that `needs` list, or add a separate tag such as "LLM step in a pipeline" that doesn't map to the AI service.
3. Truthfulness, invented process policy. The `process` steps 3–4 and the Process lede ("Price and dates are agreed at step three, in writing, for the first milestone only"; "a written scope with an estimate for that milestone", d-05) are business commitments the client never made. The builder admits inferring them. The same goes for the `accuracy` worry answer ("a person approves anything that goes to a customer… it says so and hands over"). Either get client sign-off in `site.config.json`, or reword these as how a project could run ("we'd set it up so…"), not as policy.
4. Stop amplifying the testimonials. Make all three quote cards equal-weight at body-large size, not display size. Remove the lead card's stretched height, which leaves ~250px of dead white under Marcus Holt (d-06): use `align-self:start` or drop the row span. Tell the client that three named clients with no matching case study, plus default-cast names, read as fabricated. Add a company link or photo per quote, or set `testimonials.show=false` until they're verifiable.
5. Mobile hero order and overlap. The fixed "View draft" bar covers the "What worries you?" chips at the fold (fold-mobile/m-00; "AI accuracy" is cut off). "Email this draft to Plinth" also comes before the visitor has seen any draft (m-01). Below 960px:
   - Move `.hero-cta` and `.fine` after `<Sheet/>`, or drop them, since the sheet already has its own Email button.
   - Add bottom padding to `.hero-controls` equal to the bar height.
   - The hero is ~3.5 screens long before Services (m-00–m-03), so consider collapsing the "What we'd ask you" list behind a toggle on mobile.
6. The primary CTA is a bare `mailto:` in three places (hero, sheet, contact). A founder on webmail with no mail handler gets a dead click. Have the hero's primary button copy the draft to the clipboard and show a small panel (address, Copy address, Open the project form) as a fallback, and keep mailto as the default action. Ask the client for a domain email: `devcodes2206@gmail.com` is set at ~24px in the contact band (d-08) and undercuts "careful studio".
7. Case-study layout (d-03/d-04, reduced-mid):
   - The left column goes empty for ~350px while the prose runs under the diagram. Move `.case-prose` into the left column under `.case-meta`, or cut it to one paragraph.
   - The description, the tags, the diagram and the prose each restate JWT/RBAC/PostgreSQL (four times in one case). Cut the repeats.
   - Remove the empty top and bottom padding of the grey diagram panel (`.case-visual` min-height).
8. Mobile robustness:
   - The plinth elevation drawing (m-15) drops its annotations ("Changes often / Designed before screens / Hardest to fix later") and shrinks its labels to ~11px, so the brand idea loses its explanation. Render the annotations as a list under the drawing and keep labels ≥14px.
   - Raise `.chip` min-height from 42px to 44px.
   - Add the missing `public/og-image.png`.
   - The mobile menu should move focus into the menu on open and return it to the button on close.

Steal-worthy: the per-service "When we'd talk you out of it" line (d-02). It is one sentence per service, it costs nothing, and it does more for trust than any testimonial on this page.
