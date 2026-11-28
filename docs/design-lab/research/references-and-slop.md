# Plinth: reference board, AI-slop blacklist, conversion notes

Research date: 2026-11-26. Every site below was fetched live on that date (or confirmed by search where the
site blocks bots). Fonts and hex colours come from the live HTML and CSS, not from memory. Motion notes are
marked *(verified)* only where a fetched page or award write-up describes them; anything else is labelled
*(unverified)* and should be checked in a browser before anyone quotes it.

Key: **Type** = typefaces in the live CSS · **Hero** = opening thesis · **Moment** = signature
interaction · **Work** = how case studies are shown · **AI** = how AI capability is shown · **Steal** =
what Plinth could learn from it.

---

## 1. Reference board (20 sites, 6 aesthetic families)

### A. The engineer's notebook: text first, writing as proof
The page is a single column of links and prose, and the person is the brand. This is the best fit for a solo
studio, but it depends on having real writing or projects to list.

1. **Rauno Freiberg** — https://rauno.me
   Type: custom body face + Georgia + JetBrains Mono. Hero: one line ("Estonian interaction designer working
   with Vercel…") followed by a 7-line manifesto ("Make it fast." … "Make it."). Moment: the Email control
   copies the address and shows "Copied" *(verified)*; the /craft pages hold interaction experiments.
   Work: projects sit on a separate page, and the homepage only links to them. Steal: a short, opinionated
   manifesto in place of a "values" card grid.
2. **Paco Coursey** — https://paco.me
   Type: Söhne + Newsreader (serif italics for emphasis). Hero: "*Crafting interfaces*. Building polished
   software and web experiences." Work: each project is a linked name and a one-line description (cmdk,
   Next Themes), and it links to GitHub, where you can check it. Steal: the "Building / Projects / Writing /
   Now" structure. A "Now" section is a natural place for an honest availability line.
3. **Emil Kowalski** — https://emilkowal.ski
   Type: a serif, an *inline* serif for accents, a sans and a mono. Hero: "Design Engineer" with a dated "Today"
   status. Work: four projects (Sonner, Vaul, animations.dev) plus seven essays, including ones on animation
   restraint and AI and taste. Steal: essays that show judgement do the job a "Why choose us" grid tries to do.
4. **Answer.AI** — https://www.answer.ai
   Type: Open Sans on Bootstrap, plain on purpose. Hero: "Practical AI R&D". Layout: a reverse-chronological
   post list with lowercase tag filters (ai, coding, open-source). AI: every claim is a release you can
   inspect (ModernBERT, FastHTML, rerankers) with a write-up and code. Steal: "show the shipped artefact".
   A Plinth "Lab" log of small AI builds with links would be strong proof.
5. **Parlance Labs (Hamel Husain)** — https://parlance-labs.com
   Hero: "Learn to build AI that works in production." AI: authority comes from teaching evals ("4,500
   Engineers and PMs… have taken our course"), backed by the essay *Your AI Product Needs Evals*
   (hamel.dev). Steal: put AI credibility in *method* (evals, error analysis) rather than in adjectives.

### B. Studio as instrument: dark, technical, its own type
Studios whose own tooling or typefaces are the brand. Caution: near-black with one hot accent is a known
AI default (see the blacklist, V3). These sites get away with it because of what they own, not the palette.

6. **basement.studio** — https://basement.studio
   Type: Geist + Geist Mono (the About section says they designed Geist) plus a custom display face. Colour:
   #ff4d00 orange on near-black. Hero: "A digital studio & branding powerhouse making cool shit that
   performs". Work: four selected projects, each with an outcome line ("Daylight… sold out inventory in
   hours"). Clients appear as a comma-separated run of inline links instead of a logo marquee. AI: the site
   has a machine-readable mirror under /ai/ ("Services machine view", "read as human" toggle) and .md
   versions of case studies. Awwwards SOTD Apr 25 2025, FWA SOTD Mar 29 2025. Steal: the inline client list,
   and a human/agent view toggle as a quiet AI-fluency signal.
7. **Darkroom Engineering** — https://darkroom.engineering
   Type: AS Therma Bold Condensed (display) + AS Module + Replica Mono. Colour: #e71419 red on dark. Ex-Studio
   Freight; they make Lenis. Work: grouped by type (brand platforms, SaaS sites, e-commerce, games, open
   source). AI: the nav carries "Agent guidance" → llms.txt, and every page has a Markdown twin. CTA: "Start a
   project". Steal: condensed display plus mono gives an "engineering" voice without terminal cosplay.
8. **Evil Martians** — https://evilmartians.com
   Type: Martian Grotesk + Martian Mono, their own open-source families. Colour: #ff4229 red-orange with soft
   pink and sand. Work: each client entry shows **name + stage + one-line outcome** ("bolt.new grew to 3M+ MAU
   and $40M ARR in 5 months"), and open-source work shows download counts. AI: specific deliverables (AI
   agents, forward-deployed engineering, open-source "AI Harnesses" for Claude Code and Cursor, LLM benchmarks
   for the Rails Foundation). Pricing is public: **$7,000/week per Martian**. Steal: the outcome line and a
   public rate. This is the single best model for Plinth.

### C. Warm editorial / research lab
Serif and grotesk pairings, essays and catalogues. The work reads like publications.

9. **Sanctuary Computer** — https://www.sanctuary.computer
   Type: Atlas Grotesk + Austin News Deck (serif) + Atlas Typewriter. Colour: earthy (#d2d0bd, #533d2b,
   #cd7326, #131316). Hero: "designs and builds digital products, technical systems, and working
   relationships." Work: large media cards plus a filterable index (by service, by industry). "AI & LLMs" is
   one filter tag among many, which is a calm framing. Pricing section: "We price honestly…": billing in
   arrears, weekly spend reports, no minimum commitment. Steal: state the billing mechanics plainly; it
   builds trust with a small business.
10. **Ink & Switch** — https://www.inkandswitch.com
    Type: Merriweather + Merriweather Sans. Moment: "Tenfold", a click-and-drag-anywhere interactive art piece
    built with their own research tech *(verified)*. Work: essays and lab notebooks, each tagged with a
    research-area icon and a year. Steal: the hero *is* a demo of the capability. For Plinth, a small working
    AI or automation toy beats any illustration.
11. **Projects by IF** — https://www.projectsbyif.com
    Type: custom "IF" face + Instrument Sans. Hero: "Trust is the new experience". Structure: it opens with
    *failures* (Post Office, 23andMe, UK A-level grading, the **Air Canada chatbot**), then shows impact. Work:
    each item pairs a large figure with an outcome line. AI: a public design-patterns catalogue and a
    "Responsible Technology by Design" framework. Steal: leading with what goes wrong is the most credible way
    to sell AI to cautious SMB owners.

### D. Immersive creative-dev (WebGL / 3D)
Use these for motion thinking, not for the core conversion layout. Each one spends its boldness on one
interaction.

12. **Lusion** — https://lusion.co
    Type: Aeonik + IBM Plex Mono + custom LusionMono. Colour: #1a2ffb electric blue on #f0f1fa (Awwwards).
    Hero: "We create 3D visual storytelling and interactive web experiences…". Moment: reactive-cursor 3D
    scene and scroll animation *(Awwwards tags)*. Work: 10 cards with lowercase discipline tags; the client
    list includes AI companies (Devin AI, Oryzo AI). Awwwards SOTD Oct 2 2023. Steal: one saturated colour
    used at full strength instead of a gradient.
13. **Locomotive** (Montréal) — https://locomotive.ca/en (403 to bots; confirmed via Awwwards and press)
    Seven-time Awwwards Agency of the Year; authors of Locomotive Scroll; Vooban SOTD + Developer Award Jul
    2025. Steal: the Canadian proof point that a small independent studio can compete on craft. Smooth scroll
    is their signature, so don't copy it wholesale.
14. **Bruno Simon** — https://bruno-simon.com
    The portfolio is a drivable 3D world ("drive around to learn more about me"), with a WebGPU/WebGL toggle,
    achievements, visitor "Whispers" and a "Behind the scene" panel linking devlogs and source *(verified)*.
    Steal: the "behind the scene" panel. Showing how the site was built is proof for a dev studio. The car
    itself is over-copied.
15. **MetaLab** (Victoria, BC) — https://metalab.com
    Type: PP Eiko (display) + Basis Grotesque Pro + Suisse Int'l. Hero: "We make interfaces". Moment: an
    animated 3D render of the logo on landing; hovering client names opens "portals" into project worlds; "If
    you don't engage with the site, nothing happens" *(Awwwards case study)*. Awwwards SOTD Apr 24 2024.
    Counterexample: its /ai page leans on hype ("the smartest email app on planet earth", "world's leading…")
    and has almost no metrics.

### E. Index and archive portfolios
Volume and order are the design. This suits a studio with many projects, or one willing to log small ones.

16. **Phantom** (London/Auckland) — https://phantom.land
    Type: Helvetica Now + Ballinger Mono. Work: an "All projects (93)" index grouped by year from 2026 back to
    2016, each item tagged (Experience, 3D, **AI**, motion) with the client named. AI: presented as one tool
    alongside WebGL and AR. Anti-lesson: the homepage has no contact CTA at all.
17. **14islands** (Stockholm) — https://14islands.com
    Type: AftenScreen + BentonSans. Hero: stacked words "Design / Technology / &" with the label "Intelligent
    Products". Work: about 20 image cards, then about 16 text-only rows (client + category), which is an
    honest way to show breadth. AI: "AI" is a top-level nav item leading to **Aila**, an on-site AI assistant
    they built as an experiment in "transparency around reliable AI-generated content". Steal: prove AI with a
    working thing on the site.
18. **Lynn Fisher** — https://lynnandtonic.com
    The site is redesigned every year (the current label is "v. XIX") and the archive keeps every version.
    Steal: a dated, versioned site shows a solo builder still ships, without self-praise.

### F. Outcome-led consultancy (average visuals, strong selling)
19. **Pixel Point** — https://pixelpoint.io
    Type: Usual + IBM Plex Mono. Hero names the buyer's problem: "A marketing website is a complex thing to
    build on your own". The next section sets out the two alternatives the buyer is weighing (hire specialists,
    or manage freelancers) before pitching. Process: six real steps. Work: dev-tool clients (Neon, Unkey,
    Novu). They promise to respond "within hours". Steal: open with the buyer's own decision, not a slogan.
20. **Fractional AI** (rebranding to "Ode") — https://fractional.ai
    Visuals are generic (Manrope/Satoshi, logo bar). Included for the **case-study title pattern**: the metric
    is the title ("Reducing Hallucinations by Over 80%" for Zapier; "10x'ing the Speed of Building
    Connectors" for Airbyte), with problem and approach underneath. Some copy slips into hype ("trillions of
    dollars will be unlocked").

**Also checked, used only as counterexamples:** normally.com (a solid case-study layout, but the hero reads
"Unlocking transformative potential through the mindful application of data and AI", which is slop copy at
a real studio); planetary.co (a competent but generic card grid); thoughtbot.com and designjoy.co (see §3).

**Pattern across the best of them:** each site **owns one asset**, whether its own typeface (Evil Martians,
basement, IF), its own open-source library (Darkroom/Lenis, Locomotive Scroll, Paco/cmdk), a live demo
(Ink & Switch, 14islands, Bruno), or a public number (Evil Martians' rate). The look follows from that asset.
For each of the 12 Plinth directions, decide first what Plinth *owns*.

---

## 2. AI-slop blacklist (checkable against a screenshot)

Sources: **[ANT]** Anthropic, *Improving frontend design through Skills* (claude.com/blog) and the
*Prompting for frontend aesthetics* cookbook (Oct 2025). **[FD]** the Anthropic frontend-design skill text.
**[IMP]** pbakaus/impeccable README, impeccable.style and its craft-floor reference. **[PS]** the pixelslop
"AI Slop Pattern Catalog". **[UT]** utsubo.com, *The "Built with AI" Tell: 12 Signals* (2026). **[AW]** Adam
Wathan's Aug 2025 post apologising for `bg-indigo-500` in Tailwind UI. **[WP]** Wikipedia: *Signs of AI
writing*. **[TT]** the tasteskill copy-tells reference (Nov 2026). **[MU]** Magic UI and Aceternity
component docs, the origin of most "effect" tells. **[J]** my own judgment, not from a source.
One tell proves little. Three or more on the same page is a fail.

### Colour and surface
- V1. Indigo, violet or purple-to-blue gradient used as the brand accent, on buttons, the hero or icon tiles. [ANT][AW][UT][PS][IMP]
- V2. Purple gradient on a white page ("purple gradients on white backgrounds"). [ANT]
- V3. Near-black page with one acid-green, vermilion, cyan or neon accent and glows. [FD][PS]
- V4. Warm cream background (~#F4F1EA) with a thin high-contrast serif and a terracotta or italic accent ("AI beige"). [FD][IMP]
- V5. Broadsheet cosplay: hairline rules, zero radius and dense newspaper columns with no editorial reason. [FD]
- V6. Gradient-filled headline or metric text. [IMP][PS]
- V7. Glassmorphism: frosted translucent cards (`backdrop-filter`) used as decoration on every panel. [IMP][PS]
- V8. Glowing orb, aurora, beams, meteors, spotlight cone or grid-with-beams hero background. [MU][PS]
- V9. "Border beam" or shimmer light running round a card or button edge. [MU]
- V10. Ghost card: a 1px border plus a wide soft shadow on a 12–20px-radius box, repeated everywhere. [IMP][PS]
- V11. Coloured bar down one side of a rounded card (a side-tab accent). [IMP][PS]
- V12. Hard offset "neo-brutalist" shadows (`4px 4px 0`) as a costume on a page that isn't brutalist anywhere else. [IMP]
- V13. Grey secondary text on coloured or dark surfaces (washed out, fails contrast). [IMP][PS]
- V14. Decorative grid or dot-matrix background with no map, blueprint or canvas underneath. [IMP]
- V15. Browser defaults left alone: blue selection, stock focus ring, default scrollbar on an otherwise styled page. [IMP]

### Type
- T1. Inter (or Roboto, Open Sans, Lato, system) for every role. [ANT][IMP][UT][PS]
- T2. One family at two or three weights with no display/body pairing. [UT][ANT]
- T3. Thin serif headline with one *italic* word ("Beautifully *crafted*"). [IMP]
- T4. Monospace used as "tech vibes" for non-code text (labels, body, buttons). [IMP][PS]
- T5. Pill-shaped eyebrow chip above the H1 ("✨ Introducing…", "New", "AI-powered"). [IMP]
- T6. Free-font starter-kit pairings seen on thousands of vibe-coded sites (Satoshi, Cabinet Grotesk, General Sans, Clash Display) with no custom tuning. [J]

### Layout
- L1. Centred hero: H1, subline, two buttons (primary + ghost) and a product screenshot or blob. [UT][PS]
- L2. A hero headline that would fit any company ("Build the future", "Your vision, our code"). [UT]
- L3. Three equal cards, each with an icon tile, heading and two lines, as the main page structure. [IMP][UT][PS]
- L4. A rounded-square icon tile above every heading (Lucide zap / shield-check / sparkles). [IMP][PS]
- L5. Cards nested inside cards. [IMP][PS]
- L6. A default bento grid (one big tile and four small ones) whose sizes don't track how important the content is. [J][PS-adjacent]
- L7. 01 / 02 / 03 numbering on items that aren't a sequence. [FD][IMP]
- L8. A small uppercase eyebrow label over every section heading. [IMP][TT]
- L9. The section template on repeat: eyebrow, claim heading, short lede, 3–4 cards, every section. [TT][PS]
- L10. Hero-metric strip: big numbers over one-word labels ("50+ projects · 100% satisfaction · 24/7"). [FD][IMP][TT]
- L11. Everything centre-aligned, with the same spacing between every block. [PS]
- L12. Every button styled as primary; the same CTA label repeated in every section. [PS]
- L13. "Why choose us" grid of six icon cards. [J]
- L14. Process as "Discover → Design → Develop → Deploy" with 01–04 and no durations or deliverables. [J][FD]
- L15. Tech-stack logo wall (React, Node, Flutter, OpenAI…) as decoration. [J]
- L16. Mac-window code snippet with traffic-light dots, or a fake terminal, as hero art. [J]
- L17. Floating laptop and phone mockups showing an invented dashboard with sparklines. [IMP][PS]

### Motion
- M1. Every section fades or slides up on scroll with the same easing and delay. [FD][IMP][UT]
- M2. Scattered micro-effects (hover zoom on every image, tilt cards, magnetic buttons) and no single orchestrated moment. [ANT][IMP][PS]
- M3. Bouncy or elastic spring overshoot on UI that should feel solid. [PS][IMP]
- M4. Infinite logo marquee with edge fade. [MU][J]
- M5. A typewriter or cycling-word hero ("We build *apps* / *AI* / *websites*"). [J]
- M6. "AI is thinking" shimmer, pulsing dot or animated gradient border as a stand-in for capability. [IMP]
- M7. Number count-up on stats. [J]
- M8. Animation that ignores `prefers-reduced-motion`. [FD]

### Copy
- C1. Ban words: elevate, unlock, unleash, empower, seamless, effortless, cutting-edge, transformative, leverage, robust, powerful, supercharge, next-level, world-class, bespoke. [TT][UT][WP]
- C2. Stock lines: "In today's fast-paced world", "Ready to transform your X?", "Let's build something amazing together", "X made simple", "Trusted by teams worldwide". [TT]
- C3. "It's not just X, it's Y" and its substitutes ("rather than", "instead of", "without the"). [WP][TT]
- C4. Negation runs ("No fluff. No jargon. No surprises."). [TT]
- C5. Two-fragment headings ("Fast builds. Real results."). Fine once, slop by the third. [TT]
- C6. Habitual groups of three, and every card the same length. [WP][TT]
- C7. Em dashes in most sentences. [WP][UT][TT]
- C8. Emoji bullets, and an arrow → after every link. [UT][TT]
- C9. Virtue words about yourself: honest, thoughtful, intentional, genuinely, truly, simply. [TT]
- C10. Polished testimonials: always three, five stars, each with a number and a punchline, from the default cast (Priya, Marcus, Sarah J.). [TT]
- C11. Round, unsourced proof figures ("3x faster", "98% satisfaction", "10,000+ users"). [TT][UT]
- C12. Invented specifics used as decoration ("Batch No. 047", "6:12 a.m."). [TT]
- C13. Dead metaphors: journey, ecosystem, landscape, "where X meets Y". [TT][WP]
- C14. Generic CTAs: "Get Started", "Learn more", "Continue" with no object. [IMP][PS]
- C15. The page talks about itself ("Below you'll find…", "Here are 3 reasons…"). [TT]
- C16. A copyright year older than the current year. [TT]

### Proof and AI-specific tells
- P1. A logo wall of companies you haven't worked for, or that haven't approved it. [search: echai.ventures, pravinkumar.co]
- P2. "AI-powered" badge or sparkle ✨ icon used as the only evidence of AI capability. [PS][J]
- P3. A brain, robot, neural-node mesh or glowing "AI core" illustration. [UT "plastic AI illustration"][J]
- P4. A chat-bubble mockup of a conversation that never happened. [J]
- P5. AI framed as magic with no task, input, accuracy figure or failure mode named. [J; see §3]
- P6. AI-generated photos or illustrations with artefacts (hands, text, impossible light). [UT]
- P7. Default meta description, default OG image, alt="image". [UT]

**Note for this repo:** the current Plinth site (neo-brutalist pink/yellow/teal/blue, Cabinet Grotesk +
Satoshi) touches V12 and T6. That's fine if one of the 12 directions *commits* to brutalism. It should not
leak into the other eleven as a default.

---

## 3. Conversion notes for a small dev / AI studio

### What converts
1. **The offer in one sentence, above the fold: who, what, outcome.** Pixel Point's hero is a sentence
   from the buyer's own head. For Plinth, name the buyer ("founders and small businesses in Alberta"), the
   artefacts (web app, Flutter mobile app, automation, AI feature) and one outcome verb. No slogan.
2. **Proof as specific outcomes.** The best format seen is Evil Martians': *client · stage · one-line
   outcome with a unit and a timeframe*. Fractional AI puts the metric in the case-study title. Each case
   study should give: problem, what shipped (with screenshots of the real product), stack, timeline,
   outcome, and a link (live URL or App Store). A solo studio with few clients should show **things built**
   instead (open-source, demos, a "lab" log like Answer.AI). Never fake logos.
3. **Process with real durations.** This is the one place 01/02/03 is legitimate, because order matters.
   Give weeks and deliverables per step ("Week 1: paid discovery → written scope + fixed quote").
4. **Pricing signals.** NN/g: pricing is the most-wanted information on B2B sites, and buyers don't contact
   you just to get it; ranges or typical-scenario prices are the fallback. Models seen: a public weekly rate
   (Evil Martians, $7k/week); billing mechanics (Sanctuary: arrears, weekly spend, no minimum); a single
   public plan (Designjoy, $4,995/mo). For Plinth: "Projects usually start at $X", plus 2–3 engagement
   shapes (fixed-scope sprint, build, monthly retainer).
5. **Response-time promise that is real.** HBR, *The Short Life of Online Sales Leads* (Oldroyd et al.,
   2011): firms that responded within an hour were about 7× as likely to qualify the lead as those that
   waited an hour longer, and over 60× as likely as those that waited 24 hours or more. Pixel Point
   promises "within hours". Caveat from [TT]: invented "within 2 business days" lines are now a copy tell,
   so state one true promise and word it the same everywhere.
6. **One primary CTA, repeated.** For example "Book a 20-min call" or a direct email. Keep the form short:
   name, email, what you're building, a budget-range select (which also qualifies the lead). Phantom (no
   CTA) and Planetary (four competing CTAs) are the anti-patterns.
7. **The person is the product.** For a solo studio, show a real face, name and location ("Red Deer /
   Edmonton, Mountain Time"), and say who will actually write the code.
8. **An FAQ for owner objections:** who owns the code and IP, what happens after launch and who maintains
   it, timezone, NDA, how changes are billed, and what you *won't* take on.

### Presenting AI capability without hype
- **Name the task, not the technology.** "Drafts replies to support emails from your last 2,000 answers;
  a person approves each one" beats "AI-powered support".
- **Show the method.** Evals, test sets, error analysis (Hamel Husain, *Your AI Product Needs Evals*, 2024).
  Each AI case study should include "measured on N real examples; X% correct; here is how failures are
  caught".
- **Show the failure mode and the guardrail.** IF opens with failures. The Canadian example is *Moffatt
  v. Air Canada* (2024), where the BC Civil Resolution Tribunal held the airline liable for its chatbot's
  wrong bereavement-fare answer. Say where a human stays in the loop.
- **Demo, don't decorate.** 14islands built an on-site assistant and Ink & Switch's hero is a working
  piece. A small live tool that a visitor can try with sample data, scoped to Plinth's domain, is worth
  more than any illustration.
- **Publish the artefacts.** Open-source skills (Evil Martians' AI Harnesses), write-ups (Answer.AI), and
  short build logs.
- **State the boring facts SMBs care about:** where the data goes, which model provider is used, monthly
  running cost per workflow, Canadian privacy (PIPEDA / Alberta PIPA), and what happens when the model is
  wrong.
- **Treat AI as one service among others.** Sanctuary uses a single filter tag and Phantom a project tag.
  Most SMB value is integration and automation around a model.
- **Signal fluency quietly.** An agent-readable mirror (llms.txt, .md pages, "read as human / machine"
  toggle) as on basement and Darkroom.
- **Avoid "AI-washing".** Regulators now act on inflated AI claims (US FTC "Operation AI Comply", Sep
  2024). Counterexamples from good studios: MetaLab /ai ("smartest email app on planet earth") and
  Normally ("Unlocking transformative potential…").

---

## Sources
- Reference sites: the 20 URLs above, plus normally.com, planetary.co, thoughtbot.com, designjoy.co, metalab.com/ai, 14islands.com/ai, basement.studio/ai/services (all fetched 2026-11-26).
- Awwwards: lusion-v3 SOTD page; basement.studio profile (awwwards.com/basementstudio); metalab-com-case-study.html; Locomotive Agency of the Year (newswire.ca release, 2025).
- Anthropic: https://claude.com/blog/improving-frontend-design-through-skills · https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics · frontend-design SKILL.md (anthropics/skills).
- Impeccable: https://github.com/pbakaus/impeccable · https://impeccable.style
- Pixelslop catalog: https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md
- https://www.utsubo.com/blog/built-with-ai-trust-signals-2026
- Tailwind indigo: https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p · https://news.aibase.com/news/20365
- https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
- Effects origin: https://v3.magicui.design/docs/components/border-beam · https://ui.aceternity.com/background
- Fake logos: https://echai.ventures/startingup/website-landing/what-testimonials-or-logos-can-i-put-on-my-page-when-i-have-zero-customers-yet · https://www.pravinkumar.co/blog/why-customer-logos-are-not-proof-b2b-software-2026
- NN/g pricing: https://www.nngroup.com/articles/show-price/
- HBR lead response: Oldroyd, McElheran & Elkington, HBR 89 (2011), via https://scholarsarchive.byu.edu/facpub/9711
- Evals: https://hamel.dev/blog/posts/evals/
- Moffatt v. Air Canada, 2024 BCCRT 149; FTC Operation AI Comply (Sep 2024). Both cited from memory and not re-fetched, so verify before quoting.
