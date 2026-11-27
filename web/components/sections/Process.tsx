import type { CSSProperties } from "react";
import { processData } from "../../lib/data";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="course">
      <div className="joint" aria-hidden="true" />
      <div className="wrap pt-[clamp(88px,12vw,160px)] pb-0">
        <header className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10 items-end">
          <h2 id="process-title" className="h2 lg:col-span-7">{processData.heading}</h2>
          <p className="lg:col-span-5 m-0 text-[1.1rem] leading-[1.55] max-w-[30em]">{processData.lede}</p>
        </header>

        <ol className="stairs mt-[clamp(48px,6vw,88px)]">
          {processData.steps.map((s, i) => (
            <li key={s.id} className="step" style={{ "--k": i } as CSSProperties}>
              <p className="label m-0 tnum">Step {i + 1} of {processData.steps.length}</p>
              <h3 className="h3 mt-4">{s.name}</h3>
              <p className="mt-4 mb-0 text-[1rem] leading-[1.55]">{s.body}</p>
              <p className="mt-auto pt-6 mb-0 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold text-[0.98rem] leading-snug">
                <span className="label block mb-1.5 text-[var(--ink-2)]">You get</span>
                {s.gives}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
