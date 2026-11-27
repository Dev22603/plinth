import type { CSSProperties, JSX } from "react";
import { caseStudies, workIntro } from "../../lib/data";
import { Cluster, Node, SockRow, Wires, type WireDef } from "../canvas/parts";

const DSA_WIRES: WireDef[] = [
  { id: "dsa-0", from: "dsa-llm:out", to: "dsa-search:in", type: "text" },
  { id: "dsa-1", from: "dsa-search:out", to: "dsa-db:in0", type: "records" },
  { id: "dsa-2", from: "dsa-ext:out", to: "dsa-db:in1", type: "records" },
  { id: "dsa-3", from: "dsa-plat:out", to: "dsa-db:in2", type: "records" },
  { id: "dsa-4", from: "dsa-db:out", to: "dsa-app:in", type: "records" },
];

function DsaGraph() {
  return (
    <div className="graph graph--proj" style={{ "--gh": "440px" } as CSSProperties}>
      <Wires wires={DSA_WIRES} />
      <Node id="dsa-llm" title="Refine search queries" tech="LLM" type="text" x={0} y={0} w={172} outs={[{ id: "out", type: "text" }]} spine="text">
        <p className="node__text">Rewrites each query so search finds the right problem sheets.</p>
      </Node>
      <Node id="dsa-search" title="Find problem sheets" tech="search APIs" type="records" x={216} y={36} w={172} ins={[{ id: "in", type: "text" }]} outs={[{ id: "out", type: "records" }]} spine="records">
        <p className="node__text">Problem sheets, gathered automatically.</p>
      </Node>
      <Node id="dsa-ext" title="Read company tags" tech="extension network responses" type="records" x={216} y={196} w={172} outs={[{ id: "out", type: "records" }]} spine="records">
        <p className="node__text">Pulled from responses a browser extension already receives.</p>
      </Node>
      <Node id="dsa-plat" title="Solved problems" tech="LeetCode · GfG · Code360" type="records" x={0} y={300} w={172} outs={[{ id: "out", type: "records" }]} spine="records">
        <p className="node__text">Progress from three platforms.</p>
      </Node>
      <Node id="dsa-db" title="One schema" tech="PostgreSQL" type="records" x={432} y={104} w={176} outs={[{ id: "out", type: "records", y: 58 }]} spine="records">
        <div className="srows">
          <SockRow sock="dsa-db:in0" side="in" type="records" label="Problem sheets" />
          <SockRow sock="dsa-db:in1" side="in" type="records" label="Company tags" />
          <SockRow sock="dsa-db:in2" side="in" type="records" label="Progress" />
        </div>
        <p className="node__text">Relational, designed so three sources stay fast together.</p>
      </Node>
      <Node id="dsa-app" title="Tracker app" tech="Next.js" type="screens" x={648} y={128} w={132} ins={[{ id: "in", type: "records" }]}>
        <p className="node__text">Infinite scroll and detail modals.</p>
        <div className="srows">
          <SockRow sock="dsa-app:out" side="out" type="screens" label="Screens" />
        </div>
      </Node>
    </div>
  );
}

const SHOP_WIRES: WireDef[] = [
  { id: "shop-0", from: "shop-cust:out", to: "shop-store:in", type: "actions" },
  { id: "shop-1", from: "shop-admin:out", to: "shop-auth:in", type: "actions" },
  { id: "shop-2", from: "shop-auth:out", to: "shop-dash:in", type: "actions" },
  { id: "shop-3", from: "shop-store:out", to: "shop-db:in0", type: "records" },
  { id: "shop-4", from: "shop-dash:out", to: "shop-db:in1", type: "records" },
];

function ShopGraph() {
  return (
    <div className="graph graph--proj" style={{ "--gh": "400px" } as CSSProperties}>
      <Wires wires={SHOP_WIRES} />
      <Node id="shop-cust" title="Customers" tech="browse · order" type="actions" x={0} y={0} w={160} outs={[{ id: "out", type: "actions" }]} spine="actions">
        <p className="node__text">Shop, fill a cart, check out.</p>
      </Node>
      <Node id="shop-store" title="Storefront" tech="customer workflows" type="records" x={204} y={24} w={180} ins={[{ id: "in", type: "actions" }]} outs={[{ id: "out", type: "records" }]} spine="actions">
        <p className="node__text">Carts, checkout and saved addresses.</p>
      </Node>
      <Node id="shop-admin" title="Admins" tech="products · orders" type="actions" x={0} y={236} w={160} outs={[{ id: "out", type: "actions" }]} spine="actions">
        <p className="node__text">Run the catalogue and the orders.</p>
      </Node>
      <Node id="shop-auth" title="Sign-in and roles" tech="JWT · RBAC" type="actions" x={204} y={224} w={180} ins={[{ id: "in", type: "actions" }]} outs={[{ id: "out", type: "actions" }]} spine="actions">
        <p className="node__text">Admin routes stay closed to anyone without the role.</p>
      </Node>
      <Node id="shop-dash" title="Admin dashboard" tech="admin workflows" type="records" x={428} y={258} w={166} ins={[{ id: "in", type: "actions" }]} outs={[{ id: "out", type: "records" }]} spine="records">
        <p className="node__text">Products, orders, customers.</p>
      </Node>
      <Node id="shop-db" title="Order data" tech="PostgreSQL" type="records" x={636} y={86} w={144}>
        <div className="srows">
          <SockRow sock="shop-db:in0" side="in" type="records" label="Storefront" />
          <SockRow sock="shop-db:in1" side="in" type="records" label="Admin" />
        </div>
        <p className="node__text">Carts, orders and profiles with many addresses, with referential integrity.</p>
      </Node>
    </div>
  );
}

const GRAPHS: Record<string, () => JSX.Element> = { "dsa-tracker": DsaGraph, ecommerce: ShopGraph };

export default function WorkCluster() {
  return (
    <Cluster id="work" index={2} label="Work">
      <div className="sec-head">
        <h2 id="work-h" className="h2">{workIntro.title}</h2>
        <p className="lede">{workIntro.lede}</p>
      </div>
      {caseStudies.map((p) => {
        const Graph = GRAPHS[p.id];
        const links = [
          p.links.live ? { href: p.links.live as string, label: "Visit the live site" } : null,
          p.links.demo ? { href: p.links.demo as string, label: "Watch the demo" } : null,
        ].filter((l): l is { href: string; label: string } => l !== null);
        return (
          <article key={p.id} className="proj" aria-labelledby={`${p.id}-h`}>
            <div className="proj__text">
              <h3 id={`${p.id}-h`} className="h3">{p.project}</h3>
              <p className="proj__sum">{p.summary}</p>
              <ul className="stack" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {p.prose.map((t, i) => (
                <p key={i} className="proj__p">{t}</p>
              ))}
              {links.map((l) => (
                <a key={l.href} className="tlink" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              ))}
            </div>
            {Graph && <Graph />}
          </article>
        );
      })}
    </Cluster>
  );
}
