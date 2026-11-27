import "./process.css";
import type { CSSProperties } from "react";
import { processSteps } from "../../lib/data";
import InView from "../ui/InView";

export default function Process() {
  return (
    <div className="process wrap">
      <header className="process__head">
        <h2 id="process-title">How a project runs.</h2>
        <p>Five steps, always in this order. Each one ends with something in your hands.</p>
      </header>

      {/* why: an ordered list with numbers, because here the order is the
          point: nothing gets built before there is a plan you agreed to. */}
      <InView className="process__graph">
        <ol className="graph">
          {processSteps.map((step, i) => (
            <li key={step.id} className="graph__step" style={{ "--i": i } as CSSProperties}>
              <span className="graph__node" aria-hidden="true" />
              <p className="graph__n">{i + 1}</p>
              <h3>{step.name}</h3>
              <p className="graph__body">{step.body}</p>
              <p className="graph__get">
                <span>You get</span>
                {step.youGet}
              </p>
            </li>
          ))}
        </ol>
      </InView>
    </div>
  );
}
