import { Ink } from "./ink/Ink";
import { footerData, socialLinks, colophon, serviceAreas } from "../lib/data";

const SWATCH: Record<string, string> = { Inks: "" };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Ink className="footer__logo">Plinth</Ink>
            <p className="footer__tag">{footerData.tagline}</p>
          </div>
          <ul className="footer__links" aria-label="Contact">
            <li>
              <a className="tlink" href={`mailto:${footerData.email}`}>
                {footerData.email}
              </a>
            </li>
            {socialLinks.map((s) => (
              <li key={s.href}>
                <a className="tlink" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
            <li style={{ paddingTop: 8 }}>{serviceAreas.map((a) => a.city).join(" · ")}, Alberta</li>
          </ul>
          <section className="colo" aria-labelledby="colo-title">
            <h2 id="colo-title">Colophon</h2>
            <dl>
              {colophon.map((c) => (
                <div key={c.label} style={{ display: "contents" }}>
                  <dt>{c.label}</dt>
                  <dd>
                    {c.label in SWATCH ? (
                      <>
                        <span className="swatch" style={{ background: "var(--pink)" }} aria-hidden="true" />
                        <span className="swatch" style={{ background: "var(--blue)" }} aria-hidden="true" />
                      </>
                    ) : null}
                    {c.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <div className="footer__base">
          <span>{footerData.copyright}</span>
          <span>Mountain Time</span>
        </div>
      </div>
    </footer>
  );
}
