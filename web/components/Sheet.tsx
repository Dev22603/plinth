"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useScope } from "./ScopeContext";
import { Diff, Mark } from "./Diff";
import SendDraft from "./SendDraft";
import { hero, scoper } from "../lib/data";
import { scopeToText, type Scope } from "../lib/scope";
import { copyText } from "../lib/clipboard";

const S = scoper.sheet;
const A = S.ai;
const EASE = [0.2, 0, 0, 1] as const;
const rowMotion = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: "auto", transition: { height: { duration: 0.34, ease: EASE }, opacity: { duration: 0.24, delay: 0.1 } } },
  exit: { opacity: 0, height: 0, transition: { height: { duration: 0.28, ease: EASE }, opacity: { duration: 0.12 } } },
};

// The highlighter plays once on load, over the title and the milestone, as if both had
// just been written onto an empty sheet. Starts after the write-in reaches the milestone.
const INTRO_MARK_AT = 1600;
const INTRO_MARK_FOR = 4400;

export default function Sheet() {
  const { input, scope, link, touched, edits } = useScope();

  // Remember the previous draft so the sheet can mark what the last answer changed.
  const [track, setTrack] = useState<{ scope: Scope; prev: Scope | null; rev: number }>({ scope, prev: null, rev: 0 });
  if (track.scope !== scope) setTrack({ scope, prev: touched ? track.scope : null, rev: track.rev + 1 });
  const prev = track.prev && !track.prev.empty ? track.prev : null;
  const rev = track.rev;
  const isNew = (list: { id: string }[] | undefined, id: string) => !!prev && !!list && !list.some((x) => x.id === id);

  const [intro, setIntro] = useState(true);
  const [introMark, setIntroMark] = useState(false);
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const [more, setMore] = useState(false);
  const moreBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 2600);
    const m1 = setTimeout(() => setIntroMark(true), INTRO_MARK_AT);
    const m2 = setTimeout(() => setIntroMark(false), INTRO_MARK_AT + INTRO_MARK_FOR);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDate(new Intl.DateTimeFormat("en-CA", { day: "numeric", month: "short", year: "numeric" }).format(new Date()));
    return () => { clearTimeout(t); clearTimeout(m1); clearTimeout(m2); };
  }, []);
  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(""), 2400);
    return () => clearTimeout(t);
  }, [status]);

  const firstMark = introMark && !touched;
  let i = 0; // intro stagger index
  const intr = (c = "") => ({ className: c ? `${c} intro` : "intro", style: { "--i": i++ } as React.CSSProperties });

  const moreList = (
    <div id="sheet-more" className="more-list" hidden={!more}>
      <button type="button" className="more-item"
        onClick={async () => setStatus((await copyText(scopeToText(input, scope, link))) ? "Draft copied as text" : "Copy failed. Select the text instead.")}>
        {S.copyText}
      </button>
      <button type="button" className="more-item"
        onClick={async () => setStatus((await copyText(link)) ? "Link to this draft copied" : "Copy failed")}>
        {S.copyLink}
      </button>
      <button type="button" className="more-item" onClick={() => window.print()}>
        {S.print}
      </button>
    </div>
  );

  return (
    <article id="draft" className="sheet" data-intro={intro ? "on" : "off"} aria-labelledby="sheet-title">
      <header {...intr("sheet-head")}>
        <p className="sheet-meta">
          <span className="sheet-label">{S.label}</span>
          <span className="sheet-rev">{S.revision} <span className="mono">{edits + 1}</span></span>
          {date && <span className="sheet-date mono">{date}</span>}
        </p>
        <p className="sheet-legend">
          <span className="swatch" aria-hidden="true" />
          {S.legend}
        </p>
      </header>

      {scope.empty ? (
        <div className="sheet-empty">
          <h2 id="sheet-title" className="sheet-title">{S.empty}</h2>
          <div className="ghost" aria-hidden="true"><i /><i /><i /></div>
        </div>
      ) : (
        <>
          <h2 id="sheet-title" {...intr("sheet-title")}>
            {firstMark
              ? <mark className="chg chg-intro">{scope.title}</mark>
              : <Diff text={scope.title} prev={prev ? prev.title : null} rev={rev} />}
          </h2>

          <section className="sheet-row" aria-labelledby="s-phases">
            <h3 id="s-phases" {...intr("sheet-h")}>{S.phasesTitle}</h3>
            <div>
              <p className="phase-cols" aria-hidden="true">
                <span>{S.stepCol}</span>
                <span>{S.givesCol}</span>
              </p>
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
              {firstMark
                ? <mark className="chg chg-intro">{scope.milestone}</mark>
                : <Diff text={scope.milestone} prev={prev ? prev.milestone : null} rev={rev} />}
            </p>
          </section>

          <AnimatePresence initial={false}>
            {scope.ai && (
              <motion.section key="ai" className="sheet-row-wrap" aria-labelledby="s-ai" {...rowMotion}>
                <div className="sheet-row ai-row">
                  <h3 id="s-ai" className="sheet-h">
                    <Mark on={!!prev && !prev.ai} rev={rev}>{A.title}</Mark>
                  </h3>
                  <div className="ai-job">
                    <p className="ai-note">{A.exampleNote}</p>
                    <ol className="ai-flow">
                      <li className="ai-step">
                        <span className="ai-k">{A.inLabel}</span>
                        <blockquote className="ai-email"><p>{A.email}</p></blockquote>
                      </li>
                      <li className="ai-step">
                        <span className="ai-k">{A.outLabel}</span>
                        <dl className="ai-fields">
                          {A.fields.map((f) => (
                            <div key={f.k} className="ai-field" data-unsure={!f.sure || undefined}>
                              <dt>{f.k}</dt>
                              <dd>
                                {f.v}
                                {!f.sure && <span className="ai-unsure"><span className="flag" aria-hidden="true" />{A.unsure}</span>}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </li>
                      <li className="ai-step">
                        <span className="ai-k">{A.checkLabel}</span>
                        <p className="ai-check">{A.check}</p>
                      </li>
                    </ol>
                    <h4 className="ai-levels-h">{A.levelsTitle}</h4>
                    <ul className="ai-levels">
                      {A.levels.map((l) => (
                        <li key={l.id} className="ai-level" data-start={l.id === A.start || undefined}>
                          <span className="ai-level-name">{l.label}</span>
                          <span className="ai-level-text">
                            {l.text}
                            {l.id === A.start && <span className="ai-start">{A.startNote}</span>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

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

      <footer {...intr("sheet-foot")}
        onKeyDown={(e) => { if (e.key === "Escape" && more) { setMore(false); moreBtn.current?.focus(); } }}>
        <p className="not-decided">{S.notDecided}</p>
        {scope.empty ? null : (
          <SendDraft formLink={S.formLink} after={moreList}>
            <button ref={moreBtn} type="button" className="btn btn-quiet more-btn" aria-expanded={more} aria-controls="sheet-more"
              onClick={() => setMore((m) => !m)}>
              {S.more}
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="more-chev"><path d="M4 6l4 4 4-4" /></svg>
            </button>
          </SendDraft>
        )}
        <p className="sheet-status" role="status" aria-live="polite">{status}</p>
        <p className="sheet-fine">{hero.sendNote}</p>
      </footer>
      <p className="sr-only" aria-live="polite">
        {touched && !scope.empty ? `Draft updated: ${scope.phases.length} steps. First milestone: ${scope.milestone}` : ""}
      </p>
    </article>
  );
}
