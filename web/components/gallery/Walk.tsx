"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import StageFallback from "./StageFallback";
import { setWalkProgress } from "./scene";
import Arrow from "../ui/Arrow";
import { caseStudies, collection, contactData, footerData, hero, reserved, type CaseStudy } from "../../lib/data";

const GalleryScene = dynamic(() => import("./GalleryScene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function probeWebGL(): { ok: boolean; lowPower: boolean } {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return { ok: false, lowPower: false };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return { ok: true, lowPower: /swiftshader|llvmpipe|software|basic render/i.test(name) };
  } catch {
    return { ok: false, lowPower: false };
  }
}

const HERO_LINES = [["We build the"], ["software your"], ["business", "stands on."]];

export default function Walk() {
  const walkRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(0);
  const [gl, setGl] = useState<{ ok: boolean; lowPower: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [still, setStill] = useState(false);

  // Scroll position through the walk → camera progress (0 entrance … 1 reserved plinth).
  useEffect(() => {
    const el = walkRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const travel = el.offsetHeight - stage.offsetHeight;
      const p = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 1) : 0;
      setWalkProgress(p);
      setStop(Math.round(p * 3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px 0px" });
    io.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Reduced motion: the camera cuts between stops and the sculptures stand still.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // The 3D room loads after the page is idle, never before first paint.
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    let idle = 0;
    let timer = 0;
    const start = () => {
      const run = () => setGl(probeWebGL());
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(run, { timeout: 1200 });
      else timer = window.setTimeout(run, 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idle) window.cancelIdleCallback(idle);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const [w1, w2] = caseStudies;

  return (
    <div className="walk" ref={walkRef}>
      <div className="stage" ref={stageRef} data-stop={stop} data-ready={ready ? "true" : "false"} aria-hidden="true">
        <StageFallback />
        {gl?.ok && (
          <SceneBoundary onFail={() => setGl({ ok: false, lowPower: false })}>
            <GalleryScene
              onReady={() => {
                setReady(true);
                // re-measure once the stage has settled, so the canvas always fills it
                requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
              }} still={still} lowPower={gl.lowPower} active={active} />
          </SceneBoundary>
        )}
      </div>

      <div className="walk-flow">
        <section className="screen screen--hero" id="top" aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero-title" aria-label={hero.title}>
            {HERO_LINES.map((parts, i) => (
              <span key={i} className="hero-line" aria-hidden="true">
                {parts.map((part, j) => (
                  <span key={part} style={{ animationDelay: `${120 + (i + j) * 110}ms` }}>
                    {part}
                    {j < parts.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div className="hero-intro">
            <p>{hero.intro}</p>
            <div className="actions">
              <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                <span className="btn-dot" aria-hidden="true" />
                {hero.primaryCta}
                <span className="sr-only"> (opens the project form in a new tab)</span>
              </a>
              <a className="text-link" href={`mailto:${footerData.email}`}>
                {hero.secondaryCta}
              </a>
            </div>
          </div>
          <a className="cue" href="#collection">
            <span className="cue-tile">
              <Arrow dir="down" />
            </span>
            {hero.cue}
          </a>
        </section>

        <section className="collection" id="collection" aria-labelledby="collection-title">
          <div className="screen screen--right">
            <div className="label-col">
              <div className="collection-head">
                <h2 id="collection-title" className="h2">
                  {collection.heading}
                </h2>
                <p className="lede">{collection.lede}</p>
              </div>
              <WallLabel work={w1} />
            </div>
          </div>
          <div className="screen screen--left">
            <div className="label-col">
              <WallLabel work={w2} />
            </div>
          </div>
          <div className="screen screen--left screen--reserved" id="reserved">
            <div className="label-col">
              <article className="wall-label wall-label--reserved" aria-labelledby="reserved-title">
                <p className="wl-tag">
                  <span className="red-dot" aria-hidden="true" />
                  {reserved.tag}
                </p>
                <h3 id="reserved-title" className="wl-big">
                  {reserved.heading}
                </h3>
                <p className="wl-text">{reserved.body}</p>
                <div className="actions">
                  <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                    <span className="btn-dot" aria-hidden="true" />
                    {hero.primaryCta}
                    <span className="sr-only"> (opens the project form in a new tab)</span>
                  </a>
                  <a className="text-link" href={`mailto:${footerData.email}`}>
                    {footerData.email}
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function WallLabel({ work }: { work: CaseStudy }) {
  const id = `label-${work.id}`;
  return (
    <article className="wall-label" aria-labelledby={id}>
      <p className="wl-artist">Plinth</p>
      <h3 id={id} className="wl-title">
        <cite>{work.project}</cite>
      </h3>
      <p className="wl-kind">{work.kind}</p>
      <p className="wl-medium">{work.medium}</p>
      <p className="wl-text">{work.labelText}</p>
      <p className="wl-note">
        <Arrow dir="right" className="wl-note-arrow" />
        <span>
          <strong>Relevant if</strong> {work.relevantIf}
        </span>
      </p>
    </article>
  );
}
