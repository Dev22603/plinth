import { aboutData, serviceAreas } from "../../lib/data";
import { Arrow, SignHeading } from "../Signage";

function Corridor() {
  const [south, north] = [serviceAreas[0], serviceAreas[1]]; // Red Deer, Edmonton
  return (
    <svg className="corridor" viewBox="0 0 440 380" role="img" aria-label={`${north.city} and ${south.city}, Alberta, plus remote clients`}>
      {/* north arrow */}
      <g className="corridor__north" transform="translate(404 18)">
        <path d="M0 0 L8 20 L0 15 L-8 20 Z" />
        <text x="0" y="38" textAnchor="middle">N</text>
      </g>
      {/* remote: dashed link, as transit maps draw a connection by other means */}
      <path className="corridor__remote" d="M120 236 L170 186 L392 186" />
      <path className="corridor__remote-end" d="M392 174 L408 186 L392 198 Z" />
      <text className="corridor__label corridor__label--sm" x="190" y="170">
        {aboutData.remote}
      </text>
      <text className="corridor__note" x="190" y="216">
        {aboutData.remoteNote}
      </text>
      {/* the corridor */}
      <rect className="corridor__line" x="114" y="40" width="12" height="300" />
      <g className="corridor__station">
        <circle cx="120" cy="80" r="15" />
        <circle cx="120" cy="300" r="15" />
      </g>
      <text className="corridor__label" x="150" y="89">
        {north.city}
      </text>
      <text className="corridor__label" x="150" y="309">
        {south.city}
      </text>
      <text className="corridor__note" x="150" y="334">
        Alberta, Canada
      </text>
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <SignHeading id="about-title" dir="up-right">
          {aboutData.title}
        </SignHeading>
        <div className="about">
          <div className="about__copy">
            {aboutData.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "about__lead" : undefined}>
                {p}
              </p>
            ))}
            <p className="about__area">
              <span className="about__tile">
                <Arrow dir="up-right" />
              </span>
              {aboutData.areaNote}
            </p>
          </div>
          <div className="about__map">
            <Corridor />
          </div>
        </div>
      </div>
    </section>
  );
}
