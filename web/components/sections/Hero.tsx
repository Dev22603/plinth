import "./hero.css";
import { Fragment, type CSSProperties } from "react";
import { contactData, footerData, hero } from "../../lib/data";
import HeroDiff from "./HeroDiff";

const words = (text: string) => text.split(" ").filter(Boolean);

// why: the headline arrives one word at a time, each a beat after the
//      one before. --i is the word's place in that queue (see hero.css).
const beat = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const at = hero.headline.indexOf(hero.highlight);
  const plain = words(at < 0 ? hero.headline : hero.headline.slice(0, at));
  const marked = at < 0 ? [] : words(hero.highlight);

  return (
    <div className="hero wrap">
      <div className="hero__copy">
        {/* why: data-k ties each element to its line in the diff, so hovering
            one lights up the other. No script: CSS :has() does the matching. */}
        <h1 id="top-title" className="hero__title" data-k="headline">
          {plain.map((word, i) => (
            <Fragment key={i}>
              <span className="w" style={beat(i)}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
          {marked.length > 0 && (
            <mark className="hero__mark" data-k="highlight">
              {marked.map((word, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className="w" style={beat(plain.length + i)}>
                    {word}
                  </span>
                </Fragment>
              ))}
            </mark>
          )}
        </h1>

        <p className="hero__sub" data-k="sub">
          {hero.sub}
        </p>

        <div className="hero__actions" data-k="cta">
          <a className="btn btn--primary" href={contactData.formUrl} target="_blank" rel="noopener">
            {hero.cta}
          </a>
          <a className="link hero__email" href={`mailto:${footerData.email}`}>
            or email {footerData.email}
          </a>
        </div>
      </div>

      <HeroDiff />
    </div>
  );
}
