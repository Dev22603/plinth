import CaseSheet from "./CaseSheet";
import { caseStudies, workIntro, sheetNo } from "../lib/data";

// As-built sheets: printed on the same drafting film, drawn in Prussian blue, marked up in red pencil.
export default function Work() {
  return (
    <section className="section asbuilt" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="work-title">
            <span className="h-ref">{workIntro.ref}:</span> {workIntro.heading}
          </h2>
          <p>{workIntro.lede}</p>
        </div>
        <div className="work-sheets">
          {caseStudies.map((c) => {
            const { n, total } = sheetNo(`work-${c.id}`);
            return <CaseSheet key={c.id} study={c} sheet={n} total={total} />;
          })}
        </div>
      </div>
    </section>
  );
}
