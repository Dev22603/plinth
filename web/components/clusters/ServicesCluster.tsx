import type { CSSProperties } from "react";
import { dataTypes, services, servicesIntro, type DataType } from "../../lib/data";
import { Cluster, Node, SockRow, TypeDot, Wires, type WireDef } from "../canvas/parts";

const POS: Record<string, { x: number; y: number; w: number }> = {
  ai: { x: 0, y: 24, w: 300 },
  data: { x: 344, y: 120, w: 270 },
  "full-stack": { x: 656, y: 40, w: 290 },
  flutter: { x: 988, y: 150, w: 212 },
};

const WIRES: WireDef[] = [
  { id: "svc-0", from: "svc-ai:out1", to: "svc-data:in0", type: "records" },
  { id: "svc-1", from: "svc-data:out0", to: "svc-full-stack:in0", type: "records" },
  { id: "svc-2", from: "svc-full-stack:out1", to: "svc-flutter:in0", type: "records" },
];

export default function ServicesCluster() {
  return (
    <Cluster id="services" index={1} label="What we build">
      <div className="sec-head sec-head--split">
        <div>
          <h2 id="services-h" className="h2">{servicesIntro.title}</h2>
          <p className="lede">{servicesIntro.lede}</p>
        </div>
        <Node id="key" title="Wire colours" tech="what flows along each wire" type="flow" className="node--static node--key">
          <ul className="key">
            {dataTypes.map((t) => (
              <li key={t.id}>
                <TypeDot type={t.id as DataType} />
                <span>
                  <strong>{t.label}</strong>
                  <span className="key__b">{t.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Node>
      </div>
      <div className="graph graph--services" style={{ "--gh": "460px" } as CSSProperties}>
        <Wires wires={WIRES} />
        {services.map((s, i) => {
          const p = POS[s.id];
          const next = i < services.length - 1;
          return (
            <Node
              key={s.id}
              id={`svc-${s.id}`}
              as="h3"
              title={s.name}
              tech={s.tech}
              type={s.outputs[0].type as DataType}
              x={p.x}
              y={p.y}
              w={p.w}
              spine={next ? "records" : undefined}
              className="node--svc"
            >
              <div className="srows">
                {s.inputs.map((io, j) => (
                  <SockRow key={`i${j}`} sock={`svc-${s.id}:in${j}`} side="in" type={io.type as DataType} label={io.label} />
                ))}
                {s.outputs.map((io, j) => (
                  <SockRow key={`o${j}`} sock={`svc-${s.id}:out${j}`} side="out" type={io.type as DataType} label={io.label} />
                ))}
              </div>
              <p className="node__text">{s.body}</p>
            </Node>
          );
        })}
      </div>
    </Cluster>
  );
}
