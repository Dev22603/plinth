import ZoneFrame from "./ZoneFrame";
import SitePlan from "./drawings/SitePlan";
import SheetStrip from "./SheetStrip";
import { studio, sheetNo, pad2 } from "../lib/data";

export default function Studio() {
  const { n } = sheetNo("studio");
  return (
    <section className="section" id="studio" aria-labelledby="studio-title">
      <div className="wrap">
        <div className="studio-grid">
          <div className="studio-copy">
            <h2 id="studio-title">{studio.heading}</h2>
            {studio.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <dl className="facts">
              {studio.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="site">
            <ZoneFrame cols={4} rows={5}>
              <div className="site-dwg">
                <SitePlan />
                <div className="dwg-title">
                  <span className="bubble" aria-hidden="true">
                    <span>1</span>
                    <span>{pad2(n)}</span>
                  </span>
                  <strong>Site plan · central Alberta</strong>
                  <em>Scale as bar</em>
                </div>
              </div>
            </ZoneFrame>
          </div>
        </div>
        <SheetStrip id="studio" extra="Mountain Time" />
      </div>
    </section>
  );
}
