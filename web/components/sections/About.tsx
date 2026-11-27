import { about, footerData, socialLinks } from "../../lib/data";

export default function About() {
  const linkedin = socialLinks.find((s) => s.platform === "LinkedIn");
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__copy">
          <h2 id="about-title" className="h2">{about.title}</h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "body-lg" : "body"}>{p}</p>
          ))}
        </div>
        <dl className="sheet">
          {about.sheet.map((row) => (
            <div key={row.term} className="sheet__row">
              <dt>{row.term}</dt>
              <dd>{row.detail}</dd>
            </div>
          ))}
          <div className="sheet__row">
            <dt>Contact</dt>
            <dd>
              <a className="link" href={`mailto:${footerData.email}`}>{footerData.email}</a>
              {linkedin && (
                <>
                  {" · "}
                  <a className="link" href={linkedin.href} target="_blank" rel="noopener noreferrer">
                    {linkedin.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </>
              )}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
