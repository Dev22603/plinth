"use client";

import { useScope } from "./ScopeContext";
import Pictogram from "./Pictogram";
import { caseStudies } from "../lib/data";
import type { NeedId, WorryId } from "../lib/data";
import { NEEDS, WORRIES } from "../lib/scope";

type Node = { t: string; s?: string; main?: boolean };
type Col = Node[];

// What each build does, drawn from the case-study text (simplified, nothing added).
const FLOWS: Record<string, { label: string; cols: Col[] }> = {
  "dsa-tracker": {
    label: "Data flow: three sources load into one PostgreSQL schema that serves the Next.js app.",
    cols: [
      [
        { t: "Search APIs", s: "Problem sheets, queries refined by an LLM" },
        { t: "Extension network responses", s: "Company tags" },
        { t: "LeetCode, GeeksforGeeks, Code360", s: "Progress on each platform" },
      ],
      [{ t: "PostgreSQL", s: "Optimized relational schema", main: true }],
      [{ t: "Next.js app", s: "Infinite scroll, detail modals" }],
    ],
  },
  ecommerce: {
    label: "Request flow: storefront and admin dashboard both pass JWT sign-in and a role check before reaching their routes and the PostgreSQL schema.",
    cols: [
      [
        { t: "Customer storefront", s: "Cart, orders, addresses" },
        { t: "Admin dashboard", s: "Staff only" },
      ],
      [{ t: "JWT sign-in", s: "then a role check (RBAC)", main: true }],
      [
        { t: "Customer routes", s: "Open to signed-in customers" },
        { t: "Admin routes", s: "Closed to customers" },
      ],
      [{ t: "PostgreSQL", s: "Users, addresses, carts, orders. Referential integrity." }],
    ],
  },
};

function Flow({ id }: { id: string }) {
  const f = FLOWS[id];
  if (!f) return null;
  return (
    <div className="flow" role="img" aria-label={f.label} style={{ "--cols": f.cols.length } as React.CSSProperties}>
      {f.cols.map((col, ci) => {
        const next = f.cols[ci + 1];
        const kind = !next ? null : col.length > 1 && next.length === 1 ? "join" : col.length === 1 && next.length > 1 ? "split" : "single";
        return (
          <div key={ci} className="flow-seg">
            <div className="flow-col" data-n={col.length}>
              {col.map((n) => (
                <div key={n.t} className="node" data-main={n.main || undefined}>
                  <span className="node-t">{n.t}</span>
                  {n.s && <span className="node-s">{n.s}</span>}
                </div>
              ))}
            </div>
            {kind && <div className={`flow-link flow-${kind}`} data-n={Math.max(col.length, next!.length)} aria-hidden="true" />}
          </div>
        );
      })}
    </div>
  );
}

export default function Work() {
  const { input } = useScope();

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="work-title" className="sec-title">Two builds, filed the same way as your draft.</h2>
          <p className="sec-lede">What was built, what it had to get right, and what it runs on. Where a build overlaps with your answers, it&apos;s marked.</p>
        </div>

        <div className="cases">
          {caseStudies.map((c) => {
            const needs = c.needs as NeedId[];
            const handled = c.handled as WorryId[];
            const matchN = needs.filter((n) => input.needs.includes(n));
            const matchW = handled.filter((w) => input.worries.includes(w));
            const live = c.links.live as string | null;
            const demo = c.links.demo as string | null;
            const links: { href: string; label: string }[] = [];
            if (live) links.push({ href: live, label: "Visit the live site" });
            if (demo) links.push({ href: demo, label: "Watch the demo" });
            return (
              <article key={c.id} className="case" aria-labelledby={`case-${c.id}`}>
                <div className="case-info">
                  <h3 id={`case-${c.id}`} className="case-title">
                    {c.label}
                    <span className="case-sub">{c.project}</span>
                  </h3>
                  <p className="case-desc">{c.description}</p>
                  <dl className="case-meta">
                    <div>
                      <dt>Built</dt>
                      <dd className="tags">
                        {needs.map((n) => (
                          <span key={n} className="tag" data-match={input.needs.includes(n) || undefined}>
                            <Pictogram id={n} size={16} />
                            {NEEDS.find((x) => x.id === n)!.label}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt>Had to get right</dt>
                      <dd className="tags">
                        {handled.map((w) => (
                          <span key={w} className="tag" data-match={input.worries.includes(w) || undefined}>
                            <span className="flag" aria-hidden="true" />
                            {WORRIES.find((x) => x.id === w)!.title}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt>Runs on</dt>
                      <dd className="stack stack-sm">
                        {c.stack.map((s) => <span key={s} className="stack-item">{s}</span>)}
                      </dd>
                    </div>
                  </dl>
                  {(matchN.length > 0 || matchW.length > 0) && (
                    <p className="case-match">
                      <span className="swatch" aria-hidden="true" />
                      Overlaps with your draft: {[...matchN.map((n) => NEEDS.find((x) => x.id === n)!.label.toLowerCase()), ...matchW.map((w) => WORRIES.find((x) => x.id === w)!.title.toLowerCase())].join(", ")}
                    </p>
                  )}
                  {links.length > 0 && (
                    <p className="case-links">
                      {links.map((l) => <a key={l.href} className="text-link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
                    </p>
                  )}
                </div>
                <div className="case-visual">
                  <Flow id={c.id} />
                </div>
                <div className="case-prose">
                  {c.prose.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
