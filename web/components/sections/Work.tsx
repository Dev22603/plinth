import { caseStudies, workIntro } from "../../lib/data";

type Block = { label: string; detail?: string; size: string };

/* Every system drawn the same way: what was built, standing on the base
   it depends on. The base is the plinth. */
function StandsOn({ base, blocks }: { base: string; blocks: Block[] }) {
  return (
    <figure className="stands" aria-label={`Diagram: ${blocks.map((b) => b.label).join(", ")}, standing on ${base}`}>
      <div className="stands__row">
        {blocks.map((b) => (
          <div key={b.label} className={`stands__block stands__block--${b.size}`}>
            <span className="stands__label">{b.label}</span>
            {b.detail && <span className="stands__detail">{b.detail}</span>}
          </div>
        ))}
      </div>
      <div className="stands__base">{base}</div>
    </figure>
  );
}

// Links stay hidden until the config has a real URL for them.
function CaseLinks({ links }: { links: { live: string | null; demo: string | null } }) {
  if (!links.live && !links.demo) return null;
  return (
    <p className="case__links">
      {links.live && <a className="link" href={links.live}>Visit the live site</a>}
      {links.demo && <a className="link" href={links.demo}>Watch the demo</a>}
    </p>
  );
}

export default function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <span className="sky-mark" data-sky="afternoon" data-sky-at="0.1" />
      <div className="wrap work__head">
        <h2 id="work-title" className="h2">{workIntro.title}</h2>
        <p className="lede">{workIntro.lede}</p>
      </div>

      {caseStudies.map((c) => (
        <article key={c.id} className="case" aria-labelledby={`case-${c.id}`}>
          <div className="wrap">
            <div className="case__rule" aria-hidden="true" />
            <h3 id={`case-${c.id}`} className="case__title">{c.label}</h3>
            <div className="case__top">
              <div className="case__intro">
                <p className="case__project">{c.project}</p>
                <p className="case__desc">{c.description}</p>
              </div>
              <StandsOn base={c.diagram.base} blocks={c.diagram.blocks} />
            </div>
            <div className="case__cols">
              {c.prose.map((p, i) => (
                <div key={i} className="case__col">
                  <h4>{c.proseHeads[i]}</h4>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <p className="case__stack">
              <span>Built with</span> {c.stack.join(" / ")}
            </p>
            <CaseLinks links={c.links as { live: string | null; demo: string | null }} />
          </div>
        </article>
      ))}
    </section>
  );
}
