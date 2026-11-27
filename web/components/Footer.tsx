import { footerData, serviceAreas, socialLinks, contactData } from "../lib/data";
import FitStatic from "./FitStatic";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="footer" data-field="ink">
      <div className="wrap">
        <div className="footer__grid">
          <p className="footer__tagline">{footerData.tagline}</p>
          <nav aria-label="Footer" className="footer__col footer__nav">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a className="tlink" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer__col footer__contact">
            <ul>
              <li>
                <a className="tlink" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                  Project form
                </a>
              </li>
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
            </ul>
          </div>
          <p className="footer__col footer__areas">
            {serviceAreas.map((a) => a.city).join(" and ")}, Alberta.
            <br />
            Remote clients too.
          </p>
        </div>
        <FitStatic className="slab" lines={[footerData.logo]} weights={[900]} ariaHidden />
        <div className="footer__base">
          <p>{footerData.copyright}</p>
          <p className="footer__colophon">{footerData.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
