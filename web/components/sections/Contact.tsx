import { contactData, footerData } from "../../lib/data";
import { TOP, cameraEye, project, type V3 } from "../../lib/plinth-scene";

// the reserved spot on the empty plinth, projected with the hero camera
function reserved() {
  const eye = cameraEye();
  const pts: V3[] = [];
  for (const x of [-0.95, 0.95]) for (const y of [TOP + 0.05, TOP + 1.15]) for (const z of [-0.55, 0.55]) pts.push([x, y, z]);
  const p = pts.map((q) => project(q, eye));
  const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return { left: `${x0 * 100}%`, top: `${y0 * 100}%`, width: `${(x1 - x0) * 100}%`, height: `${(y1 - y0) * 100}%` };
}

export default function Contact() {
  return (
    <section id="contact" className="contact ink" aria-labelledby="contact-title">
      <div className="ramp ramp-in" aria-hidden="true" />
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">{contactData.heading}</h2>
          <p className="contact-body">{contactData.body}</p>
          <div className="actions">
            <a className="btn btn-inverse" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              Start a project
            </a>
            <a className="link" href={`mailto:${footerData.email}`}>{footerData.email}</a>
          </div>
          <p className="note">{contactData.note}</p>
        </div>
        <div className="contact-stage">
          <img src="/still/plinth-empty-inverse.png" width={360} height={324} alt="The same plinth, empty, with a dashed selection box where your project would stand." loading="lazy" />
          <div className="marquee marquee-paper is-on" style={reserved()} aria-hidden="true">
            <span>Your project</span>
          </div>
        </div>
      </div>
    </section>
  );
}
