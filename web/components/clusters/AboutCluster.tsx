import { about, serviceAreas, socialLinks } from "../../lib/data";
import { Cluster, Node } from "../canvas/parts";

export default function AboutCluster() {
  const li = socialLinks.find((s) => s.platform === "LinkedIn");
  return (
    <Cluster id="about" index={4} label="About">
      <div className="about">
        <div className="about__text">
          <h2 id="about-h" className="h2">{about.title}</h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "lede" : "body"}>{p}</p>
          ))}
          {li && (
            <a className="tlink" href={li.href} target="_blank" rel="noopener noreferrer">
              The founder on LinkedIn
            </a>
          )}
        </div>
        <div className="about__side">
          <div className="def" role="note" aria-label="Definition">
            <p className="def__w">
              <span>{about.definition.word}</span>
              <span className="def__p">{about.definition.pron}</span>
              <em>{about.definition.kind}</em>
            </p>
            <p className="def__b">{about.definition.body}</p>
          </div>
          <Node id="where" title={about.whereTitle} tech={about.timezone} type="flow" className="node--static node--where">
            <ul className="where">
              {serviceAreas.map((a) => (
                <li key={a.city}>
                  <strong>{a.city}</strong>
                  <span>{a.region}</span>
                </li>
              ))}
              <li>
                <strong>Remote</strong>
                <span>{about.remote}</span>
              </li>
            </ul>
          </Node>
        </div>
      </div>
    </Cluster>
  );
}
