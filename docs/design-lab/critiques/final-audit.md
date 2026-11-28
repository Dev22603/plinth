# Final pre-ship audit: 5 finalists

Scope: the refined commits on each `design/cand-<name>` branch (worktrees clean; no source file is newer than its
shots). Read: every desktop and mobile sheet, the filmstrips, the lineups, reduced-motion shots and report.json,
plus grep over `lib/site.config.json`, `components/` and `app/`. No builds were run.

## Checked on all five (all pass)
- report.json: build ok, 0 console errors, no mobile overflow, nothing hidden under reduced motion.
- Testimonials: all 3 match `base/web/lib/site.config.json` word for word (quote, name, role). Each sits at body
  size with its attribution directly under it.
- `contact.formUrl` (forms.gle/YrLw9kDyqBtEry948), `footer.email`, LinkedIn and both service areas are present and
  wired (form button plus `mailto:` in the hero or contact and in the footer).
- Every `#anchor` resolves to an existing id. There are no `href="#"` links, and null `live`/`demo` links stay hidden.
- `app/icon.svg` and `app/opengraph-image.tsx` exist. There is no favicon.ico and no `/og-image.png` reference. The
  OG font files are committed (blueprint `assets/og/*.ttf`, riso `app/fonts/*.woff`).
- package.json: every dependency is imported somewhere (react-dom is Next's peer dependency).
- No TODO, lorem, console.log or ts-ignore. No banned stock headings or banned words. No hard-coded stats,
  prices or guarantees in components.
- No "stand(s) on" pun in any H1. Blueprint uses the brand idea once ("What stands on it depends on what you
  need.", services lede), which the rules allow.
- DSA tracker: none of the five calls it an AI assistant or agent build. Each describes one LLM step that
  refines search queries.

**Client must confirm (applies to all five; none blocks shipping the design):**
- The testimonials are real and approved to publish.
- `meta.url` = `https://plinth.agency` is the domain you will deploy on. Canonical and OG image URLs resolve
  against it, so if it is wrong, social link previews break.
- Whether to swap the gmail address for a studio email.

---

## blueprint: SHIP
No blocking fixes. Desktop and mobile are clean. The hero drawing renders fully under reduced motion. The
"Issued" date is the build date on purpose (`components/Hero.tsx:8`).
- Client confirms: process stages A–E and their "You get" lines, and "a person checks" as a standing AI practice.

**Best thing about it:** it shows your software as a set of engineering drawings, so a buyer sees a planned,
careful build before they read a word.

## transit: SHIP-AFTER-FIXES
The layout is clean on desktop and at 390px. The blockers are process copy that makes promises the client hasn't
made (REFINE A forbids this):
1. `web/lib/site.config.json` → `process.title`: change "Five stops on every project" to "Five stops on a typical
   project". In `process.intro`, change "Every project runs this route, always in this order." to "Most projects
   run this route, in this order."
2. Same file → `process.steps[id=launch].body`: cut the post-launch promise, so it reads "We put it live and
   bring existing data across where there is some."
3. Same file → `process.steps[id=support].body`: make support optional, e.g. "If you want us to, we stay on for
   fixes, updates and new features." In `about.paragraphs[0]`, change "from the first call through support" to
   "from the first call to launch".
- Optional (not blocking): in the services strip map, "DSA Tracker" sits right after "Agents" on the red AI line.
  The copy states it had one LLM step, so this can stay.

**Best thing about it:** a transit map of your services that a visitor can read in seconds: which kinds of work
you do and how each project gets from first call to launch.

## scope-builder: SHIP
No blocking fixes. Everything renders cleanly. The mailto draft has a clipboard fallback if no email app opens.
- Client confirms: the deliverables the draft generator names (clickable prototype link, written audit, TestFlight
  builds, scored AI test set, running pipeline next to the manual process). Visitors will read them as offers.
- Optional: on mobile, the hero takes about 3.5 screens before "Email this draft". The sticky "View draft" bar
  covers this. A direct "Email us" link in that bar would shorten the path.

**Best thing about it:** a visitor answers three questions and gets a draft project plan they can email you,
so the first conversation starts with specifics.

## riso: SHIP
No blocking fixes. The desktop and mobile sheets are clean, and the Alberta map and job ticket render correctly.
- Optional: `components/ink/Ink.tsx` renders each display heading 2–3 times in the DOM (copies are aria-hidden).
  Screen readers are fine, but copy-paste and search indexing see repeated heading text. Moving the copies into
  `::before`/`::after` with `content: attr(data-text)` would fix it.
- Optional: the hero H1 is blank for about the first 300 ms (CSS print-pass intro). This is cosmetic and slightly
  delays first paint.
- Client confirms: "No run starts until you've signed off the proof" and the Brief → Delivery steps describe how
  you actually work.

**Best thing about it:** the most memorable look of the five, a two-colour print style, and it still states the
offer in plain words above the fold.

## instrument: SHIP
No blocking fixes. Desktop and mobile are clean. The live clock uses the real `America/Edmonton` zone, so the zone
label it shows comes from the browser's time-zone data, not from the code.
- Client confirms: "The person on your first call is the engineer who writes your code" and the FAQ "Who will I be
  talking to?" answer.

**Best thing about it:** the AI section makes the human check concrete: a slider shows how much the AI does on
its own and where a person approves the work.
