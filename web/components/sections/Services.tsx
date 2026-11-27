import { services, servicesIntro } from "../../lib/data";

type Service = (typeof services)[number] & {
  sample?: { label: string; steps: { k: string; v: string }[] };
};

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="course course--ties">
      <div className="wrap py-[clamp(88px,12vw,168px)] grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-[120px]">
            <h2 id="services-title" className="h2">{servicesIntro.heading}</h2>
            <p className="mt-7 mb-0 max-w-[30em] text-[1.1rem] leading-[1.55]">{servicesIntro.lede}</p>
          </div>
        </header>

        <div className="lg:col-span-8">
          {(services as Service[]).map((s) => (
            <article key={s.id} className="svc py-[clamp(34px,4vw,52px)] grid gap-y-5 md:grid-cols-8 md:gap-x-8">
              <h3 className="label md:col-span-2 m-0 pt-[0.55em]">{s.label}</h3>
              <div className="md:col-span-6">
                <p className="h3 m-0 max-w-[22ch]">{s.heading}</p>
                <p className="mt-4 mb-0 max-w-[36em]">{s.body}</p>
                <ul className="svc__examples list-none p-0 mt-5 mb-0 grid gap-y-1 sm:grid-cols-2 gap-x-6 text-[0.98rem] text-[var(--ink-2)]">
                  {s.examples.map((e) => <li key={e}>{e}</li>)}
                </ul>
                {s.sample && (
                  <div className="niche mt-8 p-[clamp(20px,2.4vw,30px)]">
                    <p className="label m-0">{s.sample.label}</p>
                    <ol className="list-none p-0 mt-4 mb-0 grid gap-3">
                      {s.sample.steps.map((st) => (
                        <li key={st.k} className="grid grid-cols-[4.6rem_1fr] gap-3 items-baseline">
                          <span className="font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold text-[0.95rem]">{st.k}</span>
                          <span>{st.v}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
