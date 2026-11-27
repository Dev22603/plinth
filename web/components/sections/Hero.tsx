"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Plate, { FINAL, GAP, INITIAL } from "../stack/Plate";
import { LEVEL, ORDER_BOTTOM_UP, Stack } from "../stack/Stack";
import { ArrowOut } from "../ui/Icons";
import { contactData, footerData, hero, layersIntro } from "../../lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Keep in sync with the `pinned` media query in globals.css */
export const PINNED_QUERY =
  "(min-width: 1100px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(PINNED_QUERY, () => {
        const q = gsap.utils.selector(root);
        const plate = ".plate--stage";
        const stack = q(`${plate} .js-stack`)[0];
        const layers = ORDER_BOTTOM_UP.map((id) => q(`${plate} .layer[data-part="${id}"]`)[0]);
        const bottomUp = ["base", ...ORDER_BOTTOM_UP];
        const leaders = bottomUp.map((id) => q(`${plate} .js-leader[data-for="${id}"]`)[0]);
        const labels = q(`${plate} .js-label`).reverse(); // rendered top-down

        // drive the stack group's transform attribute directly: no GSAP origin maths on a scaled SVG group
        const pose = { ...INITIAL };
        const place = () => stack.setAttribute("transform", `translate(${pose.x} ${pose.y}) scale(${pose.s})`);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(q(".js-hero-copy"), { autoAlpha: 0, y: -48, duration: 0.22, ease: "power1.in" }, 0)
          .to(pose, { x: FINAL.x, y: FINAL.y, s: FINAL.s, duration: 0.4, ease: "power2.inOut", onUpdate: place }, 0)
          .to(layers, {
            y: (i: number) => -LEVEL[ORDER_BOTTOM_UP[i]] * GAP,
            duration: 0.32,
            stagger: 0.04,
            ease: "power2.inOut",
          }, 0.08)
          .fromTo(q(`${plate} .js-axis`), { autoAlpha: 0, scaleY: 0 }, { autoAlpha: 1, scaleY: 1, transformOrigin: "50% 100%", duration: 0.3 }, 0.16)
          .fromTo(q(".js-layers-copy"), { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0.18)
          .fromTo(leaders, { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, transformOrigin: "0% 50%", duration: 0.12, stagger: 0.04 }, 0.42)
          .fromTo(labels, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.12, stagger: 0.04, ease: "power2.out" }, 0.46)
          .to({}, { duration: 0.26 });

        // "Layers" in the nav: jump to the fully exploded state instead of a hidden section
        const st = tl.scrollTrigger!;
        const onClick = (e: MouseEvent) => {
          const a = (e.target as Element | null)?.closest?.('a[href="#layers"]');
          if (!a) return;
          e.preventDefault();
          window.scrollTo({ top: st.end - window.innerHeight * 0.2, behavior: "smooth" });
        };
        document.addEventListener("click", onClick);
        return () => {
          document.removeEventListener("click", onClick);
          Object.assign(pose, INITIAL);
          place();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="stage" aria-labelledby="hero-title">
      <div className="wrap stage__grid">
        <div className="stage__copy">
          <div className="stage__hero js-hero-copy">
            <h1 id="hero-title" className="h1 reveal" style={{ "--d": "80ms" } as React.CSSProperties}>
              {hero.title}
            </h1>
            <p className="lede reveal" style={{ "--d": "260ms" } as React.CSSProperties}>
              {hero.lede}
            </p>
            <div className="stage__actions reveal" style={{ "--d": "420ms" } as React.CSSProperties}>
              <a className="btn btn--primary" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                {hero.primary}
                <ArrowOut />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="stage__email">
                {hero.emailPrefix} <a className="link" href={`mailto:${footerData.email}`}>{footerData.email}</a>
              </p>
            </div>
          </div>
          <div className="stage__layers-copy js-layers-copy">
            <h2 className="h2">{layersIntro.title}</h2>
            <p className="body-lg">{layersIntro.body}</p>
            <p className="hint">{layersIntro.hint}</p>
          </div>
        </div>
        <div className="stage__figure">
          <div className="stage__plate">
            <Plate mode="stage" />
          </div>
          <div className="stage__static">
            <Stack
              className="stack--hero"
              drop
              title="The Plinth stack: interface, logic and API, AI and data layers resting on a foundation"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
