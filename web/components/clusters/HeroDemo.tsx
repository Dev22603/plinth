"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Node, SockRow, Wires, type WireDef } from "../canvas/parts";
import { isPaused, reducedMotion, send, setPaused, sleep, subscribe, wait } from "../canvas/engine";

type Sample = {
  from: string;
  channel: string;
  raw: string;
  removed: string;
  json: string[][];
  row: { customer: string; request: string; status: string };
  sure: boolean;
  check?: string;
};
type Demo = { prompt: string; samples: Sample[] };
type Row = Sample["row"] & { key: number };

const WIRES: WireDef[] = [
  { id: "hero-0", from: "hero-inbox:out", to: "hero-clean:in", type: "text", ambient: false },
  { id: "hero-1", from: "hero-clean:out", to: "hero-ai:in", type: "text", ambient: false },
  { id: "hero-2", from: "hero-ai:out", to: "hero-db:in", type: "records", ambient: false },
  { id: "hero-3", from: "hero-db:out", to: "hero-report:in", type: "records", ambient: false },
];

export default function HeroDemo({ demo, label, note }: { demo: Demo; label: string; note: string }) {
  const n = demo.samples.length;
  const [idx, setIdx] = useState(0);
  const [stage, setStage] = useState(-1);
  const [rows, setRows] = useState<Row[]>([]);
  const [paused, setP] = useState(false);
  const token = useRef(0);
  const seen = useRef(true);
  const counter = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => subscribe(() => setP(isPaused())), []);

  async function run(start: number, intro: boolean) {
    const my = ++token.current;
    const alive = () => token.current === my;
    const gate = async (ms: number) => {
      await wait(ms, alive);
      while (alive() && !seen.current) await sleep(250);
    };
    let i = start;
    setIdx(i % n);
    setStage(0);
    if (intro) await wait(1100, alive);
    while (alive()) {
      const s = demo.samples[i % n];
      setIdx(i % n);
      setStage(0);
      await gate(intro ? 0 : 900);
      intro = false;
      await send("hero-0", 620, alive);
      if (!alive()) return;
      setStage(1);
      await gate(380);
      await send("hero-1", 620, alive);
      if (!alive()) return;
      setStage(2);
      await gate(1500);
      await send("hero-2", 680, alive);
      if (!alive()) return;
      setStage(3);
      const key = ++counter.current;
      setRows((r) => [...r.slice(-2), { ...s.row, key }]);
      await gate(420);
      await send("hero-3", 620, alive);
      if (!alive()) return;
      setStage(4);
      await gate(3400);
      i++;
    }
  }

  useEffect(() => {
    const el = rootRef.current;
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting), { threshold: 0.15 });
    if (el) io.observe(el);
    if (reducedMotion()) {
      // a finished example, nothing moving
      setIdx(0);
      setStage(4);
      setRows([{ ...demo.samples[0].row, key: 0 }, { ...demo.samples[1].row, key: 1 }]);
    } else {
      run(0, true);
    }
    const t = token;
    return () => {
      io.disconnect();
      t.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const s = demo.samples[idx];
  const count = (f: (r: Row) => boolean) => rows.filter(f).length;
  const stats: [string, number][] = [
    ["New orders", count((r) => r.request === "new order")],
    ["Changes", count((r) => r.request === "change")],
    ["Cancellations", count((r) => r.request === "cancel")],
    ["Waiting for a person", count((r) => r.status !== "filed")],
  ];

  return (
    <div className="demo" ref={rootRef}>
      <div className="demo-bar">
        <p className="annot">
          <span className="annot__pin" aria-hidden="true" />
          <span>
            <strong>{label}</strong>
            <span className="annot__note">{note}</span>
          </span>
        </p>
        <div className="demo-ctl">
          <button type="button" className="chip-btn" aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            className="chip-btn"
            onClick={() => {
              if (reducedMotion()) {
                const next = (idx + 1) % n;
                setIdx(next);
                setRows((r) => [...r.slice(-2), { ...demo.samples[next].row, key: ++counter.current }]);
                return;
              }
              run(idx + 1, false);
            }}
          >
            Next message
          </button>
        </div>
      </div>

      <div className="graph graph--hero" style={{ "--gh": "400px" } as CSSProperties}>
        <Wires wires={WIRES} />

        <Node
          id="hero-inbox" title="Your inbox" tech="email · forms · voicemail" type="text"
          x={0} y={46} w={226} outs={[{ id: "out", type: "text" }]} spine="text" active={stage === 0}
        >
          <p className="msg__meta">
            <span className="msg__ch">{s.channel}</span>
            <span>{s.from}</span>
          </p>
          <p className="msg__raw" key={`raw-${idx}`}>{s.raw}</p>
        </Node>

        <Node
          id="hero-clean" title="Tidy it up" tech="strip · fix typos" type="text"
          x={278} y={0} w={176} ins={[{ id: "in", type: "text" }]} outs={[{ id: "out", type: "text" }]}
          spine="text" active={stage === 1}
        >
          {stage >= 1 ? (
            <p className="small" key={`cl-${idx}`}>
              <span className="dim">Removed:</span> {s.removed}
            </p>
          ) : (
            <p className="small dim">Waiting for the next message</p>
          )}
        </Node>

        <Node
          id="hero-ai" title="AI reads it" tech="LLM · JSON schema" type="records"
          x={506} y={14} w={330} ins={[{ id: "in", type: "text" }]} outs={[{ id: "out", type: "records" }]}
          spine="records" active={stage === 2}
        >
          <p className="lbl">Prompt</p>
          <p className="prompt">{demo.prompt}</p>
          <p className="lbl">Output</p>
          {stage >= 2 ? (
            <pre className="json" key={`js-${idx}`}>
              <span className="json__l">{"{"}</span>
              {s.json.map(([k, v], i) => (
                <span className="json__l" key={k} style={{ "--i": i + 1 } as CSSProperties}>
                  {"  "}<span className="json__k">&quot;{k}&quot;</span>: <span className={v === "false" ? "json__f" : v === "true" ? "json__t" : "json__v"}>{v}</span>{i < s.json.length - 1 ? "," : ""}
                </span>
              ))}
              <span className="json__l" style={{ "--i": s.json.length + 1 } as CSSProperties}>{"}"}</span>
            </pre>
          ) : (
            <pre className="json json--wait">{"{ … }"}</pre>
          )}
          {stage >= 2 && !s.sure && s.check && (
            <p className="hold" key={`h-${idx}`}>{s.check}</p>
          )}
        </Node>

        <Node
          id="hero-db" title="Your database" tech="PostgreSQL · orders" type="records"
          x={888} y={74} w={236} ins={[{ id: "in", type: "records" }]} outs={[{ id: "out", type: "records" }]}
          spine="records" active={stage === 3}
        >
          {rows.length === 0 ? (
            <p className="small dim">No rows yet</p>
          ) : (
            <ul className="rows">
              {rows.map((r) => (
                <li key={r.key} className="row">
                  <span className="row__c">{r.customer}</span>
                  <span className="row__m">
                    {r.request}
                    <span className={`pill ${r.status === "filed" ? "pill--ok" : "pill--hold"}`}>{r.status}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Node>

        <Node
          id="hero-report" title="Weekly report" tech="every Monday · email" type="actions"
          x={1176} y={30} w={200} ins={[{ id: "in", type: "records" }]} active={stage === 4}
        >
          <dl className="stats">
            {stats.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <SockRow sock="hero-report:mail" side="out" type="actions" label="Emailed to you" />
        </Node>
      </div>
    </div>
  );
}
