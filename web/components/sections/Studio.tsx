import { serviceAreas, socialLinks, studio } from "../../lib/data";
import { ArrowOut } from "../Icons";

export default function Studio() {
  const linkedin = socialLinks.find((s) => s.platform === "LinkedIn");
  // Highway 2 runs north–south: Edmonton at the top, Red Deer (the studio) below.
  const north = serviceAreas.find((a) => a.city === "Edmonton")?.city ?? "Edmonton";
  const home = serviceAreas.find((a) => a.city === "Red Deer")?.city ?? "Red Deer";
  return (
    <section id="studio" aria-labelledby="studio-title" className="course course--deep">
      <div className="joint" aria-hidden="true" />
      <div className="wrap py-[clamp(88px,12vw,160px)] grid gap-y-16 lg:grid-cols-12 lg:gap-x-10 items-center">
        <div className="lg:col-span-7">
          <h2 id="studio-title" className="h2 max-w-[14ch]">{studio.heading}</h2>
          <div className="mt-8 grid gap-5 max-w-[34em] text-[1.1rem] leading-[1.6]">
            {studio.paragraphs.map((p, i) => <p key={i} className="m-0">{p}</p>)}
          </div>
          {linkedin && (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="link mt-8 inline-flex items-center gap-2 py-2 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold">
              {studio.linkedinLabel} <ArrowOut size={14} />
            </a>
          )}
        </div>

        <div className="lg:col-span-4 lg:col-start-9 flex justify-center lg:justify-start">
          <div className="grid grid-cols-[14px_1fr] gap-x-6" aria-label={`${north} and ${home}, ${studio.corridor.toLowerCase()}`} role="img">
            <span className="corridor__pin mt-1.5" />
            <div>
              <p className="m-0 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold text-[1.5rem] leading-tight">{north}</p>
              <p className="label m-0 mt-1 text-[var(--ink-2)]">Service area</p>
            </div>
            <span className="corridor__line justify-self-center h-[clamp(150px,22vw,260px)] my-3" />
            <p className="self-center m-0 label text-[var(--ink-2)] max-w-[22em]">{studio.corridor}</p>
            <span className="corridor__pin mt-1.5" />
            <div>
              <p className="m-0 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold text-[1.5rem] leading-tight">{home}</p>
              <p className="label m-0 mt-1 text-[var(--ink-2)]">The studio · service area</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
