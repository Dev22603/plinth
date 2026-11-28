/*
 * Case-study drawings, set as HTML blocks so every label stays real, crisp text.
 * Colour rule (same as the whole page): one ink = one side of the system,
 * both inks (the overprint colour) = the part both sides share.
 * Overprint is baked as a flat colour here; nothing blends.
 */

function Key({ items }: { items: [string, string][] }) {
  return (
    <ul className="fig__key">
      {items.map(([ink, label]) => (
        <li key={ink}>
          <span className={`sw sw--${ink}`} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

/** E-commerce: storefront (Pink) and admin (Blue) both stand on shared sign-in, roles and one schema. */
export function ShopFigure() {
  return (
    <>
      <div
        className="flow flow--shop"
        role="img"
        aria-label="Diagram: the customer storefront and the staff admin dashboard both sit on the same JWT sign-in and role check, and on one PostgreSQL schema for users, addresses, carts and orders."
      >
        <div className="blk blk--pink fs-store">
          <span className="blk__t">Storefront</span>
          <span className="blk__s">for customers</span>
          <span className="blk__l">Cart · Orders · Addresses</span>
        </div>
        <div className="blk blk--blue fs-admin">
          <span className="blk__t">Admin</span>
          <span className="blk__s">for your staff</span>
          <span className="blk__l">Dashboards</span>
        </div>
        <div className="blk blk--over fs-auth">
          <span className="blk__t">JWT sign-in, then a role check</span>
          <span className="blk__s">decides which routes each person can reach</span>
        </div>
        <div className="blk blk--over fs-db">
          <span className="blk__t">One PostgreSQL schema</span>
          <span className="blk__l">users · addresses · carts · orders</span>
        </div>
      </div>
      <Key
        items={[
          ["pink", "Pink: the customer side"],
          ["blue", "Blue: the staff side"],
          ["over", "Both inks: shared by both"],
        ]}
      />
    </>
  );
}

/** DSA tracker: three sources (Blue) and the tracker (Pink) meet in one schema (both inks). */
export function DsaFigure() {
  return (
    <>
      <div
        className="flow flow--dsa"
        role="img"
        aria-label="Diagram: progress from LeetCode, GeeksforGeeks and Code360 feeds one relational PostgreSQL schema, which the Next.js tracker reads. A problem dataset, built with search APIs and LLM-refined queries, feeds the same schema."
      >
        <div className="blk blk--blue fd-src fd-src1">
          <span className="blk__t">LeetCode</span>
        </div>
        <div className="blk blk--blue fd-src fd-src2">
          <span className="blk__t">GeeksforGeeks</span>
        </div>
        <div className="blk blk--blue fd-src fd-src3">
          <span className="blk__t">Code360</span>
        </div>
        <div className="blk blk--over fd-db">
          <span className="blk__t">One relational schema</span>
          <span className="blk__s">PostgreSQL, progress from all three sources</span>
        </div>
        <div className="blk blk--pink fd-app">
          <span className="blk__t">The tracker</span>
          <span className="blk__s">Next.js</span>
          <span className="blk__l">Infinite scroll · detailed modals</span>
        </div>
        <div className="blk blk--blue fd-set">
          <span className="blk__t">Problem dataset</span>
          <span className="blk__s">search APIs, queries refined by an LLM, company tags</span>
        </div>
      </div>
      <Key
        items={[
          ["blue", "Blue: where the data comes from"],
          ["pink", "Pink: what people use"],
          ["over", "Both inks: the shared schema"],
        ]}
      />
    </>
  );
}
