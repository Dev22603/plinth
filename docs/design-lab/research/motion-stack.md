# Motion & VFX field guide: Next 16 (App Router, Turbopack) + React 19 + Tailwind v4

Verified 2026-11-26. Versions come from `npm view`. Sizes were measured locally: each import was bundled with esbuild `--minify`, React external, then gzip -9. Every full TSX component below passed `tsc --strict` against the listed package versions. Short fragments and CSS were not type-checked. The Next.js and React type checks used next@16.4.6 and @types/react for 19.3.

> **Plinth repo today:** `next 16.1.6`, `react 19.2.3`, `motion ^12.34.3`. None of the advice below needs an upgrade except **stable View Transitions**, which need `next >=16.4` + `react 19.3` (see §8). Moving Motion from 12 to 14 is non-breaking.

## 0. TL;DR stack

| Need | Use | Avoid |
|---|---|---|
| Component enter/exit, hover/tap, layout, small scroll-linked bits | **Motion** `motion/react` (already installed) | Re-implementing with GSAP |
| Choreographed timelines, pinned scroll scenes, text splitting, SVG draw/morph, FLIP | **GSAP 3.15** + `@gsap/react` | `split-type`, hand-rolled IntersectionObserver timelines |
| Smooth wheel scroll (optional) | **Lenis 1.3** via `lenis/react`, driven by the GSAP ticker | `@studio-freight/*` (deprecated), ScrollSmoother + Lenis together |
| Zero-JS scroll reveals / progress bars | CSS `animation-timeline: view()/scroll()` | JS for simple fades |
| Route / shared-element transitions | React `<ViewTransition>` + Next `<Link transitionTypes>` | `next-view-transitions` (legacy) |
| Shader backgrounds | **@paper-design/shaders-react** (pin exact version) | A full R3F stack for a gradient |
| Custom single shader, tiny | **OGL** | three.js for one fullscreen quad |
| Real 3D (models, lighting) | **R3F 9 + drei 10 + three 0.187**, lazy-loaded | Loading it on the critical path |
| Designer-made interactive vector animation | **Rive**, if a designer authors `.riv` files | Rive for things CSS or SVG can do |
| Designer-made icon or illustration loops | **dotLottie** (`.lottie`) | `lottie-web` JSON for new work |

Budget rule: Motion (~43 KB) plus GSAP+ScrollTrigger+SplitText (~49 KB) is the most a marketing page should load up front. Lazy-load anything that uses canvas or WASM, and put it below the fold or behind interaction.

## 1. Version and cost matrix

| Package | Latest | Peer / notes | gz JS (measured) | Ships `'use client'`? |
|---|---|---|---|---|
| `gsap` | 3.15.1 | All plugins included. "Standard no-charge license", **not MIT** | core 27.9K; +ScrollTrigger 45.4K; +SplitText+useGSAP 49.0K. Alone: ScrollTrigger 18.3K, SplitText 3.7K, Flip 9.7K, MorphSVG 9.6K, DrawSVG 2.2K | no (use your own client module) |
| `@gsap/react` | 2.1.2 | `gsap ^3.12.5`, `react >=17` | <1K | no |
| `motion` | **14.14.0** (not 12) | react ^18 \|\| ^19 | `motion.*` 50.3K (docs say 43K); `m`+LazyMotion 5.8K, +domAnimation 31.3K; `motion/react-mini` useAnimate 3.8K | `motion/react-client` for RSC |
| `lenis` | 1.3.28 | 2.0 is still `-dev`; stay on ^1.3 | core 5.4K, `lenis/react` 6.2K | yes (`lenis/react`) |
| `three` | 0.187.0 | | `import *` 188.7K | n/a |
| `@react-three/fiber` | 9.8.2 | **react `>=19 <19.4`**, three >=0.156 | Canvas+three 247.7K | no |
| `@react-three/drei` | 10.7.9 | fiber ^9, react ^19 | fiber+drei(Float, Environment, useGLTF) 288.7K | no |
| `ogl` | 1.0.11 (Jan 2025, stable) | ESM, ships types | Renderer+Program+Mesh+Triangle 12.8K | n/a |
| `@paper-design/shaders-react` | 0.0.82 (pre-1.0, ships often) | react 18/19 | MeshGradient 8.4K, Dithering 9.5K | yes |
| `@rive-app/react-canvas` | 4.41.0 | react up to 19 | JS 100K **+ WASM 966K gz / 758K br** | no (CJS) |
| `@rive-app/react-canvas-lite` | 4.41.0 | fewer features | JS 70K + WASM 369K gz / 288K br | no |
| `@lottiefiles/dotlottie-react` | 0.22.3 | react 17–19 | JS 13.9K **+ WASM 483K gz / 376K br** | yes |
| `split-type` | 0.3.4 (last publish Oct 2023) | | 4.5K | no |
| `next` / `react` | 16.4.6 / 19.3.1 | | | |

Rive and dotLottie both fetch their WASM from unpkg or jsDelivr at runtime by default. That breaks a strict CSP and adds a third-party request. Self-host it (§12, §13).

## 2. App Router rules that apply to everything

1. **Client boundary.** Every animation library needs DOM access, so put animation code in files that start with `'use client'`. Keep `page.tsx`, section shells, and copy as Server Components, and pass children through. `lenis/react`, `@paper-design/shaders-react`, and `@lottiefiles/dotlottie-react` declare `'use client'` themselves. GSAP, R3F, drei, and Rive do not, so import them from your own client file. `motion.div` from `motion/react` also needs a client file; in a Server Component, use `import * as motion from 'motion/react-client'` instead.
2. **`dynamic(() => import(...), { ssr: false })` is only allowed inside a Client Component.** In a Server Component it throws. Use it for R3F, Rive, and heavy shaders: wrap it in a small `'use client'` loader and give it a placeholder with a fixed aspect ratio so it causes no CLS.
3. **One RAF loop.** If GSAP is installed, drive Lenis from `gsap.ticker` (§5). R3F, OGL, and Paper run their own loops; pause them offscreen. Paper does this automatically.
4. **Reduced motion, three layers:**
   - CSS: Tailwind v4 `motion-safe:` / `motion-reduce:` variants, plus `@media (prefers-reduced-motion: reduce)` around keyframes.
   - Motion: put `<MotionConfig reducedMotion="user">` at the root. It drops transform and layout animations but keeps opacity and color.
   - GSAP: `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`. Canvas libraries: use the hook below to pause loops, set `speed=0`, or turn off `autoplay`.
5. **Turbopack:** the default for dev and build in Next 16. I found no reported Turbopack blocker for any package here. If you get an odd bundling error, run `next build --webpack` to see whether Turbopack is the cause. R3F docs say to add `transpilePackages: ['three']` only if an untranspiled three add-on fails.
6. **Strict Mode** double-mounts effects. `useGSAP`, `ReactLenis`, R3F, and Paper all clean up correctly. Hand-written `useEffect` code (OGL) must clean up too: cancel RAF, call `loseContext`, remove the canvas.

### Shared files (copy these)

```ts
// lib/use-reduced-motion.ts
'use client';
import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';
const subscribe = (cb: () => void) => {
  const mql = window.matchMedia(QUERY); mql.addEventListener('change', cb);
  return () => mql.removeEventListener('change', cb);
};
/** true on the server (render the calm version first), live value on the client */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true);
}
```

```ts
// lib/gsap.ts: register once, import from here everywhere
'use client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
export { gsap, ScrollTrigger, SplitText, useGSAP };
```

## 3. GSAP 3.15 + `@gsap/react` (useGSAP)

`npm i gsap @gsap/react`. Every plugin is in the public `gsap` package, including SplitText, MorphSVG, DrawSVG, Flip, ScrollSmoother, Inertia, ScrambleText, and CustomEase. You no longer need a private registry, an `.npmrc` token, or `gsap-trial`. The license is GreenSock's "Standard no-charge license" (free for commercial use). Read it only if you are building a competing visual animation tool.

**Gotchas**
- Import ESM paths only: `gsap/ScrollTrigger`, `gsap/SplitText`, and so on. Don't mix them with `gsap/dist/*` (UMD). Mixing loads two copies of gsap, and plugins then appear "not registered".
- `useGSAP(fn, { scope, dependencies, revertOnUpdate })` wraps `gsap.context()`. On unmount it reverts every tween, ScrollTrigger, SplitText, and matchMedia created inside it. Selector strings are scoped to `scope`. Tweens created later (click handlers, timeouts) must go through `contextSafe`, which you get from the return value `const { contextSafe } = useGSAP(...)` or as the 2nd callback argument.
- It uses an isomorphic layout effect, so it is SSR-safe in a `'use client'` file.
- Call `ScrollTrigger.refresh()` after anything that changes layout late, such as images without dimensions or accordions. Fonts are handled by SplitText `autoSplit`.
- 3.15 adds **`easeReverse`** (separate ease when reversing; `true` reuses the forward ease) and deprecates `yoyoEase`. Example: `gsap.to(el, { x: 300, ease: 'expo.out', easeReverse: true })`.
- Reduced motion: `gsap.matchMedia().add({ ok: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => { const { reduce } = ctx.conditions!; ... })`, or register only a `no-preference` branch. Animations revert automatically when the query flips.

### SplitText (free since 3.13; rewritten, much smaller)

API: `SplitText.create(target, { type: 'chars,words,lines', mask: 'lines'|'words'|'chars', autoSplit, onSplit(self), aria: 'auto'|'hidden'|'none', linesClass, wordsClass, charsClass ('line++' adds numbering), propIndex, ignore, deepSlice, smartWrap, reduceWhiteSpace, prepareText, tag, wordDelimiter })`, plus `.revert()`.
- `autoSplit: true` re-splits after fonts load and when the width changes. **Create the animation inside `onSplit` and return it** so SplitText can kill it and carry its progress over to the re-split.
- `aria: 'auto'` (default) puts an `aria-label` on the parent and `aria-hidden` on the pieces. Nested links lose their semantics; for those, use `aria: 'none'` plus a visually hidden copy.
- Avoid `text-wrap: balance` on split text. `font-kerning: none` reduces jumps. The default `tag` is `div`; transforms don't apply to inline `span`.

```tsx
'use client';
import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';

export function RevealHeading({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      SplitText.create(ref.current!, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.08,
            scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
          }),
      });
    });
  }, { scope: ref });
  return <h2 ref={ref}>{children}</h2>;
}
```

### Flip (layout changes driven by React state)

Capture the state **before** `setState`, then call `Flip.from` in `useGSAP` keyed on that state.

```tsx
'use client';
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(Flip, useGSAP);

export function FlipGrid({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const state = useRef<Flip.FlipState | null>(null);
  const [cols, setCols] = useState(3);
  useGSAP(() => {
    if (!state.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return; // reduced: just snap
    Flip.from(state.current, { duration: 0.6, ease: 'power3.inOut', stagger: 0.02 });
  }, { dependencies: [cols], scope: root });
  const toggle = () => { state.current = Flip.getState(root.current!.children); setCols((c) => (c === 3 ? 1 : 3)); };
  return (
    <div ref={root} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} onClick={toggle}>
      {items.map((t) => <div key={t} className="border-2 border-black p-4">{t}</div>)}
    </div>
  );
}
```
For simple cases, Motion's `layout` prop does the same job with less code. Use Flip when you need nesting, `absolute`, or to coordinate it with a timeline.

### DrawSVG + MorphSVG

```tsx
// same shape as RevealHeading; `svg` is a ref to the <svg>, and #star is a hidden <path> in it
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);
useGSAP(() => {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline()
      .from('.stroke', { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' })     // draw from nothing to full
      .to('#blob', { morphSVG: '#star', duration: 0.8, ease: 'expo.inOut' });
  });
}, { scope: svg });
```
DrawSVG works on strokes only (`path`, `line`, `polyline`, `rect`, `circle`). MorphSVG converts shapes to paths for you. 3.14 added a `smooth` option for awkward morphs.

## 4. `split-type` vs GSAP SplitText

Use **GSAP SplitText**. `split-type` 0.3.4 hasn't been published since Oct 2023. It has no `autoSplit`, `mask`, or aria handling, and it costs about the same (4.5K vs 3.7K gz). SplitText is free, re-splits on resize and font load, masks lines, and is reverted by `useGSAP`. The one reason to pick something else is a page with no GSAP at all. In that case, split by words in JSX (`text.split(' ').map(...)`) and animate with Motion `staggerChildren`. That needs no library and keeps the DOM accessible, but don't split lines that way.

## 5. Lenis 1.3 (`lenis`, `lenis/react`) synced with ScrollTrigger

`npm i lenis`. `@studio-freight/lenis` and `@studio-freight/react-lenis` are deprecated renames, so uninstall them.
- Import `lenis/dist/lenis.css` once.
- **Remove `scroll-behavior: smooth` / Tailwind `scroll-smooth` from `<html>`.** It fights Lenis.
- `respectReducedMotion` defaults to **true** in 1.3.x. With reduced motion, `lerp` is forced to 1 (1:1 scrolling) and `scrollTo` and anchors jump instantly. Check `lenis.prefersReducedMotion` for your own branches.
- `root` means Lenis drives `<html>` with native scroll, so `position: sticky`, find-in-page, and ScrollTrigger `pin` work with **no `scrollerProxy`**.
- Nested scrollers (modals, code blocks, maps) need `data-lenis-prevent`, or set `allowNestedScroll: true` (costs perf). Hash links need `anchors: true` (or `{ offset }`). `stopInertiaOnNavigate: true` stops the glide when you click an internal link.
- `ReactLenis` JSON-stringifies `options` for its effect deps, so an inline object is fine. Changing a value recreates the instance.
- `lenisRef.current.lenis` is **undefined on the parent's first effect** because it is set via state after mount. Read it lazily inside the ticker callback, or use `useLenis()`, which falls back to the root store.

```tsx
'use client';
import 'lenis/dist/lenis.css';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  useLenis(ScrollTrigger.update); // feed every Lenis scroll to ScrollTrigger
  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000); // gsap time is seconds
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);
  return (
    <ReactLenis root options={{ autoRaf: false, anchors: true }} ref={lenisRef}>
      {children}
    </ReactLenis>
  );
}
```
Wrap `<body>` contents with it in `app/layout.tsx`. A layout can be a Server Component and still render this client component. Without GSAP, `<ReactLenis root />` with the default `autoRaf: true` is all you need, and since `lenis/react` is already a client module it can go straight into a server layout. Don't combine Lenis with GSAP ScrollSmoother; pick one.

## 6. Motion v14 (`motion/react`)

`npm i motion@^14`. Moving from 12 to 13 has one breaking change: `@emotion/is-prop-valid` is no longer auto-detected, which only matters for styled-components or Emotion users. 14 has no breaking changes. `framer-motion` is the same library under its old name; use `motion`.

- Imports: `motion/react` (client file), `motion/react-client` (`import * as motion from 'motion/react-client'` works **inside Server Components**), `motion/react-m` + `LazyMotion` (`domAnimation` +24K, `domMax` +38K per docs), and `motion/react-mini` (`useAnimate` WAAPI-only, about 3.3–3.8K).
- New in 14: `motion/react-animate-view` (`AnimateView`, which declares "requires React and React DOM 19.3 or later") wraps view transitions with Motion transitions. Prefer plain React `<ViewTransition>` until you need spring physics there.
- Springs: `transition={{ type: 'spring', visualDuration, bounce }}` is the most predictable option for designers. 14.12 made it respect velocity.
- Reduced motion: put `<MotionConfig reducedMotion="user">` around the app. Use `useReducedMotion()` for scroll-linked values, because MotionConfig does not neutralize `useTransform` outputs that you pipe into `style`.

```tsx
'use client';
import { motion, MotionConfig, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ParallaxCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  return (
    <motion.div ref={ref} style={{ y }}
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.3 }}
      whileHover={{ rotate: -2, scale: 1.02 }} transition={{ type: 'spring', visualDuration: 0.4, bounce: 0.2 }}>
      {children}
    </motion.div>
  );
}
```
Smaller bundle: `<LazyMotion features={domAnimation} strict><m.div .../></LazyMotion>` with `import * as m from 'motion/react-m'`. `strict` throws if a full `motion.*` sneaks in.

**Motion vs GSAP on one site:** both are fine together (about 90K gz combined). Rule of thumb: Motion for component state (presence, hover, layout, gestures), GSAP for anything timeline- or scroll-scrubbed and for text and SVG. Never animate the same property of the same element with both.

## 7. CSS scroll-driven animations (zero JS)

Support: Chrome/Edge 115+ and Safari 26+ (desktop and iOS). Firefox stable still needs a flag; caniuse lists the default-on version as 159, which is not released yet. Global support is about 89%. Treat it as **progressive enhancement** and gate it with `@supports`, so unsupported browsers simply show the content.

```css
/* app/globals.css (Tailwind v4; plain CSS, nesting is lowered by Lightning CSS) */
@layer components {
  .reveal-on-scroll {
    @media (prefers-reduced-motion: no-preference) {
      @supports (animation-timeline: view()) {
        animation: reveal-up linear both;      /* shorthand FIRST... */
        animation-timeline: view();            /* ...it resets animation-timeline */
        animation-range: entry 10% cover 35%;
      }
    }
  }
  .scroll-progress {
    position: fixed; inset: 0 0 auto; height: 4px; transform-origin: left; background: var(--color-pink, hotpink);
    @supports (animation-timeline: scroll()) {
      animation: grow-x linear both;
      animation-timeline: scroll(root);
    }
  }
}
@keyframes reveal-up { from { opacity: 0; translate: 0 3rem; } }
@keyframes grow-x { from { scale: 0 1; } }
```
- Tailwind v4 has no `animation-timeline` utilities. Arbitrary `[animation-timeline:view()]` works, but utility ordering against `animate-*` isn't guaranteed, so prefer a component class like the one above.
- Animate only `transform`, `translate`, `scale`, `opacity`, and `clip-path` so the animation stays off the main thread.
- Good fits: section reveals, image parallax (`animation-range: cover`), sticky-header shrink, progress bars, horizontal marquee speed. Bad fits: anything sequenced, anything that needs callbacks, and split text. Use GSAP for those.

## 8. View transitions in Next

- **React 19.3** (2026-09-09) made `<ViewTransition>` and `addTransitionType` **stable**: `import { ViewTransition, addTransitionType } from 'react'`. Props: `enter`, `exit`, `update`, `share`, `default`, `name`, each taking a class string or a map of transition type to class. There are also `onEnter`, `onExit`, `onUpdate`, and `onShare` callbacks.
- **Next 16.4.x docs:** "View transitions work in the App Router with no configuration." `<Link transitionTypes={['nav-forward']}>` exists since **16.2**. On **Next 16.1/16.2** you need `experimental: { viewTransition: true }`, which the docs flag as "strongly advise against using this feature in production". **Plinth (16.1.6) should upgrade to `next@16.4.x` + `react@19.3.x` first.**
- Only Transition updates animate: navigations, `startTransition`, Suspense reveals, and `useDeferredValue`. A `<ViewTransition>` only does enter and exit if it renders before any DOM node in its subtree. Use `default="none"` so you don't cross-fade everything.
- Browser support per the Next docs: Chromium 125+ and recent Safari and Firefox. Elsewhere, navigation just doesn't animate.

```tsx
import { ViewTransition } from 'react';
import Link from 'next/link';

export function Card({ id, title }: { id: string; title: string }) {
  return (
    <Link href={`/work/${id}`} transitionTypes={['nav-forward']}>
      <ViewTransition name={`work-${id}`} share="morph" default="none"><h3>{title}</h3></ViewTransition>
    </Link>
  );
}
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition default="none"
      enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
      exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}>
      {children}
    </ViewTransition>
  );
}
```
```css
::view-transition-old(.nav-forward) { --slide-offset: -60px; animation: 150ms ease-in both fade reverse, 400ms ease-in-out both slide reverse; }
::view-transition-new(.nav-forward) { --slide-offset: 60px;  animation: 210ms ease-out 150ms both fade, 400ms ease-in-out both slide; }
@keyframes fade  { from { opacity: 0; } }
@keyframes slide { from { translate: var(--slide-offset); } }
::view-transition { pointer-events: none; }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation-duration: 0s !important; animation-delay: 0s !important; }
}
```
Shared `name`s must be unique on the page at any moment. If the destination suspends into a fallback first, no morph pair forms. Plinth is a single page today. View transitions only pay off once case studies get their own routes (a work-grid to `/work/[slug]` morph). Don't use them to animate in-page sections.

## 9. React Three Fiber 9 + drei 10 + three 0.187

`npm i three @react-three/fiber @react-three/drei` and `npm i -D @types/three`. **R3F 9 pairs with React 19** (v8 with 18).
- **Peer cap `react >=19 <19.4`.** When React 19.4 ships, installs will conflict until R3F bumps its peer range. Pin `react`/`react-dom` to `~19.3` if you ship R3F.
- Neither package declares `'use client'`, so put the scene in a client file and load it with `dynamic({ ssr: false })` from **another client file**. That keeps about 250–290K gz out of the initial JS.
- drei `useGLTF` fetches Draco decoders from `www.gstatic.com` by default. For CSP, self-host them and pass the path: `useGLTF(url, '/draco/')`. drei also pulls heavy optional deps such as mediapipe and hls.js into `node_modules`; they are only bundled if you import them.
- Perf: `dpr={[1, 2]}`, `frameloop="demand"` for static scenes, drei `<PerformanceMonitor>` / `<AdaptiveDpr>`, and one shared canvas with drei `<View>` when several sections need 3D. Use `@react-three/postprocessing` 3.2.2 (needs fiber >=9.7) sparingly.
- Reduced motion: switch to `frameloop="demand"`, stop `useFrame` deltas, and `Float enabled={false}`.

```tsx
// components/three/Scene.tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import { useRef } from 'react';
import type { Mesh } from 'three';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

function Knot({ spin }: { spin: boolean }) {
  const ref = useRef<Mesh>(null!);
  useFrame((_, dt) => { if (spin) ref.current.rotation.y += dt * 0.4; });
  return (<mesh ref={ref}><torusKnotGeometry args={[1, 0.32, 200, 24]} /><meshStandardMaterial color="#ff4fa3" roughness={0.3} /></mesh>);
}
export default function Scene() {
  const reduce = usePrefersReducedMotion();
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 45 }} frameloop={reduce ? 'demand' : 'always'}>
      <ambientLight intensity={0.6} /><directionalLight position={[3, 3, 3]} />
      <Float enabled={!reduce} speed={1.5} floatIntensity={0.6}><Knot spin={!reduce} /></Float>
      <Environment preset="city" />
    </Canvas>
  );
}
```
```tsx
// components/three/SceneSlot.tsx: this file is what Server Components render
'use client';
import dynamic from 'next/dynamic';
const Scene = dynamic(() => import('./Scene'), { ssr: false, loading: () => <div className="aspect-square w-full bg-neutral-100" /> });
export function SceneSlot() { return <div className="aspect-square w-full"><Scene /></div>; }
```
`<Environment preset>` fetches its HDRs from `raw.githack.com`, which is not a production CDN. For production, copy the 1k `.hdr` into `/public` and use `<Environment files="/hdr/potsdamer_platz_1k.hdr" />`.

## 10. OGL 1.0.11 (lightweight WebGL)

Use it for one custom fragment shader (grain, dither, gradient, image distortion) at about 13K gz instead of about 250K for R3F. It hasn't changed since Jan 2025, ships ESM plus types, and has no React bindings, so you manage the lifecycle yourself.

```tsx
'use client';
import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';

const vertex = `attribute vec2 uv; attribute vec2 position; varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }`;
const fragment = `precision highp float; uniform float uTime; varying vec2 vUv;
void main() { vec3 c = 0.5 + 0.5 * cos(uTime * 0.3 + vUv.xyx * 3.0 + vec3(0.0, 2.0, 4.0)); gl_FragColor = vec4(c, 1.0); }`;

export function OglBackground({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2), alpha: true });
    const gl = renderer.gl;
    el.appendChild(gl.canvas);
    const program = new Program(gl, { vertex, fragment, uniforms: { uTime: { value: 0 } } });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
    const ro = new ResizeObserver(() => renderer.setSize(el.clientWidth, el.clientHeight));
    ro.observe(el);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const frame = (t: number) => {
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
      if (!reduce) raf = requestAnimationFrame(frame); // reduced: draw one static frame
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); gl.canvas.remove(); };
  }, []);
  return <div ref={host} aria-hidden className={className} />;
}
```
Add an IntersectionObserver that pauses the loop offscreen if the effect sits mid-page. Paper does this for you.

## 11. `@paper-design/shaders-react` 0.0.82 (shader backgrounds)

It ships a large set of ready-made, tunable shaders at about 8–10K gz each and declares `'use client'`. Components: `MeshGradient`, `StaticMeshGradient`, `StaticRadialGradient`, `GrainGradient`, `Dithering`, `ImageDithering`, `HalftoneDots`, `HalftoneCmyk`, `PaperTexture`, `FlutedGlass`, `Water`, `LiquidMetal`, `Heatmap`, `LensDistortion`, `GemSmoke`, `Warp`, `Swirl`, `Spiral`, `GodRays`, `SmokeRing`, `NeuroNoise`, `PerlinNoise`, `SimplexNoise`, `Voronoi`, `Metaballs`, `Waves`, `DotOrbit`, `DotGrid`, `ColorPanels`, `PulsingBorder`, plus `ShaderMount` for your own GLSL.
- **Pre-1.0 and it ships often** (one release came out the day this was verified), so install with `-E` to pin the exact version, because props get renamed.
- Shared props: `speed` (0 **stops the RAF entirely**), `frame` (pick a static frame), `fit`, `scale`, `rotation`, `offsetX/Y`, `minPixelRatio` (default 2), `maxPixelCount` (cap fill cost on 4K screens), `width`/`height`, plus all `div` props. It **auto-pauses when offscreen or the tab is hidden** (verified in source).
- SSR renders the empty wrapper `div`, so size it with CSS (`absolute inset-0`) to avoid CLS.

```tsx
'use client';
import { MeshGradient, Dithering } from '@paper-design/shaders-react';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

export function ShaderBg() {
  const reduce = usePrefersReducedMotion();
  return (
    <MeshGradient aria-hidden className="absolute inset-0 -z-10"
      colors={['#ff4fa3', '#ffd23f', '#1fd1c1', '#2f5bff']} distortion={0.8} swirl={0.1} grainOverlay={0.15}
      speed={reduce ? 0 : 0.4} maxPixelCount={1920 * 1080} />
  );
}
export function DitherBg() {
  return <Dithering aria-hidden className="absolute inset-0 -z-10" colorBack="#000000" colorFront="#ffd23f" shape="warp" type="4x4" speed={0.3} />;
}
```
For a neo-brutalist palette, **Dithering, HalftoneDots/Cmyk, PaperTexture, and FlutedGlass** read as print or riso and look intentional. A soft `MeshGradient` reads as generic SaaS. `@shaderscn` (shadcn registry) and Cult UI "Hero Dithering/Halftone" are prebuilt Paper sections.

## 12. Rive (`@rive-app/react-canvas` 4.41.0)

Pick a package: `react-canvas` (Canvas2D, full features, about 1 MB gz WASM), `react-canvas-lite` (doesn't render Rive Text or play Rive Audio, 369K gz WASM), or `react-webgl2` (the Rive Renderer, needed for advanced effects such as feathering; Rive's current docs default to it). All three expose the same hooks.
- It is CJS with no `'use client'`, so import it from a client file. Lazy-load it with `dynamic({ ssr: false })` if it sits below the fold.
- WASM comes from unpkg or jsDelivr by default. To self-host, copy `node_modules/@rive-app/canvas/rive.wasm` to `/public` and call `RuntimeLoader.setWasmUrl('/rive.wasm')` (exported from the same package) before first use. The file must match the installed version.
- **State-machine inputs (`useStateMachineInput`) are deprecated** ("will be removed in a future major"). Use **data binding** instead: `autoBind: true` plus `useViewModelInstanceBoolean/Number/String/Trigger/Color/Enum(path, rive?.viewModelInstance)`, which return `{ value, setValue }` (triggers return `{ trigger }`).

```tsx
'use client';
import { useRive, useViewModelInstanceBoolean, Layout, Fit, Alignment } from '@rive-app/react-canvas';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

export function RiveBadge() {
  const reduce = usePrefersReducedMotion();
  const { rive, RiveComponent } = useRive({
    src: '/rive/badge.riv', stateMachines: 'State Machine 1', autoplay: !reduce, autoBind: true,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
  });
  const { setValue: setHovered } = useViewModelInstanceBoolean('hovered', rive?.viewModelInstance);
  return (
    <div className="size-40" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <RiveComponent aria-label="Plinth badge" role="img" />
    </div>
  );
}
```
Use it only when a designer owns a `.riv` file with real interactivity (mascots, interactive diagrams, product toggles). The WASM cost isn't worth it for a looping icon.

## 13. dotLottie (`@lottiefiles/dotlottie-react` 0.22.3)

It's a ThorVG/WASM renderer for `.lottie` files (zipped, can hold themes, state machines, and multiple animations) and also plays Lottie JSON. It declares `'use client'`.
- Exports: `DotLottieReact`, `DotLottieWorkerReact` (renders in a Web Worker, which keeps the main thread free), `setWasmUrl`, and `setWorkerUrl`. Props include `src | data`, `autoplay`, `loop`, `speed`, `mode`, `segment`, `marker`, `layout`, `renderConfig { autoResize, devicePixelRatio, freezeOnOffscreen (default true), quality }`, `themeId`, `stateMachineId`, and `dotLottieRefCallback`, which gives you the instance for `play()`, `pause()`, `setFrame()`, and `totalFrames`.
- `playOnHover` is **deprecated**. Use `onMouseEnter`/`onMouseLeave` with the instance from `dotLottieRefCallback`.
- WASM loads from jsDelivr (with unpkg as fallback) by default. To self-host, copy `node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm` to `/public/wasm/` and call `setWasmUrl` with that path. Keep it version-matched.

```tsx
'use client';
import { DotLottieReact, setWasmUrl } from '@lottiefiles/dotlottie-react';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';
setWasmUrl('/wasm/dotlottie-player.wasm'); // optional self-host

export function LottieIcon() {
  const reduce = usePrefersReducedMotion();
  return (
    <DotLottieReact src="/lottie/check.lottie" autoplay={!reduce} loop={!reduce}
      renderConfig={{ autoResize: true, freezeOnOffscreen: true }} style={{ width: 96, height: 96 }} />
  );
}
```
With reduced motion it shows frame 0. If frame 0 is blank, use the instance's `load` event plus `setFrame(totalFrames - 1)` to show a meaningful still. For a handful of simple icons, animated SVG plus CSS or GSAP is lighter.

## 14. Component collections (copy-paste via shadcn registries)

All five are in the official shadcn registry index, so you install them with `npx shadcn@latest add @<ns>/<item>`. Namespaces: `@react-bits`, `@magicui`, `@aceternity`, `@motion-primitives`, `@cult-ui`. React Bits items carry a variant suffix such as `@react-bits/SplitText-TS-TW`.
- **Repo gotcha:** `shadcn add` needs a `components.json`, and `shadcn init` **rewrites `globals.css` tokens and adds `lib/utils.ts`**. Plinth keeps its design tokens in `globals.css`. Either commit first and revert the CSS diff, or fetch the item JSON (for example `https://magicui.design/r/marquee`), copy the `files[].content`, and fix the imports.
- Reduced-motion coverage, from spot-checking the registry JSON: the React Bits items checked (SplitText, ScrollReveal, Aurora, Silk, Iridescence, Hyperspeed) **do** check reduced motion. The Magic UI (blur-fade, number-ticker), Aceternity (aurora-background), Motion Primitives (text-effect), and Cult UI (hero-dithering) items checked **do not**. `MotionConfig reducedMotion="user"` covers the Motion-based ones. CSS-keyframe effects such as Aceternity's need your own `motion-reduce:` guard.
- Dependencies: Magic UI, Aceternity, Motion Primitives, and Cult UI are built on `motion`. React Bits text components use `gsap` + `@gsap/react`, and its backgrounds use raw WebGL or `three`.

**Avoid: tired "AI-generated landing page" clichés.** Any of these instantly dates a site and fights a neo-brutalist look.
- Aceternity: Aurora Background, Background Beams (+Collision), Meteors, Spotlight/Spotlight New, Lamp, Sparkles, Background Gradient Animation, Wavy Background, Vortex, Shooting/Glowing Stars, Moving Border, Hover Border Gradient, Card Spotlight, Glare/3D/Evervault cards, Text Generate Effect, Typewriter, Flip Words, Tracing Beam, Google Gemini Effect, Macbook Scroll, Hero Parallax, Infinite Moving Cards (testimonial treadmill), Globe/World Map.
- Magic UI: Border Beam, Shine Border, Meteors, Retro Grid, Animated Beam, Shimmer/Rainbow Button, Magic Card (cursor spotlight), Particles, Aurora Text, Sparkles Text, Animated Gradient Text, Light Rays, Warp Background, Orbiting Circles, Globe, Cool Mode/Confetti.
- React Bits: Aurora, Silk, Iridescence, Galaxy, Hyperspeed, Light Rays, Beams, Threads, Orb, Plasma, Dark Veil, Particles, Ballpit, Splash/Blob cursor, Click Spark, Glitch/Fuzzy/Shiny/Gradient text, Decrypted Text, Star Border, Spotlight Card, Lanyard.
- Motion Primitives / Cult UI: Spotlight, Glow Effect, Border Trail, Text Shimmer (reads as an "AI is thinking" loader), Halo-*, Border Beam Button/Card/Input, Cosmic Button, Grid Beam, Dynamic Island on a marketing site.
- General smells: glow borders that rotate on a conic gradient, cursor-follow spotlights on cards, purple-to-blue aurora gradients, starfield or meteor hero sections, "typing" headlines, 3D tilt on every card, gradient-text everything.

**Fine to use with taste.** Restyle every one of them to your tokens.
- Motion Primitives (the most restrained set): TextEffect (per word or line), TextRoll, TextMorph, SlidingNumber/AnimatedNumber, AnimatedGroup, InView, TransitionPanel, MorphingDialog/MorphingPopover, Disclosure/Accordion, InfiniteSlider, ProgressiveBlur, Magnetic (subtle), ScrollProgress.
- Magic UI: Marquee, Number Ticker, Blur Fade (short distance), Text Animate, Dot/Grid Pattern (static), Terminal, device mockups, Animated List.
- React Bits: Scroll Velocity (marquee driven by scroll velocity, very on-brand for brutalism), Flowing Menu, Sticker Peel, Pixel Transition, Masonry, Circular Gallery (one statement moment), Text Pressure / Variable Proximity (variable fonts only), Count Up, Magnet, Dither. For SplitText, ScrollReveal, and ScrollFloat, write the 20 lines yourself against §3 instead.
- Cult UI: Direction Aware Tabs, Texture Button/Card (tactile, brutalist-adjacent), Family Button/Drawer, Expandable, Shift Card, Text GIF, Pixel Heading, Squiggle Arrow, Logo Carousel, the Paper-based Hero Dithering/Halftone.
- Aceternity (few): Compare (before/after slider), Sticky Scroll Reveal, Timeline, Focus Cards, Apple Cards Carousel, Expandable Card. Rewrite their styling completely.

## 15. Recommended setup for a neo-brutalist marketing site (Plinth)

1. Keep **Motion** (upgrade to `^14`) for hover, tap, presence, and layout. Add `<MotionConfig reducedMotion="user">` in `app/layout.tsx`.
2. Add **`gsap` + `@gsap/react`** with `lib/gsap.ts`. Use SplitText line-mask reveals on section headings, ScrollTrigger for one or two pinned or scrubbed moments (the work case studies), and DrawSVG for hand-drawn underlines and arrows. Hard eases (`expo.out`, `power4.inOut`) and `steps(n)` suit brutalism better than floaty springs.
3. Use **CSS `view()` reveals** for everything that's just "fade or slide in". Ship them with `@supports`.
4. **Lenis** is optional. Add it only with the GSAP-ticker sync from §5, and remove `scroll-smooth` if you do.
5. For one **shader**, use Paper `Dithering` or `HalftoneDots` in brand yellow or pink behind the hero, with `speed=0` under reduced motion. Skip R3F unless there is a real 3D asset.
6. **View transitions**: after upgrading to next 16.4 + react 19.3, add a work-card to case-study morph.
7. Don't use Rive or dotLottie unless a designer is delivering `.riv` or `.lottie` files.

Performance checklist: animate only transform, opacity, and clip-path; never `top/left/width/height`. Lazy-load canvases and keep LCP text out of them. Use `will-change` only during an animation. Cap DPR at 2. Pause loops offscreen. Test with DevTools "Emulate prefers-reduced-motion: reduce" and a 4x CPU throttle.

## Sources
npm registry (`npm view`), plus type definitions and source read from the installed packages · gsap.com (SplitText docs, resources/React, matchMedia docs, blog/3-15) · motion.dev (react-upgrade-guide, react-reduce-bundle-size, react-accessibility) · Lenis bundled README and packages/react/README · react.dev/blog/2026/09/09/react-19-3 · Next docs bundled in next@16.4.6 (guides/view-transitions) and next@16.2.1 (viewTransition config) · r3f.docs.pmnd.rs installation · rive.app/docs/runtimes/react · caniuse animation-timeline view() · ui.shadcn.com/r/registries.json
