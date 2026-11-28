import { aiJob } from "../../lib/data";
import { Bullet } from "../Signage";

/**
 * One AI job drawn as a short route on the A line: the email gets on, the
 * model fills in the fields, anything it isn't sure of stops at a person, and
 * the order changes onto the web line at "Your database".
 */
export default function AiJob() {
  const [inStop, outStop, checkStop, savedStop] = aiJob.stops;
  return (
    <section className="job" aria-labelledby="job-title">
      <header className="job__sign">
        <Bullet line="A" size="md" />
        <h3 id="job-title">{aiJob.title}</h3>
        <span className="job__tag">{aiJob.tag}</span>
      </header>
      <p className="job__intro">{aiJob.intro}</p>
      <ol className="job__route">
        <li className="job__stop">
          <span className="job__marker" aria-hidden="true" />
          <h4>
            <span>{inStop.label}</span>
            {inStop.name}
          </h4>
          <div className="job__email">
            <p className="job__email-head">
              <span>From</span> {aiJob.email.from}
              <br />
              <span>Subject</span> {aiJob.email.subject}
            </p>
            <p>{aiJob.email.body}</p>
          </div>
        </li>
        <li className="job__stop">
          <span className="job__marker" aria-hidden="true" />
          <h4>
            <span>{outStop.label}</span>
            {outStop.name}
          </h4>
          <dl className="job__fields">
            {aiJob.fields.map((f) => (
              <div key={f.key} className={f.sure ? undefined : "is-unsure"}>
                <dt>{f.key}</dt>
                <dd>
                  {f.value}
                  {!f.sure && <span className="job__flag">{aiJob.notSure}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </li>
        <li className="job__stop job__stop--check">
          <span className="job__marker" aria-hidden="true" />
          <h4>
            <span>{checkStop.label}</span>
            {checkStop.name}
          </h4>
          <p>{aiJob.check}</p>
        </li>
        <li className="job__stop job__stop--saved">
          <span className="job__marker" aria-hidden="true" />
          <h4>
            <span>{savedStop.label}</span>
            {savedStop.name}
          </h4>
          <p>{aiJob.saved}</p>
          <p className="job__change">
            {aiJob.changeFor} <Bullet line="W" size="sm" />
          </p>
        </li>
      </ol>
      <p className="job__rule">{aiJob.rule}</p>
    </section>
  );
}
