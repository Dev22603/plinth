import { footerData, serviceAreas, socialLinks } from "../lib/data";

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap">
        <div className="footer__cols">
          <p className="footer__tagline">{footerData.tagline}</p>
          <div>
            <h2>Contact</h2>
            <ul className="footer__list">
              <li>
                <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
              </li>
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Studio</h2>
            <ul className="footer__list">
              {serviceAreas.map((a) => (
                <li key={a.city}>
                  <span>
                    {a.city}, Alberta
                  </span>
                </li>
              ))}
              <li>
                <span>Remote clients welcome</span>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer__word" aria-hidden="true">
          plinth
        </p>
      </div>
      <div className="wrap footer__bar">
        <span>{footerData.copyright}</span>
        <a href="#top" className="link" style={{ fontSize: "0.95rem" }}>
          Back to top
        </a>
      </div>
    </footer>
  );
}
