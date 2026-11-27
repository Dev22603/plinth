import { testimonials } from "../../lib/data";

export default function Testimonials() {
  const [lead, ...rest] = testimonials.items;
  return (
    <section aria-labelledby="quotes-title" className="course course--ties">
      <div className="joint" aria-hidden="true" />
      <div className="wrap py-[clamp(88px,12vw,160px)]">
        <h2 id="quotes-title" className="h2">{testimonials.heading}</h2>

        <figure className="m-0 mt-[clamp(40px,5vw,72px)] lg:w-[83%]">
          <blockquote className="m-0">
            <p className="m-0 italic text-[clamp(1.6rem,3vw,2.7rem)] leading-[1.22] tracking-[-0.01em] text-pretty">
              &ldquo;{lead.quote}&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-7 flex flex-wrap gap-x-4 gap-y-1 items-baseline">
            <span className="font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold">{lead.name}</span>
            <span className="text-[var(--ink-2)]">{lead.role}</span>
          </figcaption>
        </figure>

        <div className="mt-[clamp(56px,7vw,96px)] grid gap-y-14 md:grid-cols-12 md:gap-x-10">
          {rest.map((t, i) => (
            <figure key={t.id} className={`m-0 md:col-span-5 ${i === 1 ? "md:col-start-8 md:mt-24" : ""}`}>
              <blockquote className="m-0">
                <p className="m-0 italic text-[clamp(1.2rem,1.6vw,1.45rem)] leading-[1.42] text-pretty">&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap gap-x-4 gap-y-1 items-baseline">
                <span className="font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold">{t.name}</span>
                <span className="text-[var(--ink-2)]">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
