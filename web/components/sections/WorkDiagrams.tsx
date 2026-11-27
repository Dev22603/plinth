import type { ReactNode } from "react";

// why: these diagrams only name parts that the write-ups name. They are a
//      map of the system as described, not a screenshot we don't have.

function Node({ children, kind }: { children: ReactNode; kind?: "ai" | "gate" | "wide" }) {
  return <span className={kind ? `dg__node dg__node--${kind}` : "dg__node"}>{children}</span>;
}

const Arrow = () => <span className="dg__arrow" aria-hidden="true" />;
const Down = () => <span className="dg__down" aria-hidden="true" />;

export function DsaDiagram() {
  return (
    <div
      className="dg"
      role="img"
      aria-label="Data flow: search APIs feed an LLM that refines queries into problem sheets; extension network responses give company tags; progress comes from LeetCode, GeeksforGeeks and Code360. All of it lands in one PostgreSQL schema behind a Next.js app."
    >
      <div className="dg__panel">
        <p className="dg__title">Sources</p>
        <ul className="dg__lanes">
          <li className="dg__lane">
            <Node>Search APIs</Node>
            <Arrow />
            <Node kind="ai">
              <b>LLM</b> refines the queries
            </Node>
            <Arrow />
            <Node>Problem sheets</Node>
          </li>
          <li className="dg__lane">
            <Node>Extension network responses</Node>
            <Arrow />
            <Node>Company tags</Node>
          </li>
          <li className="dg__lane">
            <Node>LeetCode</Node>
            <Node>GeeksforGeeks</Node>
            <Node>Code360</Node>
            <Arrow />
            <Node>Progress</Node>
          </li>
        </ul>
      </div>
      <Down />
      <Node kind="wide">PostgreSQL · one relational schema</Node>
      <Down />
      <Node kind="wide">Next.js app · infinite scroll · detail modals</Node>
    </div>
  );
}

const TABLES = [
  { name: "addresses", note: "several per user" },
  { name: "roles", note: "decide which routes open" },
  { name: "carts", note: "" },
  { name: "orders", note: "" },
];

export function ShopDiagram() {
  return (
    <div
      className="dg"
      role="img"
      aria-label="Customers use the storefront and admins use the dashboard. Both pass a JWT sign-in and a role check. Behind that, a PostgreSQL schema links users to their addresses, roles, carts and orders."
    >
      <div className="dg__pair">
        <Node>Storefront · customers</Node>
        <Node>Dashboard · admins</Node>
      </div>
      <Down />
      <Node kind="gate">JWT sign-in, then a role check</Node>
      <Down />
      <div className="dg__panel">
        <p className="dg__title">PostgreSQL, designed from scratch</p>
        <div className="dg__hub">
          <Node>users</Node>
          <ul className="dg__branches">
            {TABLES.map((table) => (
              <li key={table.name}>
                <Node>{table.name}</Node>
                {table.note && <span className="dg__rel">{table.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export const diagrams: Record<string, () => ReactNode> = {
  "dsa-tracker": DsaDiagram,
  ecommerce: ShopDiagram,
};
