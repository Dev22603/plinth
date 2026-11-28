# Refine brief — the 5 finalists

LAB = C:\Users\devba\AppData\Local\Temp\claude\24c4eeed94836677\b95665bc-5cba-414c-aeac-5c3f9b6701a0\scratchpad

14 candidates were built; three jurors scored them (LAB\critiques\jury-slop.md, jury-buyer.md, jury-craft.md).
Finalists (combined score): blueprint 7.8, transit 7.15, scope-builder 7.0, riso 6.95, instrument 6.9.
You are refining ONE finalist into a site the client can ship. You did not build it: read its code before
touching it, keep its world and its signature, and fix what the jury found. Refinement preserves; do not redesign.

## Read first
1. LAB\BRIEF.md — rules still apply (content truth, RAM rules, verify tool, quality floor, commit trailer).
2. Your candidate's sections in all three jury files (Top-5 entries + score rows + convergence/steals), and
   LAB\critiques\<name>.md if it exists. Builder's notes: LAB\notes\<name>.md.
3. The code in your worktree. Current screenshots: LAB\shots\<name>\.

## Priority order
A. Truth & copy (all finalists — the jury found these everywhere):
   - H1: lead with the plain offer (who / what incl. AI / where) in your world's voice. Do NOT use the
     "stand(s) on" pun or "built from the data(base) up" in the H1 — 9 of 14 candidates shared it. The brand idea
     may appear at most once elsewhere, briefly.
   - Rewrite section headings in your world's voice; these lab-stock phrases are banned: "What we build",
     "How a project runs", "What clients say/said", "Tell us what you need/want built", "Two builds…",
     "Read how we built it before you call us", "A small studio in Red Deer/Central Alberta", "Who you'll work with",
     "AI that does a real job". Delete the "A plinth is the block a sculpture/statue stands on…" paragraph.
   - Work: lead with the E-Commerce build (closer to what buyers buy); add a one-line "Relevant if…" per case study.
     The DSA tracker used an LLM step to refine search queries inside a pipeline — never label it an AI
     assistant/agent build.
   - Testimonials: verbatim text, but equal weight at body-large size (≤ 28px), attribution directly under each
     quote, no underlines/highlights on their metrics, never the biggest type on the page.
   - Process: describe how a project typically runs without new commitments the client hasn't made (no promised
     quotes/estimates in writing, no "as long as you want" support, no on-site visits). "We reply within 24 hours"
     is the client's own promise and may stay.
   - Hero: prefer an "Email us" button over printing the raw gmail address (keep the address in contact/footer).
B. Your candidate's specific fixes from the jury files (do the ones all/most jurors agree on first; when jurors
   conflict, choose what serves the buyer without breaking the world).
C. AI proof — add ONE concrete AI job, in your world's visual language, with a human check. Use the jury's steals:
   node-canvas's example (an order email → AI extracts fields → `sure: false` goes to a person),
   instrument's autonomy levels (Answers / Drafts / Acts, each saying where a person checks), concrete's
   "A typical job: In / Out / Check". Make the AI service copy name real chores (source-view's today → after
   style), and add scope-builder's "When we'd talk you out of it" line per service if it fits. Max 2 steals —
   don't dilute the world.
D. Hygiene: replace the default create-next-app favicon with an `app/icon.svg` of your brand mark; add an
   `app/opengraph-image.tsx` (next/og ImageResponse, your palette + offer line) and remove the dead
   `/og-image.png` reference; delete the boilerplate SVGs in `public/`; remove packages from package.json that
   nothing imports (check with grep first; run `npm uninstall`); visible focus + reduced motion still hold.

## Do not
- Invent clients, metrics, prices, founder name/photo, or stats. No new placeholder links.
- Add scroll-jacking, new heavy dependencies, or a second signature.
- Run dev/build/tsc/lint directly. Use verify.mjs only (at most 3 runs), and look at every sheet.

## Finish
Commit on your existing branch (`design/cand-<name>`) with message `<name>: refine — jury fixes` + trailer.
Append a "## Refinement" section to LAB\notes\<name>.md listing what you changed and what you deliberately didn't.
Final message: list of fixes applied (A–D), final report.json summary, remaining weaknesses, and anything the client
must confirm.
