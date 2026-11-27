import type { CSSProperties } from "react";
import { contactData, footerData, type DataType } from "../../lib/data";
import { Cluster, Node, Wires, type WireDef } from "../canvas/parts";

const YS = [0, 44, 12, 52, 20];

export default function StartCluster() {
  const steps = contactData.steps;
  const wires: WireDef[] = steps.slice(0, -1).map((s, i) => ({
    id: `step-w${i}`,
    from: `step-${i}:out`,
    to: `step-${i + 1}:in`,
    type: s.type as DataType,
  }));
  return (
    <Cluster id="start" index={5} label="Start a project" className="cluster--start">
      <div className="start-head">
        <div>
          <h2 id="start-h" className="h2 h2--big">{contactData.title}</h2>
          <p className="lede">{contactData.lede}</p>
        </div>
        <div className="start-cta">
          <a className="btn btn--primary btn--lg" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
            {contactData.formCta}
            <span className="btn__sock" aria-hidden="true" />
          </a>
          <p className="start-mail">
            Or email <a className="tlink" href={`mailto:${footerData.email}`}>{footerData.email}</a>
          </p>
          <p className="meta">{contactData.note}</p>
        </div>
      </div>
      <h3 className="steps-h">What happens next</h3>
      <div className="graph graph--steps" style={{ "--gh": "196px" } as CSSProperties}>
        <Wires wires={wires} />
        {steps.map((s, i) => (
          <Node
            key={s.id}
            id={`step-${i}`}
            title={s.title}
            type={s.type as DataType}
            x={i * 249}
            y={YS[i]}
            w={204}
            ins={i > 0 ? [{ id: "in", type: steps[i - 1].type as DataType }] : []}
            outs={i < steps.length - 1 ? [{ id: "out", type: s.type as DataType }] : []}
            spine={i < steps.length - 1 ? (s.type as DataType) : undefined}
          >
            <p className="node__text">{s.body}</p>
          </Node>
        ))}
      </div>
    </Cluster>
  );
}
