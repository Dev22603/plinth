import { footerData, serviceAreas, socialLinks } from "../../lib/data";

export default function Footer() {
  const places = serviceAreas.map((area) => area.city).join(" · ");

  return (
    <footer className="foot">
      <div className="foot__main wrap">
        <div>
          <p className="logo logo--lg">{footerData.logo}</p>
          <p className="foot__tag">{footerData.tagline}</p>
        </div>
        <ul className="foot__links">
          <li>
            <a className="link" href={`mailto:${footerData.email}`}>
              {footerData.email}
            </a>
          </li>
          {socialLinks.map((social) => (
            <li key={social.href}>
              <a className="link" href={social.href} target="_blank" rel="noopener">
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <a className="link" href="/llms.txt">
              llms.txt, for AI assistants
            </a>
          </li>
          <li>
            <a className="link" href="/source.json">
              This page&apos;s source, as JSON
            </a>
          </li>
        </ul>
      </div>

      <div className="foot__status">
        <div className="wrap">
          <span>{places} · Remote</span>
          <span>Mountain Time</span>
          <span>{footerData.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
