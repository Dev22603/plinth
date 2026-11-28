# Plinth design lab — shared builder brief

LAB = C:\Users\devba\AppData\Local\Temp\claude\24c4eeed94836677\b95665bc-5cba-414c-aeac-5c3f9b6701a0\scratchpad
(bash form: /c/Users/devba/AppData/Local/Temp/claude/24c4eeed94836677/b95665bc-5cba-414c-aeac-5c3f9b6701a0/scratchpad)

## The client and the page's job
Plinth is a small software studio (founder-engineer led) serving Red Deer and Edmonton, Canada, and remote clients.
It builds custom software — full-stack web platforms, Flutter mobile apps, data pipelines & automation — and
AI features & agents (assistants that answer from a company's own docs, turning messy inputs into structured data,
agents that take repetitive steps out of workflows). Audience: founders and small/mid-size business owners/ops leads.
The page's single job: convince a visitor that Plinth can build their software (including AI) carefully, then get
them to start a project (Google Form `contact.formUrl`) or email (`footer.email`).
Brand idea worth using: a plinth is the solid base something important stands on.

## Content rules (truth matters)
- `web/lib/site.config.json` is the source of truth; components import via `web/lib/data.ts`. You MAY rewrite and
  tighten copy in the JSON and ADD fields (e.g. hero lines, process steps, FAQ, stack lists) and export them from data.ts.
- Keep: both case studies (facts unchanged), all 4 services incl. AI, the 3 testimonials verbatim, form URL, email,
  LinkedIn, service areas.
- Never invent: clients, logos, metrics, stats ("50+ projects", "100% satisfaction", "2+ years"), awards, team
  members, prices, or guarantees. The current site has some unsupported stats — drop them.
- Copy: plain, specific, sentence case, active verbs. Banned words: elevate, unleash, supercharge, seamless,
  cutting-edge, revolutionize, empower, next-level, game-changer, "AI-powered solutions", "in today's fast-paced world".
  No "It's not X, it's Y" constructions. Load the `copywriting` skill for the hero/section copy.

## Tech
Next.js 16 App Router, React 19, Tailwind v4, TypeScript. Single page (`app/page.tsx`). You may delete/replace every
component, `globals.css`, and `layout.tsx` (update metadata). Already installed: motion, gsap, @gsap/react, lenis.
Install anything else with `npm install <pkg>` inside your worktree's `web` dir (e.g. three @react-three/fiber
@react-three/drei, matter-js, ogl, @paper-design/shaders-react, split-type...). GSAP is fully free incl. SplitText,
DrawSVG, MorphSVG, ScrollTrigger (import from "gsap/SplitText" etc., register plugins in a client component).
Fonts: `next/font/google` or `next/font/local` (download woff2 into web/app/fonts/). No runtime font CDNs.
Heavy WebGL: `dynamic(() => import(...), { ssr: false })` with a static fallback; never block first paint on it.

## HARD RULES for this machine (16 GB RAM, nearly full)
- NEVER run `npm run dev`, `npm run build`, `next build`, `npx tsc`, or `npm run lint` yourself.
- The ONLY way to build/check/see your work is the queued verify tool (it type-checks via the production build):
  `cd "$LAB/tools" && node verify.mjs "<your webDir>" <your-name>`   (Bash timeout: 600000)
  It may wait in a queue for a few minutes — that is normal. Use `--skip-build` only to re-shoot an unchanged build.
- Output in `$LAB/shots/<your-name>/`: `sheet-filmstrip.png` (hero load at 100→4000ms), `fold-desktop.png`,
  `sheet-desktop-N.png` (1440x900 scroll chunks), `fold-mobile.png`, `sheet-mobile-N.png` (390px), `reduced-fold.png`,
  `reduced-mid.png` (prefers-reduced-motion), individual chunk files `d-XX.png` / `m-XX.png`, `report.json`
  (console errors, mobile horizontal overflow, text hidden under reduced motion).
- Work only in your own worktree/branch. Don't touch others. Don't push. Commit when done:
  `git add -A && git commit -m "<direction>: ..."` with trailer line `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Process (mandatory)
1. Load skills with the Skill tool: `frontend-design:frontend-design` (follow its brainstorm → plan → critique → build
   process), `impeccable` (read its `reference/craft-floor.md` before editing UI; its launcher script may fail on
   Windows — then just read the markdown references directly), `design-taste-frontend` (anti-cliché rules), plus what
   your direction needs: `gsap-react`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-timeline`, `awwwards-animations`,
   `threejs-fundamentals`, `copywriting`, `ui-ux-pro-max`. Skim, don't drown: skills are guidance, verify.mjs is the
   screenshot tool.
2. Read the research in `$LAB/research/` (motion-stack.md, references-and-slop.md, type-and-copy.md) — whatever exists.
3. Read the existing site (`web/app`, `web/components`, `web/lib`) to know the content; then plan your token system
   (4–6 hex colors, 2–3 typefaces, layout wireframe, ONE signature element) and self-critique it against the
   blacklist below before coding.
4. Build the full page: nav, hero, services (4), work (2 case studies), process/how we work (if it encodes a true
   sequence), testimonials, about/location, contact CTA, footer. Every section designed, none left as template.
5. Verify → open EVERY sheet PNG with Read → critique like a hostile art director → fix → verify again. At least 2,
   at most ~4 verify runs. Fix every console error, mobile overflow and reduced-motion-hidden item.
6. Write `$LAB/notes/<your-name>.md` (concept, palette, fonts, signature, motion, packages, known issues), commit.

## Quality floor
Responsive 390px → 1920px, no horizontal overflow; visible keyboard focus; `prefers-reduced-motion` = content fully
visible, no scroll-jacking; semantic landmarks/headings; contrast AA for body text; no console errors; images/3D
lazy; hit targets ≥ 44px on mobile; nav works on mobile.

## AI-slop blacklist (critics will fail you for these)
- Purple/blue/indigo gradients; gradient-filled headline text; glowing orbs, aurora, beams, meteors, sparkles.
- Glassmorphism cards; 3-up icon+title+blurb card grids as the default answer; default bento grid.
- Centered hero + eyebrow pill ("Available for new projects") + 2 buttons + floating badges.
- Decorative 01/02/03 numbering where order means nothing; fake logo marquees; tech-keyword marquees as filler.
- Everything fading-up-on-scroll with the same easing; scattered random micro-animations.
- Inter/Geist/Space Grotesk/Outfit/Poppins defaults; shadcn-default look; rounded-2xl + soft shadow on everything.
- Sparkle ✨ icon for AI, robot/brain clip-art, emoji bullets, stock "team at laptop" photos.
- The three AI-default looks unless your direction demands it: cream bg + serif + terracotta; near-black + single
  acid-green/vermilion accent; broadsheet hairline-rule newspaper columns.
- Fake terminal/code windows that say nothing true; meaningless "stats" rows; lorem-ish filler copy.
- Placeholder links (`#`) presented as real; "Demo coming soon" dead buttons (hide links that are null).

## Your final message must contain
Direction name; 3-line concept; palette hexes; fonts; the signature element; packages added; last report.json
summary; honest list of weaknesses you didn't fix.
