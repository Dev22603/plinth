# instrument — "Hardware"

Branch: `design/cand-instrument` · worktree `D:\Start-up 3\agency\.worktrees\instrument\web`

## Concept
The page is one piece of studio hardware: a warm-aluminium faceplate standing on a dark plinth (the footer).
At the top is a working control cluster. The SERVICE dial (APP / WEB / DATA) and the AI MODULE switch drive a
dot-matrix LCD that shows what Plinth builds and where AI plugs into each kind of build. Below it, long-form
content stays plain, readable text printed on the faceplate, framed by panel seams, a recessed "covers off"
chassis for the case studies, and the plinth at the bottom.

AI is framed as a module that plugs into the software you already run. That is the client's own wording
("wired into the software you already run"), so the device's structure says something true about the offer.

## Palette (6)
- `#e4e2dc` faceplate (warm powder-coated aluminium)
- `#d3d0c8` recessed panels / chassis
- `#171716` ink (print, black plastic)
- `#2a2927` graphite (plinth, LCD bezel, fader cap)
- `#b5bca0` reflective LCD glass (ink on it `#1c2216`)
- `#f25a1e` signal orange. Why orange: on Braun and lab gear, colour is reserved for function. Here it marks only
  the thing to press (Start a project) and things that are on (LEDs, dial pointer, fader index, the part of a
  schematic that took the most care). It is never used for text (it fails contrast on the grey).

## Fonts (Google, via next/font)
- Archivo (variable wdth + wght): headings at wdth 106, small printed legends at wdth 112–118, uppercase.
- Atkinson Hyperlegible Next: body copy.
- Doto (dot-matrix, ROND axis): only on readouts (hero LCD, AI fader readout, local clock, email readout).

## Signature
The hero instrument: a rotary SERVICE selector, the AI MODULE switch and the LCD readout. They are real inputs:
- Dial: native radio group (`fieldset`/`legend`, arrow keys work), visual knob is `aria-hidden`; you can also drag
  it with a pointer (follows the pointer, snaps to the nearest detent on release) or tap it to step to the next one.
- Switch: `button role="switch" aria-checked`.
- AI fader in the Services AI module: native `input type=range` (0–2, step 1) under a custom cap, with `aria-valuetext`.
  The detents are Answers / Drafts / Acts, each saying where a person checks the AI's work.
- The hero dial and switch also light the matching module LEDs further down the Services section (shared store).
Focus is visible on all of them (ink ring on the label/knob/cap via `:has(:focus-visible)`).

## Motion
- One authored moment: power-on. An inline head script marks `html[data-boot]` only when motion is allowed. The
  LCD starts dark, runs a dot self-test, then the dial sweeps APP → DATA → WEB, then the AI module switches on and
  its LED lights (~1.4 s). Any user input cancels it. There is a CSS fallback that reveals the LCD at 3.2 s if JS dies.
- Detents: Motion springs (stiffness 520–560, damping 34), with a hair of overshoot and no bounce. LCD redraws with
  a 2-step flicker per line.
- Keys press physically (translateY + shadow collapse). No scroll reveals, no parallax, no scroll-jacking.
- Reduced motion: no boot, springs jump, animations off; final state (WEB + AI on) shown immediately.

## Content changes (site.config.json)
- Added: hero, servicesIntro, per-service knob/stack/parts/readout, autonomy levels, workIntro, case-study
  stack + schematic (drawn only from facts in the prose), process (5 steps), about, faq, contact heading/body.
- Case studies: wording tightened, hype removed ("lightning fast", "deeply optimized"), facts unchanged.
- Testimonials verbatim. Form URL, email, LinkedIn and service areas kept. Old unsupported stats dropped.
- **Needs client confirmation:** the process steps and the FAQ answers about meeting in person / who you talk to
  are written from the brief ("founder-engineer led", "tested against real cases"); the "Usually includes"
  lists per service; the autonomy readout wording.

## Packages added
None (motion was already installed). Deleted the old components and the unused Next.js boilerplate SVGs.

## Verify runs
3 runs. Run 1 found a desktop layout bug (Tailwind v4 ships a `.table` utility, `display: table`, which
collided with my wrapper class and shrank the page). Fixed, along with a mobile email line break, Doto's colon
glyph (rebuilt as two CSS dots), and LCD lines captured blank mid-flicker. Runs 2 and 3: no console errors,
no mobile overflow, no text hidden under reduced motion.

## Known issues / weaknesses
- No real product screenshots exist, so the case studies rely on HTML schematics and prose. They are honest but
  less vivid than real UI would be.
- The middle of the page (services rows, case-study prose) is calm and text-led. That is a deliberate choice for
  readability, but it is quieter than the hero.
- The local clock shows whatever zone abbreviation the browser's tz data gives (the headless shots show "MDT").
- The knob's touch-action is none, so a swipe that starts on the knob turns it and does not scroll the page.
- Fader legend labels are mouse conveniences (`aria-hidden`); keyboard and AT users drive the native range.

## Refinement

Finalist #5 (combined 6.9). Refinement kept the world: warm-aluminium faceplate, one signal orange, Archivo / Atkinson /
Doto, the working hero device and its power-on sweep. Two verify runs; final report: build ok, 0 console errors,
no mobile overflow, nothing hidden under reduced motion.

### A. Truth and copy
- H1 is now the offer: "Custom software and AI for Alberta businesses." (the "…stands on." pun is gone). Sub names
  all four services incl. AI in its first sentence and keeps "you talk directly to the engineer writing your code".
  Hero keeps the "Email us" button; the raw address stays in contact and footer only.
- Section headings rewritten: "Three kinds of build, one AI module" (services), "AI for the work someone does by
  hand" (AI module), "Work, with the covers off", "From first call to launch", "In clients' words",
  "What working with us is like", "What should we build first?" (contact). All headings now live in the config.
- "Why it's called Plinth" and the statue paragraph are deleted. The about section is now what working with the studio
  is like: the first-call engineer, "Expect questions…" (how the work is done today), and the base-first order of work
  (the brand idea appears only there, once, without the word plinth). No founder name or photo.
- Work: E-Commerce leads. Each case has a "Relevant if…" line. The DSA tracker is never called an AI build: its AI
  LED is lit with the note "The AI here is one LLM step inside the data pipeline: it refines the search queries."
  Dropped the e-commerce paragraph that repeated the summary ("We engineered a complete e-commerce platform…").
- Testimonials verbatim, 20–24px body type, attribution directly under each quote, no highlights.
- Process cut from 5 to 4 steps with no new commitments: "Written scope" became "Scope" ("We agree on what gets built
  first…"), "plan the next round with you" removed, test + launch merged.
- FAQ: the in-person-meeting answer now says clients elsewhere work over video and email. Added two questions whose
  answers are already true in the config: "Will the AI do things without anyone checking?" (autonomy levels) and
  "Can one app work on both iPhone and Android?" (Flutter service).

### B. Jury fixes
- Static legend under the device lists all four modules (APP Mobile apps / WEB Web platforms / DATA Data pipelines /
  AI AI features) at 13/15.5px; its LEDs mirror the dial and switch. The power-on sweep is unchanged.
- The AI MODULE switch now has a link right under it, "See how a person checks the AI", that jumps to the fader (#ai).
- Mobile scroll trap fixed: knob is `touch-action: pan-y`; the pointer is captured only after an 8px move, and a
  mostly vertical touch move is released to the page. A scroll that starts on the knob no longer cancels the boot.
- Device scaled up (hero columns 0.9fr / 1.1fr: ~632px at 1440, was ~525). LCD lines clamp 18–22px, title to 36px,
  status 15px; knob 166px (was 150).
- Dead bands closed: section padding is clamp(56px, 6.5vw, 96px) (was up to 144px), and the last case and last quote
  drop their bottom padding.
- Legends: `.label` 12.5px/700, `--ink-2` darkened to #403e3a (8:1 on the faceplate); switch/fader/schematic legends
  raised to 12–12.5px.
- Process ruler: 4 columns at 17px / 36ch on desktop, 2 columns under 1100px, vertical ruler on phones.
- Instrument language carried below the hero: each case study's chassis has a "Modules used" LED strip (lit = used,
  unlit = struck through); each testimonial sits on the module plate it speaks to (WEB / APP / DATA), and the hero dial
  lights that plate's LED.

### C. AI proof (2 steals, in the LCD language)
- The fader's LCD now plays a concrete job per setting as In / Out / Check (concrete's box), with node-canvas's order
  email for Drafts: "Order emails become order records. A person approves each one." In: an order email with a PDF;
  Out: a draft order (customer, items, quantities, ship-to); Check: a person approves it, unsure fields are flagged.
  Answers and Acts have their own examples. The three readouts share one grid cell so the panel never jumps.
- AI service body names real chores (retyping order details from emails, answering the same staff questions).

### D. Hygiene
- `app/icon.svg` (the block-on-base mark on graphite, with an orange "on" LED); default `favicon.ico` deleted.
- `app/opengraph-image.tsx`: faceplate card with the offer line, the four-module legend and the dark plinth strip.
  Twitter card set to summary_large_image. No `/og-image.png` reference remained; `public/` already gone.
- Uninstalled unused `gsap`, `@gsap/react`, `lenis`, `@vercel/analytics` (grep: no imports).
- Focus rings and reduced motion unchanged and still verified.

### Deliberately not done
- No "When we'd talk you out of it" lines, "You get" column or today→after diffs: two steals max.
- No founder name/photo, no ownership/maintenance/pricing/AI-data FAQ answers (nothing in the config supports them).
- Kept the H2-left / lede-right section head and the FAQ accordion (refinement, not redesign).
- The impeccable detector flags the keycap bottom lips (`inset 0 -3px` / `-6px`) and the faceplate's 1px edge as
  "side-tab"; they are the physical key/edge rendering of this world, not accent bars, so they stay.
- OG image uses next/og's default font (Archivo can't be loaded there without a runtime font fetch).

### Client must confirm
- Testimonials (Marcus Holt / Fynlo, Priya Nair / Stackform, Jordan Ellis / Circula) are real and linkable.
- "The person on your first call is the engineer who writes your code" / FAQ "Who will I be talking to?".
- Process steps (esp. the launch walkthrough) and the fader examples (return-window question, order emails, supplier
  invoices) are labelled as examples, but the client should be comfortable offering each.
- Studio email (gmail address) and the plinth.agency domain shown on the OG card.
