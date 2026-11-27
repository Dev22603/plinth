import "./about.css";
import { about, serviceAreas, socialLinks } from "../../lib/data";

// why: Alberta's outline, plotted from latitude and longitude rather than
//      traced from an image: the straight borders, then the Rockies'
//      divide from the US border up to the 120th meridian.
const BORDER: [number, number][] = [
  [-120, 60], [-110, 60], [-110, 49], [-114.07, 49], [-114.68, 49.63], [-115, 50.3],
  [-115.6, 50.9], [-116.45, 51.45], [-117, 52], [-118.2, 52.4], [-118.45, 52.9],
  [-119, 53.2], [-119.6, 53.5], [-120, 53.8],
];

const CITIES = [
  { name: "Edmonton", lon: -113.49, lat: 53.55 },
  { name: "Red Deer", lon: -113.81, lat: 52.27 },
];

// Longitude is squeezed by cos(54.5°) so the province keeps its shape.
const project = (lon: number, lat: number) => [(lon + 120) * 11.6, (60 - lat) * 20] as const;

export default function About() {
  const outline = BORDER.map(([lon, lat]) => project(lon, lat).join(",")).join(" ");
  const linkedIn = socialLinks.find((link) => link.platform === "LinkedIn");

  return (
    <div className="about wrap">
      <div className="about__text">
        <h2 id="about-title">{about.heading}</h2>
        {about.body.map((para) => (
          <p key={para.slice(0, 24)}>{para}</p>
        ))}

        <ul className="about__places" aria-label="Where we work">
          {serviceAreas.map((area) => (
            <li key={area.city}>
              {area.city}, Alberta
            </li>
          ))}
          <li>Remote, anywhere</li>
        </ul>

        {linkedIn && (
          <a className="link about__link" href={linkedIn.href} target="_blank" rel="noopener">
            The founder on {linkedIn.label}
          </a>
        )}
      </div>

      <svg className="about__map" viewBox="-4 -4 200 228" role="img" aria-label="Map of Alberta marking Edmonton and Red Deer">
        <polygon points={outline} />
        {CITIES.map((city) => {
          const [x, y] = project(city.lon, city.lat);
          return (
            <g key={city.name}>
              <circle cx={x} cy={y} r="3.2" />
              <line x1={x + 5} y1={y} x2={128} y2={y} />
              <text x={132} y={y + 3.5}>
                {city.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
