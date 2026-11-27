import Plate from "../stack/Plate";
import { ORDER_TOP_DOWN, PartIcon } from "../stack/Stack";
import { foundation, layersIntro, services, type LayerId } from "../../lib/data";

/* The non-pinned version of the exploded view: shown on phones, tablets,
 * short screens and with prefers-reduced-motion. Hidden when the hero pins. */
export default function Layers() {
  const rows = ORDER_TOP_DOWN.map((id) => services.find((s) => s.layer === id)!);
  return (
    <section id="layers" className="section layers-static" aria-labelledby="layers-title">
      <div className="wrap layers__grid">
        <div className="layers__copy">
          <h2 id="layers-title" className="h2">{layersIntro.title}</h2>
          <p className="body-lg">{layersIntro.body}</p>
        </div>
        <div className="layers__plate">
          <Plate mode="final" />
        </div>
        <ul className="layers__list">
          {rows.map((s) => (
            <li key={s.id} className="layers__row">
              <PartIcon part={s.layer as LayerId} className="layers__icon" />
              <div>
                <h3 className="layers__name">
                  {s.layerName} <span>{s.label}</span>
                </h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
          <li className="layers__row">
            <PartIcon part="base" state="lit" className="layers__icon" />
            <div>
              <h3 className="layers__name">
                {foundation.name} <span>{foundation.label}</span>
              </h3>
              <p>{foundation.line}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
