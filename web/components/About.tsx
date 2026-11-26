import { about, serviceAreas, socialLinks } from "../lib/data";

const COURSES = [
  { label: "APIs and scheduled jobs", note: "Changes often", w: 290 },
  { label: "Sign-in, roles, permissions", note: "Designed before screens", w: 365 },
  { label: "Schema and data model", note: "Hardest to fix later", w: 440 },
];

function Elevation({ compact = false }: { compact?: boolean }) {
  // Front elevation of a plinth: the product on top, the foundations under it.
  const W = compact ? 480 : 720, cx = 240;
  let y = 128;
  return (
    <svg className={compact ? "elevation elevation-compact" : "elevation elevation-wide"} viewBox={`0 0 ${W} 380`} role="img"
      aria-label="Drawing of a plinth: your product sits on three courses, from top to bottom APIs and scheduled jobs, sign-in and roles, and the schema and data model.">
      {/* the object on top */}
      <rect x={cx - 70} y={24} width={140} height={92} rx={6} className="el-object" />
      <text x={cx} y={76} textAnchor="middle" className="el-object-t">Your product</text>
      {COURSES.map((c, i) => {
        const h = 64 + i * 6;
        const top = y;
        y += h + 8;
        const x = cx - c.w / 2;
        return (
          <g key={c.label}>
            <rect x={x} y={top} width={c.w} height={h} className={`el-course el-c${i}`} />
            {!compact && (
              <>
                <line x1={x + c.w + 8} y1={top + h / 2} x2={492} y2={top + h / 2} className="el-leader" />
                <circle cx={x + c.w + 8} cy={top + h / 2} r={2.5} className="el-dot" />
                <text x={500} y={top + h / 2 + 5} className="el-label">{c.note}</text>
              </>
            )}
            <text x={cx} y={top + h / 2 + 6} textAnchor="middle" className={i === 2 ? "el-course-t el-t-dark" : "el-course-t"}>{c.label}</text>
          </g>
        );
      })}
      <line x1={0} y1={y - 4} x2={W} y2={y - 4} className="el-ground" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-text">
          <h2 id="about-title" className="sec-title">{about.title}</h2>
          {about.body.map((p, i) => <p key={i} className={i === 0 ? "about-lead" : undefined}>{p}</p>)}
          <dl className="facts">
            <div>
              <dt>Based in</dt>
              <dd>{serviceAreas.map((a) => a.city).join(" and ")}, Alberta</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{about.timezone}</dd>
            </div>
            <div>
              <dt>Also</dt>
              <dd>{about.remote}</dd>
            </div>
            {socialLinks.map((s) => (
              <div key={s.href}>
                <dt>{s.platform}</dt>
                <dd><a className="text-link" href={s.href} target="_blank" rel="noopener noreferrer">The founder&apos;s profile</a></dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-visual">
          <Elevation />
          <Elevation compact />
        </div>
      </div>
    </section>
  );
}
