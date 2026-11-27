import type { ReactNode } from "react";
import { halftonePath } from "../ink/halftone";

const VB = "0 0 600 460";

function PrintFig({ label, blue, pink, text }: { label: string; blue: ReactNode; pink: ReactNode; text: ReactNode }) {
  return (
    <div className="fig" role="img" aria-label={label}>
      <svg className="fig__blue" viewBox={VB} aria-hidden="true">
        {blue}
      </svg>
      <svg className="fig__pink" viewBox={VB} aria-hidden="true">
        {pink}
      </svg>
      <svg className="fig__text" viewBox={VB} aria-hidden="true">
        {text}
      </svg>
    </div>
  );
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** DSA tracker: three source plates (Blue) overlapped by one tracker (Pink). Overprint = where they join. */
export function DsaFigure() {
  const C = { x: 352, y: 230, r: 198 };
  const shade = halftonePath({ x: C.x - C.r, y: C.y - C.r, w: C.r * 2, h: C.r * 2 }, 10, (x, y) => {
    const dx = x - C.x, dy = y - C.y;
    if (Math.hypot(dx, dy) > C.r - 4) return 0;
    const u = (dx * 0.6 + dy * 0.8) / C.r;
    return smooth(0.32, 1.05, u) * 0.9;
  });
  const sources = [
    { y: 92, name: "LeetCode" },
    { y: 230, name: "GeeksforGeeks" },
    { y: 368, name: "Code360" },
  ];
  return (
    <PrintFig
      label="Diagram: LeetCode, GeeksforGeeks and Code360 feed one progress tracker built on Next.js and PostgreSQL."
      blue={
        <>
          {sources.map((s) => (
            <circle key={s.name} cx="118" cy={s.y} r="82" fill="var(--blue)" />
          ))}
          <path d={shade} fill="var(--blue)" />
        </>
      }
      pink={<circle cx={C.x} cy={C.y} r={C.r} fill="var(--pink)" />}
      text={
        <>
          {sources.map((s) => (
            <text key={s.name} x="104" y={s.y + 7} textAnchor="middle" fontSize={s.name.length > 10 ? 18 : 20} fontWeight="700" fill="var(--paper)">
              {s.name}
            </text>
          ))}
          <text className="t-display" x="372" y="190" textAnchor="middle" fontSize="34" fill="var(--deep)">
            One tracker
          </text>
          <text x="372" y="226" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--deep)">
            Next.js · PostgreSQL
          </text>
          <text className="t-data" x="372" y="256" textAnchor="middle" fontSize="15" fill="var(--deep)">
            LLM-refined dataset
          </text>
        </>
      }
    />
  );
}

/** E-commerce: storefront (Pink) and admin (Blue) overlap on the shared core: auth, roles, schema. */
export function ShopFigure() {
  const top = 56, h = 348;
  // dots stay inside the plates and clear of the plate names
  const band = { y: top + 86, h: h - 96 };
  const bleedIntoAdmin = halftonePath({ x: 365, y: band.y, w: 125, h: band.h }, 10, (x) => (1 - smooth(360, 490, x)) * 0.75);
  const bleedIntoStore = halftonePath({ x: 115, y: band.y, w: 120, h: band.h }, 10, (x) => smooth(110, 240, x) * 0.75);
  return (
    <PrintFig
      label="Diagram: the customer storefront and the admin dashboard overlap on shared JWT authentication, role-based access control and one PostgreSQL schema."
      blue={
        <>
          <rect x="240" y={top} width="340" height={h} fill="var(--blue)" />
          <path d={bleedIntoStore} fill="var(--blue)" />
        </>
      }
      pink={
        <>
          <rect x="20" y={top} width="340" height={h} fill="var(--pink)" />
          <path d={bleedIntoAdmin} fill="var(--pink)" />
        </>
      }
      text={
        <>
          <text className="t-display" x="38" y={top + 44} fontSize="24" fill="var(--deep)">
            Storefront
          </text>
          {["Cart", "Orders", "Addresses"].map((t, i) => (
            <text key={t} x="40" y={top + h - 78 + i * 28} fontSize="19" fontWeight="700" fill="var(--deep)">
              {t}
            </text>
          ))}
          <text className="t-display" x="562" y={top + 44} textAnchor="end" fontSize="24" fill="var(--paper)">
            Admin
          </text>
          <text x="560" y={top + h - 22} textAnchor="end" fontSize="19" fontWeight="700" fill="var(--paper)">
            Dashboards
          </text>
          {["JWT", "RBAC", "PostgreSQL"].map((t, i) => (
            <text key={t} x="300" y={top + 150 + i * 30} textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--paper)">
              {t}
            </text>
          ))}
        </>
      }
    />
  );
}
