"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "../../lib/data";

const ALT: Record<string, string> = {
  mobile: "1-bit drawing of a phone standing on a dock, on a small plinth.",
  web: "1-bit drawing of a browser window on a stand, on a small plinth.",
  data: "1-bit drawing of a database, three stacked discs, on a small plinth.",
  ai: "1-bit drawing of a stack of documents with a speech bubble above it, on a small plinth.",
};

export default function Services() {
  const [active, setActive] = useState(services[0].id);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rows = listRef.current?.querySelectorAll<HTMLElement>("[data-svc]");
    if (!rows) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.getAttribute("data-svc")!);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const current = services.find((s) => s.id === active) ?? services[0];

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="services-title">What we build</h2>
          <p className="sec-lede">
            The four things on the plinth, in more detail. They often travel together: the DSA tracker further down
            is a web platform, a data pipeline and an LLM in one product.
          </p>
        </header>
        <div className="svc-grid">
          <div className="svc-figure" aria-hidden="true">
            <img key={current.id} className="svc-img dissolve" src={`/still/obj-${current.object}.png`} width={240} height={240} alt="" />
          </div>
          <div className="svc-list" ref={listRef}>
            {services.map((s) => (
              <article
                key={s.id}
                id={`service-${s.id}`}
                data-svc={s.id}
                className={`svc${s.id === active ? " is-active" : ""}`}
                onMouseEnter={() => setActive(s.id)}
                aria-labelledby={`svc-${s.id}`}
              >
                <img className="svc-thumb" src={`/still/obj-${s.object}-160.png`} width={160} height={160} alt={ALT[s.object]} loading="lazy" />
                <h3 id={`svc-${s.id}`} className="svc-label">{s.label}</h3>
                <p className="svc-heading">{s.heading}</p>
                <p className="svc-body">{s.body}</p>
                <ul className="stack" aria-label="Typical stack">
                  {s.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
