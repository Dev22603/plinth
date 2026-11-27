import { Stack, stackBox, type PartState, type StackPartsProps } from "../stack/Stack";
import { process } from "../../lib/data";

/* Assembly instructions: each step shows the stack at that point of a project.
 * Red = built, dashed = planned but not built yet. */
const P: PartState = "phantom";
const L: PartState = "lit";
const FIGS: StackPartsProps[] = [
  { gap: 22, base: P, states: { interface: P, logic: P, ai: P, data: P } },
  { gap: 22, base: L, states: { interface: P, logic: P, ai: P, data: P } },
  { gap: 22, base: L, states: { interface: P, logic: L, ai: L, data: L }, lift: { logic: 30, interface: 30 } },
  { gap: 0, base: L, states: { interface: L, logic: L, ai: L, data: L } },
];

// every figure gets the same viewBox top so the four drawings share one scale
const TARGET_TOP = stackBox(22).y - 30;
const topExtra = (f: StackPartsProps) =>
  stackBox(f.gap ?? 0).y - Math.max(0, ...Object.values(f.lift ?? {}).map((v) => v ?? 0)) - TARGET_TOP;

export default function Process() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title" className="h2 process__title">{process.title}</h2>
        <ol className="steps">
          {process.steps.map((s, i) => (
            <li key={s.id} className="step">
              <div className="step__fig">
                <Stack {...FIGS[i]} detail={false} wordmark={false} topExtra={topExtra(FIGS[i])} pad={10} />
              </div>
              <div className="step__text">
                <span className="step__num" aria-hidden="true">{i + 1}</span>
                <h3 className="step__title">{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
