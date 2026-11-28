# Plinth redesign: type pairings and copy positioning

Research date 2026-11-26. Everything marked **verified** was checked this session:
Google families against `web/node_modules/next/dist/compiled/@next/font/dist/google/font-data.json`
(Next 16.1.6, the installed version), Fontshare via its live API and downloaded zips, Velvetyne and
Collletttivo via their GitLab/GitHub repos (LICENSE files read), uncut.wtf via its `fonts.json`.

---

## Part 1: Typography

### 1.0 Faces to avoid (beyond the brief's list)
Brief's list: Inter, Geist, Space Grotesk, Space Mono, DM Sans, Outfit, Poppins, Manrope, Plus Jakarta
Sans, Playfair Display, Instrument Serif, Fraunces, JetBrains Mono.

Also overused by AI-generated and template sites in 2025-26:
- **Fontshare's top four:** Satoshi, General Sans, Cabinet Grotesk, Clash Display/Grotesk (plus Chillax).
  The current site's tokens are named for Cabinet Grotesk and Satoshi, but `app/layout.tsx` actually loads **Outfit**.
- **Startup sans:** Syne, Unbounded, Sora, Figtree, Lexend, Urbanist, Montserrat, Raleway, Work Sans, Instrument Sans,
  Mona Sans (common on dev-tool sites), Bricolage Grotesque (rising fast, so use it with care).
- **"Luxury/editorial" defaults:** Cormorant (Garamond), DM Serif Display, Libre Baskerville, Lora, EB Garamond.
- **Poster/retro clichés:** Bebas Neue, Anton, Archivo Black, Press Start 2P, VT323.
- **Monos:** Geist Mono, Fira Code, Roboto Mono, DM Mono, Source Code Pro, IBM Plex Mono (fine, but expected).

### 1.1 Loading recipe (applies to every pairing)
**Google (`next/font/google`)** — the export name is the family with spaces replaced by `_`.
- Variable families: **omit `weight`**. Only then can you pass `axes: [...]` for non-`wght` axes
  (the validator errors if `weight` is set alongside `axes`).
- Static families: `weight` is **required**. `subsets` is required while `preload` is on (the default).
```ts
// app/(variants)/editorial/fonts.ts  — call at module scope, assign to const
import { Newsreader } from "next/font/google";
export const body = Newsreader({
  subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"],
  variable: "--font-body-src", display: "swap",
});
```
**Self-hosted (`next/font/local`)** — `path` is relative to the file that calls `localFont`.
```ts
import localFont from "next/font/local";
export const display = localFont({
  src: [
    { path: "../../fonts/switzer/Switzer-Variable.woff2",       weight: "100 900", style: "normal" },
    { path: "../../fonts/switzer/Switzer-VariableItalic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-display-src", display: "swap",
});
```
**Tailwind v4 wiring:** put `${display.variable} ${body.variable} ${mono.variable}` on `<html>` or the variant
wrapper, then add this to `globals.css`:
```css
@theme inline {
  --font-display: var(--font-display-src), system-ui, sans-serif;
  --font-body:    var(--font-body-src), system-ui, sans-serif;
  --font-mono:    var(--font-mono-src), ui-monospace, monospace;
}
```
**For 12 parallel variants:** import each direction's fonts only in that variant's `layout.tsx` or `page.tsx`,
never in the root layout. Otherwise every route preloads about 30 font files.

**Fontshare specifics (verified):**
- Zip download: `https://api.fontshare.com/v2/fonts/download/<slug>` (returns `application/zip`).
  Web files are at `<Name>_Complete/Fonts/WEB/fonts/<Name>-Variable.woff2` and `-VariableItalic.woff2`.
- CDN CSS: `https://api.fontshare.com/v2/css?f[]=<slug>@1,2&display=swap`. `@1` is the variable roman and `@2`
  is the variable italic. You can also list explicit weights, e.g. `@400,600`.
  Combining several `f[]=` params in one URL was flaky: `switzer`+`tabular` dropped Tabular. Use one link per
  family, or self-host.
- **ITF Free Font License v2.0** (dated 17 Aug 2026, read from the zip's `License/FFL.txt`):
  - Free for personal and commercial use in any medium.
  - "You may self-host the Font Software on your own servers… Self-hosting by end users is permitted and recommended."
  - It **forbids modification, which explicitly includes "subsetting, format conversion"**. Ship the provided
    `.woff2` untouched: no glyphhanger or fonttools subsetting. `next/font/local` does not alter the files, so it is fine.
  - It forbids giving the files to "external designers, agencies, contractors". **Agency gotcha:** when Plinth
    uses an FFL font on a *client's* site, the client must download its own copy from Fontshare.
  - It forbids offering the font as a selectable font in a SaaS or template editor.
- Not every Fontshare font is FFL: **Roundo** is SIL OFL (API `license_type: sil_ofl`, and the zip contains `OFL.txt`).

**Indie sources (verified):**
- **Velvetyne:** OFL. The site currently shows a strike banner that blocks the font pages, so use the GitLab
  repos at `gitlab.com/velvetyne/<repo>`, where LICENSE.txt files were read. Le Murmure has Reserved Font
  Names, so don't modify it and keep the name.
- **Collletttivo:** OFL. Every font repo at `github.com/collletttivo/<slug>` is tagged OFL-1.1, and the site
  asks you to credit Collletttivo or the designer.
- **uncut.wtf:** a catalogue, not a foundry. `fonts.json` lists 163 fonts with no license field and links
  each `dl` to the origin, so **licenses vary and need checking per font**. It also lists Geist, Instrument
  Sans/Serif and Fraunces, so being on uncut does not make a face distinctive.
- **Open Foundry** (open-foundry.com, run by Magic as a Service): a curator. Each font page shows OFL and links
  out to the origin (e.g. Bluu Next goes to velvetyne.fr). It lists Inter, Poppins and Roboto, so use it for
  discovery and download from the origin.

---

### 1.2 The 12 pairings

#### 1. Swiss engineering — Switzer + Tabular (Fontshare)
- **Display + body:** Switzer, variable wght 100–900, with a variable italic.
  **Utility:** Tabular, a monospace, variable 300–700 with italics.
- **Why:** Switzer is a neo-grotesk in the Akzidenz/Helvetica line by Jérémie Hornus. He also co-designed
  Tabular, so the mono matches its proportions. Set the type tight, on a strict grid with hairline rules.
  Use Tabular for specs, timelines and line numbers. It reads as engineered and unfussy.
- **License:** ITF FFL v2.0 for both.
- **Load:** download `…/download/switzer` and `…/download/tabular`. Self-host:
  - `Switzer-Variable.woff2` + `Switzer-VariableItalic.woff2` with `weight: "100 900"`
  - `Tabular-Variable.woff2` with `weight: "300 700"`
- **Google-only alternative:** `Host_Grotesk` (variable 300–800, italics) + `Fragment_Mono`
  (static: `weight: "400"`, `style: ["normal","italic"]`). Fragment Mono is a Helvetica-derived mono.

#### 2. Technical drawing / blueprint — Format 1452 + Barlow + Chivo Mono
- **Display:** Format 1452 (Velvetyne), a single Medium (500) weight. **Body:** Barlow (Google).
  **Annotation:** Chivo Mono (Google).
- **Why:** Format 1452 is "a DIN-like typeface built with modules, without any optical corrections", which
  is close to ISO/DIN drafting lettering. Barlow's low-contrast, slightly rounded grotesk comes from
  California highway signage, the same signage family as DIN. Chivo Mono goes down to wght 100, so hairline
  dimension callouts can match blueprint line weights.
- **Glyph check (verified):** Format 1452 has no `→` or `×`. Set dimensions like "1200 × 800" in Chivo Mono.
- **License:** OFL for all three.
- **Load:**
  - Format 1452: self-host `https://gitlab.com/velvetyne/format-1452/-/raw/master/fonts/webfonts/Format_1452.woff2`
    with `weight: "500"`.
  - `Barlow({ weight: ["400","500","600"], style: ["normal","italic"], subsets: ["latin"] })` — static, 100–900 available.
  - `Chivo_Mono({ subsets: ["latin"], style: ["normal","italic"] })` — variable 100–900.

#### 3. Editorial — Sprat + Newsreader + Schibsted Grotesk
- **Display:** Sprat (Collletttivo), a variable serif. **Body:** Newsreader (Google).
  **Kickers/UI:** Schibsted Grotesk (Google).
- **Why:** A magazine stack. Sprat's width axis runs from Condensed to Extended, so headlines can be fitted
  to the column. Newsreader is Production Type's news text face, and its optical-size axis lets the same
  family serve 14px body and 64px pull quotes. Schibsted Grotesk was drawn for a Nordic newspaper group and
  suits bylines, kickers and nav.
- **License:** OFL for all three.
- **Load:**
  - Sprat: self-host `https://raw.githubusercontent.com/collletttivo/sprat/HEAD/fonts/SpratVF.woff2`
    (statics in `fonts/` too).
  - **Gotcha (verified with fontTools):** Sprat's axes are non-standard: `wdth` 100–200 and **`wght` 10–200**.
    Declare `weight: "10 200"` plus `declarations: [{ prop: "font-stretch", value: "100% 200%" }]`.
    Then use `font-weight: 140; font-stretch: 160%`. Tailwind's `font-bold` (700) clamps to Black.
  - `Newsreader({ subsets:["latin"], style:["normal","italic"], axes:["opsz"] })` — variable: wght 200–800, opsz 6–72.
  - `Schibsted_Grotesk({ subsets:["latin"], style:["normal","italic"] })` — variable 400–900.

#### 4. Playful-industrial — Big Shoulders + Apfel Grotezk + Kode Mono
- **Display:** Big Shoulders (Google). **Body:** Apfel Grotezk (Collletttivo). **Utility:** Kode Mono (Google).
- **Why:** Big Shoulders is a condensed Chicago-industrial gothic. On Google it is now one family with an
  `opsz` axis (10–72); the old Display/Text split is gone from the font data. Apfel Grotezk is round and
  friendly with an exaggerated x-height, which plays against the hard condensed caps. Kode Mono is a
  squarish mono for labels and stamps. Pair it with stencil-cut cards and crate-label numbering.
- **License:** OFL.
- **Load:**
  - `Big_Shoulders({ subsets:["latin"], axes:["opsz"] })` — variable 100–900. No italics.
  - Apfel: self-host from `https://github.com/collletttivo/apfel-grotezk/tree/HEAD/fonts`.
    Weights, verified from usWeightClass: `Regular` 400, `Mittel` 500, `Fett` 700, `Satt` 900.
    `Brukt` is a cut-out, low-ink variant, not a light weight.
  - `Kode_Mono({ subsets:["latin"] })` — variable 400–700.

#### 5. Terminal — Martian Mono + Commit Mono
- **Display:** Martian Mono (Google). **Body/code:** Commit Mono (found via uncut.wtf).
- **Why:** Use mono throughout, and get the contrast from width. Martian Mono has a `wdth` axis (75–112.5),
  so headings go wide and heavy (wdth 112.5, wght 800). Commit Mono is a neutral, anonymous code face that
  stays calm in long paragraphs. Pair it with a prompt-style nav (`~/work`), a blinking caret and keyboard
  shortcuts.
- **License:** OFL. Commit Mono's `LICENSE-FONT` was read. The repo's MIT `LICENSE` covers the website code only.
- **Load:**
  - `Martian_Mono({ subsets:["latin"], axes:["wdth"] })` — variable wght 100–800. No italics.
  - Commit Mono: the release zip (`github.com/eigilnikolajsen/commit-mono/releases/download/v1.143/CommitMono-1.143.zip`)
    contains only OTF/TTF in 400/700 regular and italic. A variable woff2 is in the repo at
    `src/fonts/fontlab/CommitMonoV143-VF.woff2` (verified: wght 200–700, plus an `ital` 0–1 axis). Use it with
    `weight: "200 700"`, or convert the OTFs to woff2, which OFL allows.
- **Google-only alternative body:** `Atkinson_Hyperlegible_Mono`, variable 200–800 with italics.

#### 6. Japanese-minimal — Zen Old Mincho + Zen Kaku Gothic New + M PLUS 1 Code (all Google)
- **Why:** Drawn by the same designer (Yoshimichi Ohira), so the serif headings and the gothic body share
  rhythm. Pair them with generous ma (negative space), vertical rules, and small M PLUS 1 Code captions.
  It feels calm and precise. Use Latin-only copy; the Japanese glyphs are only there for the cultural reference.
- **License:** OFL.
- **Load:** these are static CJK families, so `weight` is required.
  - `Zen_Old_Mincho({ weight:["400","700","900"], subsets:["latin"] })`
  - `Zen_Kaku_Gothic_New({ weight:["300","400","500"], subsets:["latin"] })`
  - `M_PLUS_1_Code({ subsets:["latin"] })` — variable 100–700.
  - The font data lists no `japanese` subset. Preloading `latin` keeps payloads small.

#### 7. Retro-computing — VG5000 + Atkinson Hyperlegible Next + Sixtyfour
- **Display:** VG5000 (Velvetyne). **Body:** Atkinson Hyperlegible Next (Google).
  **Effect face:** Sixtyfour (Google), for counters and chips.
- **Why:** VG5000 is drawn from the 1984 Philips VG5000 home computer: pixel-born, with contemporary twists
  and 519 glyphs. Sixtyfour has `SCAN` (scanline) and `BLED` (phosphor bleed) axes you can animate on hover.
  Atkinson keeps the body readable, which retro sites usually get wrong. Avoid Press Start 2P and VT323.
- **License:** OFL.
- **Load:**
  - VG5000: self-host `https://gitlab.com/velvetyne/vg5000/-/raw/master/fonts/webfonts/VG5000-Regular_web.woff2`
    with `weight: "400"`.
  - `Atkinson_Hyperlegible_Next({ subsets:["latin"], style:["normal","italic"] })` — variable 200–800.
  - `Sixtyfour({ subsets:["latin"], axes:["BLED","SCAN"] })` — BLED 0–100, SCAN −53–100.
    Alternative: `Workbench`, which has the same axes.

#### 8. Brutalist — Mattone + Uncut Sans + Necto Mono
- **Display:** Mattone Black (Collletttivo). **Body:** Uncut Sans (uncut.wtf). **Utility:** Necto Mono (Collletttivo).
- **Why:** Mattone is very wide, with curves "as round as they can be". Set in uppercase at viewport width on
  a raw grid with thick borders, it suits the current pink/yellow/teal palette and does not look like
  Cabinet Grotesk. Uncut Sans is a sober grotesk for body text. Necto Mono's designer calls it "an aseptic
  font designed for any kind of visual mutiny", which fits labels and table headers.
- **License:** OFL. Uncut Sans `LICENSE.txt` was read, and its GitHub API license reads "NOASSERTION" only
  because the file is non-standard.
- **Load:**
  - `github.com/collletttivo/mattone/…/fonts/Mattone-{Regular,Bold,Black}.woff2`
  - `github.com/kaspernordkvist/uncut_sans/…/Webfonts/UncutSans-Variable.woff2` — wght 300–700. Its `ital` axis
    is odd (0–11), so use the static `*Italic.woff2` files for italics.
  - `github.com/collletttivo/necto-mono/…/fonts/NectoMono-Regular.woff2` — Regular only.
- **Google-only alternative:** `Archivo({ subsets:["latin"], axes:["wdth"] })`. Use wdth 125 and wght 900 for
  display, wdth 100 for body, and `Courier_Prime({ weight:["400","700"] })` for the raw typewriter accent.

#### 9. Soft-tactile — Roundo + Rethink Sans + Reddit Mono
- **Display:** Roundo (Fontshare, but **OFL**). **Body:** Rethink Sans (Google). **Utility:** Reddit Mono (Google).
- **Why:** Roundo is a rounded geometric with reverse contrast, so it is top-heavy and looks squeezable.
  It is made for on-screen headlines. Rethink Sans is a crisp screen sans with italics. Pair them with large
  radii, inner shadows, pressed-button states and pastel clay colours. It is friendly without the childishness
  of Fredoka or Quicksand.
- **License:** OFL for all three.
- **Load:**
  - Roundo: download `…/download/roundo` and self-host `Roundo_Complete/Fonts/WEB/fonts/Roundo-Variable.woff2`
    with `weight: "200 700"`. No italic.
  - `Rethink_Sans({ subsets:["latin"], style:["normal","italic"] })` — variable 400–800.
  - `Reddit_Mono({ subsets:["latin"] })` — variable 200–900.

#### 10. Luxury-restraint — Boska + Albert Sans
- **Display:** Boska (Fontshare). **Body/UI:** Albert Sans (Google).
- **Why:** Boska is a Didone with a calligraphic flourish, drawn for large editorial headlines, and its italic
  is striking. Albert Sans is a quiet Scandinavian geometric. Set it at 300–400 with 0.08em tracking on
  small caps labels. The luxury comes from restraint: one size jump, a lot of white space, no gradients.
  It avoids the Cormorant and Playfair clichés.
- **License:** Boska is ITF FFL v2.0. Albert Sans is OFL.
- **Load:**
  - Boska: download `…/download/boska` and self-host `Boska-Variable.woff2` + `Boska-VariableItalic.woff2`
    with `weight: "200 900"`.
  - `Albert_Sans({ subsets:["latin"], style:["normal","italic"] })` — variable 100–900.
- **Google-only alternative display:** `Bodoni_Moda({ subsets:["latin"], style:["normal","italic"], axes:["opsz"] })`
  — opsz 6–96, wght 400–900.

#### 11. Kinetic-poster — Anybody + Familjen Grotesk + Azeret Mono
- **Display:** Anybody (Google). **Body:** Familjen Grotesk (Google). **Utility:** Azeret Mono (Google).
- **Why:** Anybody's `wdth` runs from 50 to 150, the widest range of any font checked here. Animate
  `font-stretch` or `wdth` with `motion` on scroll, so a headline can squeeze from ultra-condensed to extended.
  Familjen Grotesk is slightly quirky and keeps body text grounded. Azeret Mono suits running tickers.
  For static poster moments, use Le Murmure (Velvetyne, OFL, Reserved Font Names):
  `https://gitlab.com/velvetyne/murmure/-/raw/main/fonts/webfonts/LeMurmure-Regular.woff2` (usWeightClass 600).
  Le Murmure has no `→` or `×`.
- **License:** OFL.
- **Load:**
  - `Anybody({ subsets:["latin"], style:["normal","italic"], axes:["wdth"] })` — wght 100–900.
  - `Familjen_Grotesk({ subsets:["latin"], style:["normal","italic"] })` — variable 400–700.
  - `Azeret_Mono({ subsets:["latin"] })` — variable 100–900.
- **Motion tip:** animate `fontVariationSettings: '"wdth" 50'` to `'"wdth" 150'`. Reserve the line height
  and width so the layout doesn't shift (CLS).

#### 12. Scientific instrument — Doto + B612 + B612 Mono
- **Readouts/display:** Doto (Google). **Body:** B612 (Google). **Data:** B612 Mono (Google).
- **Why:** B612 was designed for Airbus cockpit displays, for legibility on instrument screens, which is a
  real lineage rather than a pastiche. Doto is a dot-matrix face with a `ROND` axis (square to round dots),
  for LED-style counters, status lines and section numbers. Pair it with gridded panels, tick-mark scales
  and calibration labels.
- **License:** OFL.
- **Load:**
  - `Doto({ subsets:["latin"], axes:["ROND"] })` — wght 100–900.
  - `B612({ weight:["400","700"], style:["normal","italic"], subsets:["latin"] })` — static.
  - `B612_Mono({ weight:["400"], subsets:["latin"] })`
- **Alternative readout:** Fontshare `segment`, an LCD display face (ITF FFL).

**Source mix:**
- Google: 21 primary families, plus the alternatives named above.
- Fontshare: Switzer, Tabular, Boska and Segment (FFL), plus Roundo (OFL).
- Velvetyne: Format 1452, VG5000, Le Murmure.
- Collletttivo: Sprat, Apfel Grotezk, Mattone, Necto Mono.
- uncut.wtf finds: Commit Mono, Uncut Sans.

---

## Part 2: Copy positioning (1–3 person studio, 2026)

### 2.0 The position in one paragraph
By 2026, buyers have seen a wave of "AI agencies" that are prompt wrappers with a landing page. A small
studio is credible when it sells **software that works, with AI as one feature inside it**. That feature sits
on the same database, logins, permissions, logging and tests as everything else.

The size of the studio is an advantage when stated plainly:
- You talk to the people writing the code.
- Scope is fixed per phase.
- The client owns the repository and the accounts.
- The studio is close enough to sit in on how the work is done today (Red Deer and Edmonton).

Only claim what the two case studies and your process can back up.

### 2.1 Eight headline/subhead angles
None of these use the banned words, "It's not X, it's Y" constructions, or "No X. No Y. No Z." triads.

1. **The spreadsheet angle**
   H: *Software for the parts of your business that still run on spreadsheets.*
   S: We're a small studio in Red Deer. We build web apps, mobile apps and the data plumbing between them,
   and we add AI where it saves someone time.
2. **The Monday-chore angle**
   H: *Tell us what you still do by hand every Monday.*
   S: Copying numbers between systems, building the weekly report, sorting the shared inbox. We write the
   software that does it, with a person signing off on anything that matters.
3. **AI as a feature**
   H: *AI features, built into software that already works.*
   S: Search that understands how your customers phrase things. Answers drawn from your own documents, with
   the source linked. Both run on the same database, logins and permissions as the rest of your app.
4. **Ownership**
   H: *You own all of it.*
   S: We work in your repository, your cloud account and your API keys from day one. When the project ends,
   you keep everything, including the prompts.
5. **Founders / first version**
   H: *A first version you won't have to throw away.*
   S: For founders who need something people can sign into. Logins, roles, an admin side and a database
   designed up front, so version two builds on version one.
6. **Honest about AI**
   H: *We'll tell you which parts need a language model.*
   S: Some problems need one. Plenty need a clean table and a scheduled job. We scope both, price both,
   and recommend the cheaper one that does the job.
7. **The work as proof**
   H: *Read how we built it before you call us.*
   S: Two projects, written up properly: the schema, the auth, the scraping, and the step where an LLM did
   useful work. If that's how you'd want your project handled, get in touch.
8. **Local**
   H: *A software studio in Central Alberta.*
   S: Based in Red Deer, working with founders and businesses in Red Deer and Edmonton. Same time zone, and
   we can come and watch how the work gets done today before we write a line.

### 2.2 Describing AI work plainly
**Lead with the job. Name the tech second, if at all.**
- *An assistant that answers questions from your own manuals and policies, and links the page it used.*
- *A search box that understands "invoices from the Calgary supplier last spring".*
- *Reads emailed PDFs (invoices, work orders, intake forms), fills in the fields in your system, and flags
  the ones it isn't sure about for a person.*
- *Drafts the weekly report from your sales and job data. Someone checks it, then it goes out.*
- *Sorts incoming support email by topic and urgency and writes a first reply your team can edit.*
- *Turns call notes into the right fields in your CRM.*
- *Cleans up a messy product spreadsheet into consistent listings.*
- *A job that checks supplier sites every morning and messages you when a price crosses your limit.*
  This is the plain version of "agent".
- *Tags and categorises thousands of records, as we did with company tags in the DSA tracker.*

**Jargon to plain English:**
| Instead of | Say |
|---|---|
| RAG / knowledge assistant | answers from your own documents, with sources |
| agentic workflow | a job that runs on a schedule, takes these steps, and asks a person when unsure |
| LLM integration | uses a language model (the tech behind ChatGPT and Claude) to … |
| data pipeline | your numbers collected and cleaned automatically, every night |
| intelligent automation | name the chore |
| scalable / robust | say what it handles, or drop the word |

**Further words to drop:**
- transform, revolutionize, harness, leverage, empower, unlock, streamline, effortless
- next-gen, game-changing, world-class, innovative, AI-first, 10x, "in today's fast-paced…"
- lightning fast, pixel-perfect, digital transformation

**Process lines that build trust.** Only publish the ones you will actually do:
- *Before we build an AI feature, we collect real examples from your business and agree what a correct
  answer looks like. It ships when it passes, and we re-run that check when the model changes.*
- *Every model call is logged with its cost. You see a monthly running-cost estimate before you approve the build.*
- *Where a wrong answer is expensive, a person approves the output before it goes anywhere.*
- *We can switch model providers without rebuilding the feature.*
- *Your data stays in your accounts. We use API terms that don't train on it, and we show you the setting.*

### 2.3 Engagement model and CTA wording
Plinth-flavoured stage names are optional; plain names in brackets.
1. **First call** (free, 30 min) — *"Tell us the problem. We'll tell you if we're the right people for it."*
2. **Groundwork** (scoping, fixed fee) — *"About two weeks. We map the workflow, design the data model, try
   the riskiest piece on your real data, and hand you a written plan with a fixed quote. The plan is yours
   even if you build it elsewhere."*
3. **Build** (fixed price per phase) — *"Delivered in phases with a fixed price each. You see working software
   every week or two and have repo access the whole time."*
4. **Upkeep** (monthly, cancel anytime) — *"Updates, monitoring, model-cost checks and small changes."*
5. Optional **AI pilot** — *"Two weeks, one AI feature, tested against your own examples, with a pass bar
   agreed in writing before we start."*

Fill in prices as ranges, e.g. "from $X". Don't publish a number you won't honour.

**CTAs:**
- Primary: **Describe the problem** · **Book a 30-minute call** · **Ask for a fixed quote**
- Low-friction: **Show us the weekly chore** · **Send us the messy version**
  Form helper text: *"Paste the spreadsheet, the email thread or your rough notes. We'll work out the shape."*
- Secondary: **Read how we built the DSA tracker →**
- After-submit line: *"We reply within one business day, usually with two or three questions. If we're not the
  right fit, we'll say so and suggest who is."* The config currently promises 24 hours; keep whichever is true.
- Avoid: "Let's build something amazing", "Get started today", "Transform your business".

### 2.4 Honest proof points (from the real case studies only)
**DSA progress tracker**
- One Next.js + PostgreSQL app that tracks progress across **three platforms**: LeetCode, GeeksforGeeks and Code360.
- **LLM used inside a data pipeline:** problem sheets gathered through search APIs, with an LLM refining
  the search queries to build the dataset. This is the strongest proof of the AI claim, because it shows a
  language model doing practical work rather than chatting.
- **Getting data that has no API:** company tags pulled from a browser extension's network responses.
  This shows you can integrate awkward sources, which is what most SMB automation turns out to be.
- A relational schema designed for multi-source progress, with infinite scroll and detail modals on the front end.

**E-commerce platform**
- **Two products in one:** a customer storefront and an admin dashboard with separate workflows.
- **JWT authentication and role-based access control**, so admin routes aren't exposed to customers.
- A **PostgreSQL schema designed from scratch** with referential integrity, covering carts, orders and
  multi-address profiles.

**What these prove:** data modelling, auth and permissions, scraping and integration, and practical LLM use in a pipeline.

**What they don't prove yet:**
- Flutter or mobile delivery.
- RAG assistants or agents shipped for a client.
- Production scale or performance numbers.
- Named clients.

Phrase services in those areas as *"what we build"* rather than *"what we've delivered"*.

**Cheap ways to close the gaps:**
- Label each project honestly as "Studio project" or "Client project".
- Add a repo link, screenshots or a 60-second screen recording. Both `links` are `null` today.
- Add a short "what was hard" note to each case study.
- Ship one small public AI demo, e.g. "ask questions about our case studies", answered with citations.
- Build a small Flutter sample app.

### 2.5 Flags in the current content (`web/lib/site.config.json`)
- **Testimonials are live:** `testimonials.show: true`. The three quotes name people and companies (Fynlo,
  Stackform, Circula) and give metrics ("half the time", "user base tripled", "20+ hours") that appear nowhere
  else in the repo. Unless they are real and approved, set `show: false` before launch.
- **Unsupported claims:** "lightning fast" and "deeply optimized" (DSA tracker), and "scalable … you can
  depend on" (footer). Replace them with the concrete facts above, or add a measured number.
- **Fonts:** `app/layout.tsx` loads **Outfit**, which is on the avoid list, under the `--font-cabinet` variable.
