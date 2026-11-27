import { local } from "../../lib/data";

function Town({ name }: { name: string }) {
  return (
    <span className="town">
      <span className="town__lights" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </span>
      <span className="town__name">{name}</span>
    </span>
  );
}

export default function About() {
  const r = local.route;
  return (
    <section id="local" className="local" aria-labelledby="local-title">
      <span className="sky-mark" data-sky="dusk" data-sky-at="1" />
      <div className="wrap">
        <h2 id="local-title" className="h2 local__title">{local.title}</h2>
        <p className="lede local__lede">{local.lede}</p>

        <div className="route" role="img" aria-label={`${r.from} to ${r.to}: ${r.road}. ${r.beyond}.`}>
          <Town name={r.from} />
          <span className="route__road"><span>{r.road}</span></span>
          <Town name={r.to} />
          <span className="route__beyond"><span>{r.beyond}</span></span>
        </div>

        <div className="local__points">
          {local.points.map((p) => (
            <div key={p.title} className="local__point">
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
