import { howWeWork } from "../../lib/data";

/* Sunset. The open sky above this section carries no text: it is where the
   page's ink flips from dark to light, so contrast never passes through the
   middle while anything is there to read. */
export default function Process() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="process__sky" aria-hidden="true" />
      <div className="land land--umber process__land">
        <span className="sky-mark" data-sky="sunset" data-sky-at="0.58" />
        <div className="wrap">
          <h2 id="process-title" className="h2">{howWeWork.title}</h2>
          <ol className="steps">
            {howWeWork.steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step__n" aria-hidden="true">{i + 1}</span>
                <h3 className="step__title">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
