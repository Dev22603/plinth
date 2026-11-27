import SunWall, { CastWords } from "../sunwall/SunWall";
import { ArrowOut } from "../Icons";
import { contactData, footerData, hero } from "../../lib/data";

export default function Hero() {
  return (
    <SunWall id="top" tone="day" mode="top" labelledBy="hero-title" className="flex flex-col min-h-[100svh] md:min-h-[max(100svh,760px)]">
      <div className="wrap flex-1 flex flex-col justify-end pt-[128px] pb-[clamp(40px,7vh,84px)]">
        <h1 id="hero-title" data-cast className="display m-0 text-[clamp(2.7rem,7.9vw,8.4rem)] max-w-[13.2ch]">
          <CastWords text={hero.headline} />
        </h1>
      </div>

      <div data-plinth className="plinth-face">
        <div className="wrap pt-[clamp(34px,4.6vh,52px)] pb-[clamp(30px,4.6vh,52px)] grid gap-y-7 gap-x-10 md:grid-cols-12 items-end">
          <p className="lede m-0 md:col-span-7">{hero.sub}</p>
          <div className="md:col-span-5 md:justify-self-end flex flex-col items-start gap-4">
            <a href={contactData.formUrl} target="_blank" rel="noopener noreferrer" className="btn-sun" data-cast-box>
              {hero.primaryCta} <ArrowOut />
            </a>
            <a href={`mailto:${footerData.email}`} className="link inline-block py-2 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-medium">
              or email {footerData.email}
            </a>
          </div>
          <ul className="md:col-span-12 list-none p-0 m-0 flex flex-wrap gap-x-10 gap-y-2 label">
            {hero.facts.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </div>
    </SunWall>
  );
}
