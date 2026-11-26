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

- **Single page, content-driven.** `app/page.tsx` composes `Navbar`, the section components in `components/sections/` (Hero, Services, Work, Testimonials, About, Contact) and `Footer`. Testimonials render only when `testimonials.show` is true.
- **All copy lives in `lib/site.config.json`** (meta, work case studies, services, contact, team, testimonials, serviceAreas, social, footer). `lib/data.ts` re-exports slices of it as named exports; components import from `lib/data`, not the JSON directly. To change site content, edit the JSON, not the components. Empty arrays (e.g. `team`) hide their sections.
- **Styling:** Tailwind v4 with design tokens defined in `app/globals.css` (`@theme` block plus matching `:root` CSS vars, including fonts Cabinet Grotesk / Satoshi via `--font-cabinet` / `--font-satoshi`). Palette is a neo-brutalist pink/yellow/teal/blue on black/white. Small shared primitives are in `components/ui/`.
- Animations use `motion`. Path alias `@/*` maps to the `web/` root, though existing code uses relative imports.
