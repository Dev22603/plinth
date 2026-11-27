"use client";

import { useEffect, useRef, useState } from "react";
import { rooms, services } from "../../lib/data";

// The services as a gallery floor plan. Numbers are the map key: they tie each room
// on the plan to its entry, and the red route walks you there from the entrance.

const PLAN = {
  1: { rect: [12, 12, 288, 258], mark: [156, 136], route: "M470 410 H570 V60 H156 V114" },
  2: { rect: [300, 12, 328, 168], mark: [464, 92], route: "M470 410 H570 V92 H486" },
  3: { rect: [300, 180, 328, 150], mark: [464, 252], route: "M470 410 H570 V252 H486" },
  4: { rect: [12, 270, 288, 178], mark: [156, 330], route: "M470 410 V400 H156 V352" },
} as const;

const EXHIBITS = [
  [52, 100], [236, 100], [52, 218], [236, 218],
  [340, 150], [600, 150], [340, 216], [604, 290],
  [262, 300], [52, 420],
];

export default function Rooms() {
  const [active, setActive] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.room));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    list.querySelectorAll("[data-room]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section rooms" id="rooms" aria-labelledby="rooms-title">
      <div className="wrap">
        <div className="rooms-head">
          <h2 id="rooms-title" className="h2">
            {rooms.heading}
          </h2>
          <p className="lede">{rooms.lede}</p>
        </div>
        <div className="rooms-grid">
          <div className="plan-col">
            <svg className="plan" viewBox="0 0 640 460" data-active={active}>
              <title>Floor plan of the four rooms</title>
              {services.map((s) => {
                const r = PLAN[s.room as keyof typeof PLAN];
                return (
                  <a
                    key={s.id}
                    href={`#room-${s.id}`}
                    className="plan-room"
                    data-on={active === s.room ? "true" : "false"}
                    aria-label={`Room ${s.room}: ${s.label}`}
                    onMouseEnter={() => setActive(s.room)}
                    onFocus={() => setActive(s.room)}
                  >
                    <rect className="plan-floor" x={r.rect[0]} y={r.rect[1]} width={r.rect[2]} height={r.rect[3]} />
                    <rect className="plan-mark" x={r.mark[0] - 20} y={r.mark[1] - 20} width="40" height="40" />
                    <text className="plan-num" x={r.mark[0]} y={r.mark[1] + 8} textAnchor="middle">
                      {s.room}
                    </text>
                    <text className="plan-name" x={r.mark[0]} y={r.mark[1] + 46} textAnchor="middle">
                      {s.label}
                    </text>
                  </a>
                );
              })}
              {EXHIBITS.map(([x, y], i) => (
                <rect key={i} className="plan-exhibit" x={x - 7} y={y - 7} width="14" height="14" />
              ))}
              <path className="plan-walls" d="M440 448 H12 V12 H628 V448 H500" />
              <path
                className="plan-inner"
                d="M300 12 V40 M300 80 V380 M300 420 V448 M300 180 H550 M590 180 H628 M300 330 H550 M590 330 H628 M12 270 H120 M160 270 H300"
              />
              {services.map((s) => (
                <path
                  key={s.id}
                  className="plan-route"
                  data-on={active === s.room ? "true" : "false"}
                  d={PLAN[s.room as keyof typeof PLAN].route}
                  pathLength={1}
                />
              ))}
              <circle className="plan-here" cx="470" cy="410" r="9" />
              <text className="plan-here-label" x="470" y="436" textAnchor="middle">
                You are here
              </text>
            </svg>
          </div>
          <div className="rooms-list" ref={listRef}>
            {services.map((s) => (
              <article
                key={s.id}
                id={`room-${s.id}`}
                className="room"
                data-room={s.room}
                data-on={active === s.room ? "true" : "false"}
                onMouseEnter={() => setActive(s.room)}
                aria-labelledby={`room-title-${s.id}`}
              >
                <p className="room-sign">
                  <span className="room-tile" aria-hidden="true">
                    {s.room}
                  </span>
                  <span className="room-sign-text">Room {s.room}</span>
                </p>
                <h3 id={`room-title-${s.id}`} className="room-name">
                  {s.label}
                </h3>
                <p className="room-line">{s.heading}</p>
                <p className="room-body">{s.body}</p>
                <p className="room-onview">
                  <span className="caps">On view</span>
                  <span>{s.onView.join(" / ")}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
