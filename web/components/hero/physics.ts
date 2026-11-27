// Hero physics: blocks drop onto the plinth and can be grabbed and thrown.
// matter-js runs the simulation; the blocks are real DOM elements moved with transforms,
// so labels stay crisp and use the page's own type.
import type MatterNS from "matter-js";

type MatterLib = typeof MatterNS;
type Body = MatterNS.Body;

export type PhysicsOptions = {
  hero: HTMLElement;
  blocks: HTMLElement[]; // live block elements, in drop order (bottom of the stack first)
  shadows: HTMLElement[]; // one thickness element per block
  targets: HTMLElement[]; // the static tower's blocks: where each live block aims when dropped
  plinth: HTMLElement;
  copy: HTMLElement | null; // text the blocks collide with
  ceilingY: number; // under the fixed nav
};

const STEP = 1000 / 60;
const THICK = 5;
const MAX_SPEED = 34;
const DROP_GAP = 115;

// small, fixed tilts so the opening pile looks hand-stacked but lands the same way every time
const TILT = [0.035, -0.05, 0.03, -0.025, 0.06, -0.04, 0.025, -0.07, 0.05, -0.03];
const NUDGE = [0, 4, -3, 2, -2, 3, -4, 2, -1, 3];

export function startPhysics(Matter: MatterLib, o: PhysicsOptions) {
  const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;

  const engine = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
  engine.gravity.y = 1.45;
  const world = engine.world;

  let W = 0;
  let H = 0;
  let statics: Body[] = [];
  let ceiling: Body | null = null;
  let timers: number[] = [];
  let raf = 0;
  let running = false;
  let last = 0;
  let acc = 0;

  const n = o.blocks.length;
  const bodies: (Body | null)[] = new Array(n).fill(null);
  // Blocks drop without spinning so the opening stack lands neat and the same way every time.
  // The first grab hands rotation back to every block, and from then on it's real physics.
  const inertia: number[] = new Array(n).fill(0);
  let locked = false;
  function unlock() {
    if (!locked) return;
    locked = false;
    bodies.forEach((b, i) => {
      if (b && inertia[i]) Body.setInertia(b, inertia[i]);
    });
  }
  const sizes = o.blocks.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));
  o.shadows.forEach((s, i) => {
    s.style.width = `${sizes[i].w}px`;
    s.style.height = `${sizes[i].h}px`;
  });

  // ── geometry ────────────────────────────────────────────────────────────
  const heroRect = () => o.hero.getBoundingClientRect();

  function lineRects(el: Element, hr: DOMRect) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const lines: { l: number; t: number; r: number; b: number }[] = [];
    for (const r of Array.from(range.getClientRects())) {
      if (r.width < 3 || r.height < 3) continue;
      const hit = lines.find((x) => Math.abs(x.t - r.top) < r.height * 0.5);
      if (hit) {
        hit.l = Math.min(hit.l, r.left);
        hit.r = Math.max(hit.r, r.right);
        hit.t = Math.min(hit.t, r.top);
        hit.b = Math.max(hit.b, r.bottom);
      } else lines.push({ l: r.left, t: r.top, r: r.right, b: r.bottom });
    }
    return lines.map((x) => ({ x: x.l - hr.left, y: x.t - hr.top, w: x.r - x.l, h: x.b - x.t }));
  }

  function staticRect(x: number, y: number, w: number, h: number) {
    return Bodies.rectangle(x + w / 2, y + h / 2, w, h, { isStatic: true, friction: 0.8, restitution: 0.05 });
  }

  function buildStatics() {
    if (statics.length) Composite.remove(world, statics);
    const hr = heroRect();
    W = hr.width;
    H = hr.height;
    const T = 400;
    statics = [
      staticRect(-W, H, W * 3, T), // floor at the bottom edge of the hero
      staticRect(-T, -H * 2, T, H * 4), // left wall
      staticRect(W, -H * 2, T, H * 4), // right wall
    ];
    const p = o.plinth.getBoundingClientRect();
    statics.push(staticRect(p.left - hr.left, p.top - hr.top, p.width, p.height));

    if (o.copy) {
      const textEls = o.copy.querySelectorAll("h1, p");
      textEls.forEach((el) => {
        for (const r of lineRects(el, hr)) statics.push(staticRect(r.x - 2, r.y + 2, r.w + 4, r.h - 2));
      });
      o.copy.querySelectorAll(".btn, .link").forEach((el) => {
        const r = el.getBoundingClientRect();
        statics.push(staticRect(r.left - hr.left - 2, r.top - hr.top - 2, r.width + 4, r.height + 9));
      });
    }
    Composite.add(world, statics);
    if (ceiling) addCeiling();
  }

  function addCeiling() {
    if (ceiling) Composite.remove(world, ceiling);
    ceiling = staticRect(-W, o.ceilingY - 400, W * 3, 400);
    Composite.add(world, ceiling);
  }

  // ── drop sequence ───────────────────────────────────────────────────────
  function clearTimers() {
    timers.forEach((t) => window.clearTimeout(t));
    timers = [];
  }

  function spawn(i: number, tx: number) {
    const { w, h } = sizes[i];
    const body = Bodies.rectangle(tx + (NUDGE[i % NUDGE.length] ?? 0), -h - 40, w, h, {
      chamfer: { radius: Math.min(11, h * 0.2) },
      angle: locked ? 0 : (TILT[i % TILT.length] ?? 0),
      restitution: 0.12,
      friction: 0.65,
      frictionStatic: 0.9,
      frictionAir: 0.009,
      density: 0.0018,
      slop: 0.03,
    });
    Body.setVelocity(body, { x: 0, y: 7 });
    inertia[i] = body.inertia;
    if (locked) Body.setInertia(body, Infinity);
    Composite.add(world, body);
    bodies[i] = body;
    o.blocks[i].style.opacity = "1";
    o.shadows[i].style.opacity = "1";
  }

  function drop(delay = 120) {
    clearTimers();
    release();
    locked = true;
    bodies.forEach((b, i) => {
      if (b) Composite.remove(world, b);
      bodies[i] = null;
      o.blocks[i].style.opacity = "0";
      o.shadows[i].style.opacity = "0";
    });
    if (ceiling) {
      Composite.remove(world, ceiling);
      ceiling = null;
    }
    const hr = heroRect();
    const xs = o.targets.map((el) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2 - hr.left;
    });
    for (let i = 0; i < n; i++) timers.push(window.setTimeout(() => spawn(i, xs[i]), delay + i * DROP_GAP));
    timers.push(window.setTimeout(addCeiling, delay + n * DROP_GAP + 1500));
  }

  // ── grabbing and throwing ───────────────────────────────────────────────
  let grab: { i: number; c: MatterNS.Constraint; pid: number } | null = null;
  let samples: { x: number; y: number; t: number }[] = [];

  function toLocal(e: PointerEvent) {
    const hr = heroRect();
    return {
      x: Math.min(Math.max(e.clientX - hr.left, 8), W - 8),
      y: Math.min(Math.max(e.clientY - hr.top, o.ceilingY + 8), H - 8),
    };
  }

  function release(e?: PointerEvent) {
    if (!grab) return;
    const body = bodies[grab.i];
    Composite.remove(world, grab.c);
    o.blocks[grab.i].classList.remove("is-dragging");
    if (body && e) {
      const now = performance.now();
      const recent = samples.filter((s) => now - s.t < 90);
      let vx = body.velocity.x;
      let vy = body.velocity.y;
      if (recent.length >= 2) {
        const a = recent[0];
        const b = recent[recent.length - 1];
        const dt = Math.max(b.t - a.t, 8);
        vx = vx * 0.3 + ((b.x - a.x) / dt) * STEP * 0.7;
        vy = vy * 0.3 + ((b.y - a.y) / dt) * STEP * 0.7;
      } else if (!recent.length) {
        vx *= 0.4;
        vy *= 0.4;
      }
      const sp = Math.hypot(vx, vy);
      if (sp > MAX_SPEED) {
        vx = (vx / sp) * MAX_SPEED;
        vy = (vy / sp) * MAX_SPEED;
      }
      Body.setVelocity(body, { x: vx, y: vy });
      Body.setAngularVelocity(body, Math.max(-0.3, Math.min(0.3, body.angularVelocity)));
    }
    grab = null;
    samples = [];
  }

  const onDown = (i: number) => (e: PointerEvent) => {
    const body = bodies[i];
    if (!body || e.button !== 0 || grab) return;
    e.preventDefault();
    unlock();
    const el = o.blocks[i];
    el.setPointerCapture(e.pointerId);
    el.classList.add("is-dragging");
    Sleeping.set(body, false);
    const p = toLocal(e);
    const c = Constraint.create({
      pointA: p,
      bodyB: body,
      pointB: { x: p.x - body.position.x, y: p.y - body.position.y },
      stiffness: 0.16,
      damping: 0.08,
      length: 0,
    });
    Composite.add(world, c);
    grab = { i, c, pid: e.pointerId };
    samples = [{ ...p, t: performance.now() }];
    if (!running) resume();
  };
  const onMove = (e: PointerEvent) => {
    if (!grab || e.pointerId !== grab.pid) return;
    const p = toLocal(e);
    grab.c.pointA = p;
    const body = bodies[grab.i];
    if (body) Sleeping.set(body, false);
    samples.push({ ...p, t: performance.now() });
    if (samples.length > 8) samples.shift();
  };
  const onUp = (e: PointerEvent) => {
    if (!grab || e.pointerId !== grab.pid) return;
    release(e);
  };

  const downHandlers = o.blocks.map((_, i) => onDown(i));
  o.blocks.forEach((el, i) => {
    el.addEventListener("pointerdown", downHandlers[i]);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("lostpointercapture", onUp);
  });

  // ── loop ────────────────────────────────────────────────────────────────
  function render() {
    for (let i = 0; i < n; i++) {
      const b = bodies[i];
      if (!b) continue;
      // anything that escapes the stage goes back above the plinth
      if (b.position.y > H + 300 || b.position.x < -300 || b.position.x > W + 300 || b.position.y < -2000) {
        const pr = o.plinth.getBoundingClientRect();
        const hr = heroRect();
        Body.setPosition(b, { x: pr.left - hr.left + pr.width * 0.75, y: o.ceilingY + 60 });
        Body.setVelocity(b, { x: 0, y: 0 });
        Body.setAngularVelocity(b, 0);
      }
      const { w, h } = sizes[i];
      const x = b.position.x - w / 2;
      const y = b.position.y - h / 2;
      const r = `rotate(${b.angle}rad)`;
      o.blocks[i].style.transform = `translate3d(${x}px, ${y}px, 0) ${r}`;
      o.shadows[i].style.transform = `translate3d(${x}px, ${y + THICK}px, 0) ${r}`;
    }
  }

  function frame(now: number) {
    acc += Math.min(now - last, 100);
    last = now;
    while (acc >= STEP) {
      Engine.update(engine, STEP);
      acc -= STEP;
    }
    render();
    raf = requestAnimationFrame(frame);
  }

  function resume() {
    if (running) return;
    running = true;
    last = performance.now();
    acc = 0;
    raf = requestAnimationFrame(frame);
  }
  function pause() {
    running = false;
    cancelAnimationFrame(raf);
  }

  // pause when the hero is off screen
  const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? resume() : pause()), { threshold: 0 });
  io.observe(o.hero);

  // keep the stage in step with layout changes
  let rt = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(rt);
    rt = window.setTimeout(() => {
      buildStatics();
      bodies.forEach((b) => {
        if (!b) return;
        Sleeping.set(b, false);
        if (b.position.x < 0 || b.position.x > W) Body.setPosition(b, { x: Math.min(Math.max(b.position.x, 40), W - 40), y: b.position.y });
      });
    }, 120);
  });
  ro.observe(o.hero);

  buildStatics();
  drop();
  resume();

  return {
    restack() {
      buildStatics();
      drop(0);
      resume();
    },
    destroy() {
      pause();
      clearTimers();
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(rt);
      o.blocks.forEach((el, i) => {
        el.removeEventListener("pointerdown", downHandlers[i]);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
        el.removeEventListener("lostpointercapture", onUp);
        el.style.opacity = "";
        el.style.transform = "";
        o.shadows[i].style.opacity = "";
        o.shadows[i].style.transform = "";
      });
      Composite.clear(world, false, true);
      Engine.clear(engine);
    },
  };
}
