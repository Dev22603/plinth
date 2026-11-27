import { caseStudies, contactData, workIntro } from "../../lib/data";

type Layer = { name: string; detail?: string; parts?: string[] };

const WIDTHS = ["72%", "86%", "100%"]; // top → base: each build drawn standing on its data

function Elevation({ layers, title }: { layers: Layer[]; title: string }) {
  return (
    <figure className="elev m-0 w-full" role="img" aria-label={`How ${title} is put together: ${layers.map((l) => `${l.name}, ${l.detail ?? l.parts?.join(" and ")}`).join("; ")}.`}>
      {layers.map((l, i) => {
        const base = i === layers.length - 1;
        if (l.parts) {
          return (
            <div key={l.name} className="flex gap-3" style={{ width: WIDTHS[i] }}>
              {l.parts.map((p) => (
                <div key={p} className="elev__slab flex-1">
                  <p className="label m-0 text-[var(--ink-2)]">{l.name}</p>
                  <p className="m-0 mt-2 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold leading-tight">{p}</p>
                </div>
              ))}
            </div>
          );
        }
        return (
          <div key={l.name} className={`elev__slab ${base ? "elev__slab--base" : ""}`} style={{ width: WIDTHS[i] }}>
            <p className="label m-0 text-[var(--ink-2)]">{l.name}</p>
            <p className="m-0 mt-2 text-[0.98rem] leading-snug">{l.detail}</p>
          </div>
        );
      })}
      <div className="elev__ground" aria-hidden="true" />
    </figure>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="course course--deep">
      <div className="joint" aria-hidden="true" />
      <div className="wrap pt-[clamp(88px,12vw,168px)] pb-[clamp(72px,9vw,128px)]">
        <header className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10 items-end">
          <h2 id="work-title" className="h2 lg:col-span-8 max-w-[16ch]">{workIntro.heading}</h2>
          <p className="lg:col-span-4 m-0 text-[1.1rem] leading-[1.55]">{workIntro.lede}</p>
        </header>

        {caseStudies.map((c, idx) => {
          const flip = idx % 2 === 1;
          return (
            <article key={c.id} aria-labelledby={`${c.id}-title`} className="mt-[clamp(64px,8vw,120px)] grid gap-y-12 lg:grid-cols-12 lg:gap-x-10 items-start">
              <div className={`lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""} lg:sticky lg:top-[120px]`}>
                <Elevation layers={c.layers as Layer[]} title={c.project} />
              </div>
              <div className={`lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                <p className="label m-0">{c.label}</p>
                <h3 id={`${c.id}-title`} className="display m-0 mt-4 text-[clamp(2rem,3.6vw,3.3rem)] leading-[0.98]">{c.project}</h3>
                <p className="lede mt-6 mb-0">{c.description}</p>
                <div className="mt-8 grid gap-5 text-[1.02rem]">
                  {c.prose.map((p, i) => <p key={i} className="m-0 max-w-[36em]">{p}</p>)}
                </div>
                <dl className="mt-9 m-0 pt-5 border-t border-black/15 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 items-baseline">
                  <dt className="label">Materials</dt>
                  <dd className="m-0">{c.materials.join(", ")}</dd>
                </dl>
              </div>
            </article>
          );
        })}

        <p className="mt-[clamp(72px,9vw,120px)] mb-0 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-medium text-[clamp(1.3rem,2vw,1.7rem)] leading-snug tracking-[-0.01em] max-w-[34ch]">
          {workIntro.closing}{" "}
          <a href={contactData.formUrl} target="_blank" rel="noopener noreferrer" className="link">{workIntro.closingCta}</a>.
        </p>
      </div>
    </section>
  );
}
