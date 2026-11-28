import { autonomy, services, servicesHeading, servicesIntro } from "../../lib/data";
import { AutonomyFader, ModuleLed } from "../instrument/Parts";
import Screws from "../Screws";

export default function Services() {
  const dial = services.filter((s) => s.id !== "ai");
  const ai = services.find((s) => s.id === "ai")!;
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="services-title" className="h2">
            {servicesHeading}
          </h2>
          <p className="section-lede">{servicesIntro}</p>
        </header>

        <ul className="modules" role="list">
          {dial.map((s) => (
            <li key={s.id} className="module">
              <div className="module-plate">
                <ModuleLed id={s.id} />
                <span className="module-knob">{s.knob}</span>
                <span className="module-name">{s.label}</span>
              </div>
              <div className="module-main">
                <h3 className="h3">{s.heading}</h3>
                <p className="module-body">{s.body}</p>
              </div>
              <dl className="spec">
                <div>
                  <dt className="label">Built with</dt>
                  <dd>{s.stack.join(", ")}</dd>
                </div>
                <div>
                  <dt className="label">Usually includes</dt>
                  <dd>{s.parts.join(", ")}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <article id="ai" className="ai-module" aria-labelledby="ai-title">
          <Screws />
          <div className="ai-copy">
            <div className="module-plate module-plate--row">
              <ModuleLed id="ai" />
              <span className="module-knob">AI module</span>
              <span className="module-name">{ai.label}</span>
            </div>
            <h3 id="ai-title" className="h2 h2--sub">
              {ai.heading}
            </h3>
            <p className="module-body">{ai.body}</p>
            <dl className="spec spec--row">
              <div>
                <dt className="label">Works from</dt>
                <dd>{ai.stack.join(", ")}</dd>
              </div>
              <div>
                <dt className="label">Usually includes</dt>
                <dd>{ai.parts.join(", ")}</dd>
              </div>
            </dl>
          </div>
          <AutonomyFader label={autonomy.label} caption={autonomy.caption} levels={autonomy.levels} />
        </article>
      </div>
    </section>
  );
}
