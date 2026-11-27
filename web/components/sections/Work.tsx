"use client";

import { useState } from "react";
import { ORDER_TOP_DOWN, PartIcon, Stack, type PartState } from "../stack/Stack";
import { ArrowRight } from "../ui/Icons";
import { caseStudies, LAYER_NAMES, type LayerId } from "../../lib/data";

type Case = (typeof caseStudies)[number];

function CaseStudy({ c }: { c: Case }) {
  const [hot, setHot] = useState<LayerId | null>(null);
  const built = c.layers as Record<LayerId, string | null>;
  const states = Object.fromEntries(
    ORDER_TOP_DOWN.map((id) => [id, built[id] ? "lit" : "phantom"]),
  ) as Record<LayerId, PartState>;
  const touched = ORDER_TOP_DOWN.filter((id) => built[id]).map((id) => LAYER_NAMES[id]);

  return (
    <article className="case" aria-labelledby={`case-${c.id}`}>
      <div className="case__figure">
        <Stack
          gap={34}
          axis
          states={states}
          hot={hot}
          title={`${c.label}: built in ${touched.join(", ")}${touched.length < 4 ? "; other layers not part of this build" : ""}`}
        />
      </div>
      <div className="case__body">
        <h3 id={`case-${c.id}`} className="h3 case__title">{c.label}</h3>
        <p className="case__project">{c.project}</p>
        <p className="case__desc">{c.description}</p>
        <table className="bom">
          <caption className="sr-only">What we built in each layer of {c.label}</caption>
          <tbody>
            {ORDER_TOP_DOWN.map((id) => (
              <tr
                key={id}
                className={built[id] ? "" : "is-out"}
                onMouseEnter={() => built[id] && setHot(id)}
                onMouseLeave={() => setHot(null)}
              >
                <th scope="row">
                  <PartIcon part={id} state={built[id] ? "lit" : "phantom"} />
                  {LAYER_NAMES[id]}
                </th>
                <td>{built[id] ?? "Not part of this build."}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="case__stack">
          <span>Built with</span> {c.builtWith.join(" · ")}
        </p>
        <details className="case__notes">
          <summary>
            <ArrowRight />
            Read the build notes
          </summary>
          {c.prose.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </details>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="work__head">
          <h2 id="work-title" className="h2">Two builds, taken apart.</h2>
          <ul className="key" aria-label="Diagram key">
            <li><PartIcon part="data" state="lit" /> Built in this project</li>
            <li><PartIcon part="data" state="phantom" /> Not part of this build</li>
          </ul>
        </header>
        {caseStudies.map((c) => (
          <CaseStudy key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
}
