"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useScope } from "./ScopeContext";
import { Diff, Mark } from "./Diff";
import { scoper } from "../lib/data";
import { mailtoHref, scopeToText, type Scope } from "../lib/scope";

const S = scoper.sheet;
const EASE = [0.2, 0, 0, 1] as const;
const rowMotion = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: "auto", transition: { height: { duration: 0.34, ease: EASE }, opacity: { duration: 0.24, delay: 0.1 } } },
  exit: { opacity: 0, height: 0, transition: { height: { duration: 0.28, ease: EASE }, opacity: { duration: 0.12 } } },
};

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export default function Sheet() {
  const { input, scope, link, touched } = useScope();

  // Remember the previous draft so the sheet can mark what the last answer changed.
  const [track, setTrack] = useState<{ scope: Scope; prev: Scope | null; rev: number }>({ scope, prev: null, rev: 0 });
  if (track.scope !== scope) setTrack({ scope, prev: touched ? track.scope : null, rev: track.rev + 1 });
  const prev = track.prev && !track.prev.empty ? track.prev : null;
  const rev = track.rev;
  const isNew = (list: { id: string }[] | undefined, id: string) => !!prev && !!list && !list.some((x) => x.id === id);

  const [intro, setIntro] = useState(true);
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 2600);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDate(new Intl.DateTimeFormat("en-CA", { day: "numeric", month: "short", year: "numeric" }).format(new Date()));
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(""), 2400);
    return () => clearTimeout(t);
  }, [status]);

  const mailto = mailtoHref(input, scope, link);
  let i = 0; // intro stagger index
  const intr = (c = "") => ({ className: c ? `${c} intro` : "intro", style: { "--i": i++ } as React.CSSProperties });

  return (
    <article id="draft" className="sheet" data-intro={intro ? "on" : "off"} aria-labelledby="sheet-title">
      <header {...intr("sheet-head")}>
        <span className="sheet-label">
          {S.label}
          {date && <span className="sheet-date"> · {date}</span>}
        </span>
        <span className="sheet-legend">
          <span className="swatch" aria-hidden="true" />
          {S.legend}
        </span>
      </header>

      {scope.empty ? (
        <div className="sheet-empty">
          <h2 id="sheet-title" className="sheet-title">{S.empty}</h2>
          <div className="ghost" aria-hidden="true"><i /><i /><i /></div>
        </div>
      ) : (
        <>
          <h2 id="sheet-title" {...intr("sheet-title")}>
            <Diff text={scope.title} prev={prev ? prev.title : null} rev={rev} />
          </h2>

          <section className="sheet-row" aria-labelledby="s-phases">
            <h3 id="s-phases" {...intr("sheet-h")}>{S.phasesTitle}</h3>
            <div>
              <ol className="phases">
                <AnimatePresence initial={false}>
                  {scope.phases.map((p, n) => (
                    <motion.li key={p.id} className="phase" {...rowMotion}>
                      <div {...intr("phase-in")}>
                        <span className="phase-n" aria-hidden="true">{n + 1}</span>
                        <div className="phase-body">
                          <p className="phase-name">
                            <Mark on={isNew(prev?.phases, p.id)} rev={rev}>{p.name}</Mark>
                          </p>
                          <p className="phase-detail">{p.detail}</p>
                        </div>
                        <span className="phase-gives"><span className="sr-only">You get: </span>{p.gives}</span>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ol>
              <AnimatePresence initial={false}>
                {scope.bigNote && (
                  <motion.p key="big" className="big-note" {...rowMotion}>
                    <span>{scope.bigNote}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </section>

          <section className="sheet-row milestone" aria-labelledby="s-mile">
            <h3 id="s-mile" {...intr("sheet-h")}>{S.milestoneTitle}</h3>
            <p {...intr("milestone-text")}>
              <Diff text={scope.milestone} prev={prev ? prev.milestone : null} rev={rev} />
            </p>
          </section>

          <AnimatePresence initial={false}>
            {scope.concerns.length > 0 && (
              <motion.section key="concerns" className="sheet-row-wrap" aria-labelledby="s-worry" {...rowMotion}>
                <div className="sheet-row">
                  <h3 id="s-worry" className="sheet-h">{S.concernsTitle}</h3>
                  <ul className="concerns">
                    <AnimatePresence initial={false}>
                      {scope.concerns.map((c) => (
                        <motion.li key={c.id} className="concern" {...rowMotion}>
                          <div className="concern-in">
                            <span className="flag" aria-hidden="true" />
                            <div>
                              <p className="concern-title">
                                <Mark on={isNew(prev?.concerns, c.id)} rev={rev}>{c.title}</Mark>
                              </p>
                              <p className="concern-answer">{c.answer}</p>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          <section className="sheet-row" aria-labelledby="s-stack">
            <h3 id="s-stack" {...intr("sheet-h")}>{S.stackTitle}</h3>
            <div {...intr()}>
              <ul className="stack">
                {scope.stack.map((s) => (
                  <li key={s} className="stack-item">
                    <Mark on={!!prev && !prev.stack.includes(s)} rev={rev}>{s}</Mark>
                  </li>
                ))}
              </ul>
              <p className="sheet-note">{scope.stackNote}</p>
            </div>
          </section>

          <section className="sheet-row" aria-labelledby="s-ask">
            <h3 id="s-ask" {...intr("sheet-h")}>{S.questionsTitle}</h3>
            <ul {...intr("questions")}>
              <AnimatePresence initial={false}>
                {scope.questions.map((q) => (
                  <motion.li key={q.id} className="question" {...rowMotion}>
                    <p className="question-in">
                      <Mark on={isNew(prev?.questions, q.id)} rev={rev}>{q.text}</Mark>
                    </p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </section>
        </>
      )}

      <footer {...intr("sheet-foot")}>
        <p className="not-decided">{S.notDecided}</p>
        <div className="sheet-actions">
          <a className="btn btn-primary" href={mailto} aria-disabled={scope.empty || undefined}>
            Email this draft
          </a>
          <button type="button" className="btn btn-quiet" disabled={scope.empty}
            onClick={async () => setStatus((await copy(scopeToText(input, scope, link))) ? "Draft copied as text" : "Copy failed. Select the text instead.")}>
            Copy as text
          </button>
          <button type="button" className="btn btn-quiet" disabled={scope.empty}
            onClick={async () => setStatus((await copy(link)) ? "Link to this draft copied" : "Copy failed")}>
            Copy link
          </button>
          <button type="button" className="btn btn-quiet print-btn" disabled={scope.empty} onClick={() => window.print()}>
            Print or save PDF
          </button>
        </div>
        <p className="sheet-status" role="status" aria-live="polite">{status}</p>
      </footer>
      <p className="sr-only" aria-live="polite">
        {touched && !scope.empty ? `Draft updated: ${scope.phases.length} steps. First milestone: ${scope.milestone}` : ""}
      </p>
    </article>
  );
}
