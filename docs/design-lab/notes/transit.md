# transit: "Wayfinding"

Branch `design/cand-transit`, worktree `D:\Start-up 3\agency\.worktrees\transit\web`.

## Concept
Plinth drawn as a transit network. All four service lines (Flutter apps, full-stack web, AI features & agents,
data & automation) share the Discovery and Design stations, split onto their own tracks for the build, and rejoin for
Launch and Support. An interchange means two services really share a part of the system (AI and web share your
database; AI and data share structured data; mobile and web share one API + logins). Past projects are black stations
on the lines they used: the DSA Tracker sits where web, data and AI meet; E-Commerce sits on the web line. Flutter has no
project station, because the case studies don't include one. Every section is signed the way a Unimark/Vignelli system
signs a platform: black panel, thin white top rule, pictogram arrow tile, line bullets.

## Palette (6)
- Sign / ink `#141414`
- Map paper ground `#F6F6F3`
- M Flutter apps `#0B7A3E` (white letter 5.4:1)
- W Full-stack web `#1D4FB8` (7.3:1)
- A AI features & agents `#D6291F` (5.0:1)
- D Data & automation `#F2B705` (ink letter 10.1:1)
Line colours only ever mean a service line. Secondary text `#4D4D4A` on ground, `#BDBDB7` on black.

## Type
- Switzer variable (Fontshare, self-hosted): every sign, heading and body. Neo-grotesk in the Helvetica line, set
  like signage: 600-650 weights, -0.02 to -0.034em tracking on display sizes, a small fixed scale
  (84 / 58 / 40 / 28 / 24 / 17 / 14.5 / 13).
- Tabular variable (Switzer's mono sibling): only for the numbered next-steps tiles. No mono costume anywhere else.

## Signature
The network map in the hero: a real 45°/90° schematic (four 8px lines in a 12px-pitch bundle, parallel diagonals kept at
constant 12px perpendicular spacing, rounded bends), consistent marker system (white dot = stop, linked white rings =
lines meet, white capsule = every project stops here, black = past project), a legend whose line entries isolate that
line on hover/focus and jump to the service. On load the bundle draws from Discovery and stations arrive as the line
reaches them (CSS keyframes, first paint, no JS). Below 1100px it is replaced by a vertical stopping-pattern diagram
(four parallel lines, one row per station, markers only on the lines that stop) designed for 390px, built from the same
data. The same data drives each service's strip map ("Change for [A]") and a highlighted mini-map per case study.

## Motion
- Hero: line draw + station arrival (CSS, ~1.9s total). Mobile diagram grows down with staggered markers.
- Process: GSAP ScrollTrigger scrub moves a train along the five-stop route; the bundle fills behind it, passed
  stations fill black, and an in-car style "Next stop: Build" readout rides above the train. Vertical on mobile.
- Hover: sign-button arrow nudges, underline draws on nav links, legend isolates a line.
- No scroll fade-ins, no pinning, no smooth-scroll hijack. Reduced motion: everything drawn and static, route shown
  fully coloured with no train.

## Packages
None added (gsap, @gsap/react already installed). Fonts self-hosted in `web/app/fonts/`.

## Content changes (site.config.json)
Added hero, nav, network (station names, interchange notes, legend), process (5 stops with "you leave with"),
workSection, about, contact steps, per-line breakdown for both case studies, `letter`/`short` per service, `line` per
testimonial. Removed unsupported claims ("lightning fast", "deeply optimized", "scalable ... you can depend on").
Case-study facts, the 3 testimonials, form URL, email, LinkedIn and service areas unchanged.

## Known issues
- Desktop map labels are SVG text at 14.5px design size; between 1100 and ~1280px wide they render at 12.5-14px.
- The 3 testimonials are kept verbatim per the brief, but nothing in the repo corroborates the people, companies or
  figures in them. Confirm they are real and approved before launch.
- Process copy ("keep a close eye on the first weeks", "from the people who built it") describes how Plinth says it
  works; the client should confirm each line.
- No OG image: `meta.ogImage` points at a file that does not exist, so layout.tsx does not reference it.
- The mobile stopping-pattern diagram is long (17 rows, ~1.3 screens) by design.

## Refinement

Jury fixes on branch `design/cand-transit`. World, palette, Switzer, the network map, the train scrub and the
mobile stopping pattern are kept; the page was refined, not redesigned. 2 verify runs, both clean.

### A. Truth & copy
- H1 is now the plain offer in route voice: "Custom software and AI for businesses from Red Deer to Edmonton."
  The "stand on" pun is gone from the page, along with the "A plinth is the base a statue stands on" paragraph.
  The brand idea does not appear anywhere now.
- Signage titles rewritten in the sign register: "Five stops on every project", "Four lines of work",
  "Projects we've built" (kept), "Client comments", "Where we work" (kept), "Next stop: Discovery." (contact).
  No lab-stock headings remain.
- Hero: "Email us" button in place of the raw gmail address (the address stays in contact and footer). A row of
  the four lines served, in plain words ("Mobile apps: one app for iOS and Android", etc.), sits under the H1 and
  is also the map legend (hover/focus isolates that line on the map or the mobile diagram).
- Work: E-Commerce leads. Each case has a "Relevant if…" line. The repeated prose paragraphs are cut, and their
  facts are folded into the per-line breakdown (e.g. referential integrity). The DSA tracker's A line now says
  "One LLM step inside that pipeline refines the search queries. There is no chat assistant or agent in this
  build." Its map note reads "a web app on a data pipeline, with one LLM step".
- Testimonials are verbatim, three equal columns at 18-21px, with a name directly under each, no highlights.
  Section height went from about 1.7 viewports to about 0.4.
- Process: "A written scope" became "Agreement on what the first version does". Support became "Fixes, updates
  and new features after launch, from the people who built it" (dropped "when you need them"). About: "Red Deer
  and Edmonton in person" became "Clients in Red Deer and Edmonton, and anywhere else by video call" (no in-person
  promise).
- Services: AI heading "AI that does a real job." became "AI for the reading and retyping your team does by
  hand." The AI body was rewritten without the shared "where it earns its place" line.

### B. Jury-specific fixes
- Buyer: the offer is in the H1 and the lines row, and the map has a plain "How to read the map" caption (four
  glyph + sentence items built from the map's own markers). Process moved directly after the hero, so "You leave
  with" deliverables land on screen 2 instead of screen 4. Nav order follows the page.
- Craft: the whole network fits above the fold. The viewBox is cropped to the drawn content (1280x404), and the
  map width is `min(100%, max(1040px, (100svh - 432px) * 3.168))`. At 1440x900 it ends at about y=810. At 1366x768
  it should be about 336px tall and end near y=744 (this is arithmetic: verify only shoots 1440 and 390).
  Map labels keep sign size: every label is drawn around an anchor and scaled by `--k` (map units per CSS px),
  which `components/MapScale.tsx` sets with a ResizeObserver, so labels never render below 14px. Launch moved to
  x=1130, "Structured data" now sits left of its interchange and the DSA tag sits between the W and A tracks, all
  to stay clear at k up to 1.25. The desktop map shows from 1200px (was 1100), keeping scale at or above 0.82.
- Craft: the case mini-maps are cropped to the build section (x 236-1084) and enlarged to about 1.85x, with
  the project tag at a readable 14px and other station names dropped (so the DSA map does not imply an assistant
  or agents). The SVG is `overflow: hidden`.
- Craft: the mobile stopping pattern shows 9 main stations by default (trunk, interchanges, projects, with
  notes). The other 8 sit behind a "Show all stops (17)" toggle (`aria-expanded`).
- Slop: the four full-width service strips are replaced by one compact four-line stopping-pattern diagram,
  sticky beside the four service rows. Hovering a row isolates its line, and the hero legend isolates on
  hover and focus. Each row keeps its "Change at …" interchange notes. On mobile the diagram is hidden and each
  row lists its stops inline.
- Slop (type): Switzer is tuned toward signage, with sign and panel titles at 700, the case-study names at 700,
  and tabular figures site-wide (`font-variant-numeric: tabular-nums`). Tabular (the mono sibling) is now used
  only for data fields in the AI example. I kept Switzer rather than swapping faces, which would be a redesign.

### C. AI proof (2 steals)
1. node-canvas's order email with a `sure: false` hand-off, in concrete's In / Out / Check shape. It is drawn as
   "A typical job on the A line": a red route of four stops. In is an order email, labelled "Made-up example" in
   the panel. Out is the extracted fields in Tabular, with "paperwork: “same as last time”" flagged "Not sure".
   Check says a person decides. Saved is an order in your database, as an interchange marked "Change for W". The
   rule is boxed: "Anything the AI isn't sure of goes to a person before it's saved."
2. source-view's today → after chores for all four services. The "After" row carries the line colour.
I did not add scope-builder's "When we'd talk you out of it", to stay within two steals.

### D. Hygiene
- `app/icon.svg` is the brand mark: a station capsule on the four lines, on black. `app/favicon.ico` is deleted.
- `app/opengraph-image.tsx` (next/og) is the station-sign card: black, white rule, offer line, four line bullets,
  and the bundle running into a terminus. The dead `meta.ogImage` is removed, and a twitter `summary_large_image`
  card is added.
- The boilerplate `public/*.svg` files are deleted (`public/` is now empty and gone). `motion`, `lenis` and
  `@vercel/analytics` are uninstalled, because nothing imported them.
- Focus rings are unchanged (yellow on black panels). Under reduced motion, everything is drawn and static.
- The impeccable detector raised one warning: `.route__car::after` "border accent on rounded". This is a false
  positive: it is the train's chevron arrow (incumbent code).

### Deliberately not done
- I did not move the H1 into the map (the slop juror's "map owns the first viewport"). The black band acts as the
  station sign, and the map takes about 45% of the fold. Overlaying a 54px H1 on the map would collide with
  labels below 1440px.
- "Start a project" is not anchored to the "You are here" tag, to avoid a button inside the SVG.
- Focus on a service row does not isolate its line (the rows have no focusable content). The hero legend is the
  keyboard path.
- 1280x720 and shorter: the map is floored at 1040px wide, so the bottom labels may sit just under the fold.

### Client must confirm
- The three testimonials (people, companies and figures) are real and approved to publish, ideally with links.
- The process lines, especially "keep a close eye on the first weeks", "Support … from the people who built it",
  and "AI features are tested against real examples from your business".
- That the hero's illustrative chores (drivers phoning in deliveries, an assistant that shows which document it
  used, and so on) fairly describe work you would take on. They are examples, not past projects.
- A studio email on plinth.agency to replace devcodes2206@gmail.com in contact and footer.
