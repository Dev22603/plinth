import SheetStrip from "./SheetStrip";
import { process } from "../lib/data";

// A revision table: the drafting record of what changed, in order. Here, the stages of a project.
export default function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="process-title">{process.heading}</h2>
          <p>{process.lede}</p>
        </div>
        <table className="revs">
          <caption className="sr-only">Project stages A to E, what happens in each and what you get</caption>
          <thead>
            <tr>
              <th scope="col">Rev</th>
              <th scope="col">Stage</th>
              <th scope="col">What happens</th>
              <th scope="col">You get</th>
            </tr>
          </thead>
          <tbody>
            {process.steps.map((s) => (
              <tr key={s.rev}>
                <td>
                  <svg className="rev-tri" viewBox="0 0 44 40" role="img" aria-label={`Revision ${s.rev}`}>
                    <path d="M22 3 L41 37 H3 Z" />
                    <text x="22" y="31">{s.rev}</text>
                  </svg>
                </td>
                <td className="stage">{s.stage}</td>
                <td className="does">{s.does}</td>
                <td className="get">{s.get}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <SheetStrip id="process" extra="Revisions A–E" />
      </div>
    </section>
  );
}
