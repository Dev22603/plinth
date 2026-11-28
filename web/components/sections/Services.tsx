import type { JSX } from "react";
import { Ink } from "../ink/Ink";
import { services, servicesHead, aiJob } from "../../lib/data";

/* Each plate prints a small drawing of what that kind of software looks like, in its own ink. */

function WebArt() {
  const rows = [148, 120, 140, 100, 130];
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect x="44" y="30" width="232" height="146" fill="none" stroke="var(--paper)" strokeWidth="5" />
      <rect x="44" y="30" width="232" height="22" fill="var(--paper)" />
      <rect x="94" y="52" width="4" height="124" fill="var(--paper)" />
      {[68, 86, 104].map((y) => (
        <rect key={y} x="58" y={y} width="26" height="8" fill="var(--paper)" />
      ))}
      {rows.map((w, i) => (
        <rect key={i} x="112" y={68 + i * 21} width={w} height="9" fill="var(--paper)" />
      ))}
    </svg>
  );
}

function AppArt() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect x="118" y="16" width="84" height="170" rx="14" fill="none" stroke="var(--deep)" strokeWidth="5" />
      <rect x="146" y="27" width="28" height="5" rx="2.5" fill="var(--deep)" />
      <rect x="130" y="42" width="60" height="28" fill="var(--deep)" />
      {[88, 110, 132].map((y) => (
        <g key={y}>
          <circle cx="137" cy={y} r="6" fill="var(--deep)" />
          <rect x="149" y={y - 4} width="41" height="8" fill="var(--deep)" />
        </g>
      ))}
      <rect x="130" y="154" width="60" height="18" rx="9" fill="var(--deep)" />
    </svg>
  );
}

function DataArt() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      {[36, 83, 130].map((y) => (
        <g key={y}>
          <rect x="34" y={y} width="72" height="34" fill="var(--blue)" />
          <path d={`M106 ${y + 17} C138 ${y + 17} 138 100 168 100`} fill="none" stroke="var(--blue)" strokeWidth="6" />
        </g>
      ))}
      <rect x="168" y="50" width="118" height="100" fill="var(--over)" />
      {[94, 70, 82, 60].map((w, i) => (
        <rect key={i} x="180" y={66 + i * 18} width={w} height="7" fill="var(--paper)" />
      ))}
    </svg>
  );
}

function AiArt() {
  // An email (Pink) laid over a record (Blue): the AI step is where they overprint.
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect x="36" y="36" width="150" height="114" fill="var(--pink)" />
      <rect x="134" y="62" width="150" height="114" fill="var(--blue)" />
      <rect x="134" y="62" width="52" height="88" fill="var(--over)" />
      <path d="M36 36 L111 80 L186 36" fill="none" stroke="var(--deep)" strokeWidth="5" />
      {[96, 114].map((y, i) => (
        <rect key={y} x="50" y={y} width={i ? 58 : 72} height="8" fill="var(--deep)" />
      ))}
      {[80, 100, 120, 140].map((y, i) => (
        <rect key={y} x="200" y={y} width={[68, 52, 62, 40][i]} height="8" fill="#fff" />
      ))}
    </svg>
  );
}

const ART: Record<string, () => JSX.Element> = {
  "full-stack": WebArt,
  flutter: AppArt,
  data: DataArt,
  ai: AiArt,
};

function JobTicket() {
  return (
    <article className="jt" aria-labelledby="jt-title">
      <header className="jt__head">
        <div className="flood flood--pink" aria-hidden="true" />
        <h3 id="jt-title" className="jt__title">
          <span className="jt__kind">Job ticket</span>
          {aiJob.title}
        </h3>
        <p className="jt__flag">{aiJob.flag}</p>
      </header>
      <div className="jt__brief">
        <p>
          <b>Today</b> {aiJob.today}
        </p>
        <p>
          <b>With an AI step</b> {aiJob.after}
        </p>
      </div>
      <table className="jt__table">
        <caption className="sr-only">
          Two example order emails, the fields an AI step reads out of each, and where a person checks the result.
        </caption>
        <thead>
          <tr>
            <th scope="col">In: the email</th>
            <th scope="col">Out: what the AI fills in</th>
            <th scope="col">Check</th>
          </tr>
        </thead>
        <tbody>
          {aiJob.rows.map((r) => (
            <tr key={r.id} className={r.sure ? "is-sure" : "is-unsure"}>
              <td data-label="In: the email">
                <p className="jt__email">{r.email}</p>
              </td>
              <td data-label="Out: what the AI fills in">
                <dl className="jt__fields">
                  {r.fields.map(([k, v]) => (
                    <div key={k} className={k === "sure" ? "jt__sure" : undefined}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </td>
              <td data-label="Check">
                <span className={`jt__stamp${r.sure ? "" : " jt__stamp--person"}`}>{r.stamp}</span>
                <p className="jt__check">{r.check}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <footer className="jt__foot">
        <p className="jt__note">{aiJob.note}</p>
        <p className="jt__label">{aiJob.label}</p>
      </footer>
    </article>
  );
}

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="head">
          <Ink as="h2" id="services-title" className="h2">
            {servicesHead.heading}
          </Ink>
          <p className="lede">{servicesHead.lede}</p>
        </header>
        <ul className="plates">
          {services.map((s) => {
            const Art = ART[s.id];
            return (
              <li className={`plate plate--${s.ink}`} key={s.id} id={`svc-${s.id}`}>
                <div className="plate__fig">
                  <div className="plate__ink">{Art ? <Art /> : null}</div>
                  <span className="plate__spec" aria-hidden="true">
                    {s.spec}
                  </span>
                </div>
                <h3 className="plate__name">{s.label}</h3>
                <p className="plate__body">{s.body}</p>
                <p className="plate__eg-label">For example</p>
                <ul className="plate__eg">
                  {s.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <JobTicket />
      </div>
    </section>
  );
}
