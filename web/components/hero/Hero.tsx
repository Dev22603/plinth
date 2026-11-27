import { blocks, contactData, hero, kinds } from "../../lib/data";
import { ArrowOut } from "../Mark";
import HeroStage from "./HeroStage";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy" data-collide>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="hero__sub">{hero.sub}</p>
          <div className="hero__actions">
            <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {hero.primaryCta}
              <ArrowOut />
            </a>
            <a className="link" href="#work">
              {hero.secondaryCta}
            </a>
          </div>
          <p className="hero__note">{hero.note}</p>
        </div>

        <HeroStage blocks={blocks} kinds={kinds} hint={hero.hint} restack={hero.restack} />
      </div>
    </section>
  );
}
