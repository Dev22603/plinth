# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Layout

The repo root only contains `web/`, a single Next.js 16 (App Router) + React 19 + Tailwind v4 marketing site for "Plinth". All commands run from `web/`.

## Commands

```bash
cd web
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint    # eslint (flat config)
```

There is no test suite. Deploys via Netlify (`netlify.toml`, Node 20, `@netlify/plugin-nextjs`); `@vercel/analytics` is also installed.

## Architecture

- **Single page, content-driven.** `app/page.tsx` composes `Nav`, the sections in `components/` (Hero, Services, Work, Process, Voices, About, Contact) and `Footer`. Voices (testimonials) render only when `testimonials.show` is true.
- **All copy lives in `lib/site.config.json`** (meta, hero, services, work case studies, process, testimonials, about, contact, social, footer). `lib/data.ts` re-exports slices as named exports; components import from `lib/data`, not the JSON directly. Edit the JSON, not the components.
- **Type system:** display face Anybody (variable wght + wdth via `next/font/google`), text face Familjen Grotesk. `lib/fit.ts` fits every large `[data-fit]` line to its column by solving the width axis for the current weight; CSS sizes those lines with container units (`calc(100cqw / --R)`) and ships precomputed `--wd` fallbacks. If you change a fitted line's copy, the JS still fits it; update the CSS `--wd` fallback for a clean first paint.
- **Styling:** plain CSS in `app/globals.css` (Tailwind v4 is imported for preflight). Four colour fields (`data-field="paper|forest|rose|ink"`) set `--bg/--fg/--mute/--hi/--rule` per section.
- **Motion:** GSAP (ScrollTrigger, SplitText via `lib/gsap.ts`) plus small rAF loops. Everything respects `prefers-reduced-motion`. Relative imports throughout.
