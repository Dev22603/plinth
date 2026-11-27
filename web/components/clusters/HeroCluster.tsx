import { contactData, footerData, hero } from "../../lib/data";
import { Cluster } from "../canvas/parts";
import HeroDemo from "./HeroDemo";

export default function HeroCluster() {
  return (
    <Cluster id="system" index={0} w={1376} frame={false} label="Example system" className="cluster--hero">
      <div className="hero-head">
        <h1 id="system-h" className="h1">{hero.title}</h1>
        <div className="hero-side">
          <p className="lede">{hero.lede}</p>
          <div className="cta-row">
            <a className="btn btn--primary" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {hero.primaryCta}
              <span className="btn__sock" aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href={`mailto:${footerData.email}`}>
              {hero.secondaryCta}
            </a>
          </div>
          <p className="meta">{hero.where}</p>
        </div>
      </div>
      <HeroDemo demo={hero.demo} label={hero.demoLabel} note={hero.demoNote} />
    </Cluster>
  );
}
