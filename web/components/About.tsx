import { about, socialLinks } from "../lib/data";
import { ArrowOut } from "./Mark";

// Alberta, simplified from real coordinates (lon −120…−110, lat 49…60, equirectangular at ~55°N).
// Edmonton 53.55°N 113.49°W, Red Deer 52.27°N 113.81°W.
function AlbertaMap() {
  return (
    <svg viewBox="-12 -12 372 490" role="img" aria-labelledby="map-title">
      <title id="map-title">Map of Alberta showing Edmonton and Red Deer, about 150 km apart</title>
      <path
        d="M0 0H239.4V462H142.2L126.9 428.4L105.3 394.8L81.4 369.6L64.6 340.2L40.7 315L23.9 285.6L0 260.4Z"
        fill="#ffffff"
        stroke="#0e0e0e"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text x="22" y="48" fontFamily="var(--display)" fontWeight="700" fontSize="22" fill="rgba(14,14,14,0.45)">
        Alberta
      </text>
      <line x1="155.8" y1="271.1" x2="148.2" y2="324.7" stroke="#0e0e0e" strokeWidth="3" strokeDasharray="5 5" />
      <text x="138" y="302" textAnchor="end" fontFamily="var(--body)" fontSize="14" fill="#0e0e0e">
        about 150 km
      </text>
      <circle cx="155.8" cy="271.1" r="9" fill="#ff90e8" stroke="#0e0e0e" strokeWidth="3" />
      <circle cx="148.2" cy="324.7" r="9" fill="#23a094" stroke="#0e0e0e" strokeWidth="3" />
      <text x="174" y="277" fontFamily="var(--display)" fontWeight="800" fontSize="22" fill="#0e0e0e">
        Edmonton
      </text>
      <text x="166" y="331" fontFamily="var(--display)" fontWeight="800" fontSize="22" fill="#0e0e0e">
        Red Deer
      </text>
    </svg>
  );
}

export default function About() {
  const linkedin = socialLinks.find((s) => s.platform === "LinkedIn");
  return (
    <section className="section about on-colour" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about__grid">
          <div>
            <h2 id="about-title">{about.heading}</h2>
            <div className="about__text">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            {linkedin && (
              <a className="btn btn--paper" href={linkedin.href} target="_blank" rel="noopener noreferrer">
                {about.linkedinCta}
                <ArrowOut />
              </a>
            )}
          </div>
          <div className="map">
            <AlbertaMap />
            <p className="map__remote">{about.remote}</p>
          </div>
        </div>

        <div className="principles">
          <h3>{about.principlesHeading}</h3>
          <ul>
            {about.principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
