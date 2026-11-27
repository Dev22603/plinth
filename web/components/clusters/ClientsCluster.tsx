import { testimonials, type DataType } from "../../lib/data";
import { Cluster, TypeDot } from "../canvas/parts";

export default function ClientsCluster() {
  return (
    <Cluster id="clients" index={3} label="Clients">
      <div className="sec-head">
        <h2 id="clients-h" className="h2">{testimonials.title}</h2>
        <p className="lede">{testimonials.lede}</p>
      </div>
      <div className="notes">
        {testimonials.items.map((t, i) => (
          <figure key={t.id} className={`note note--${i}`}>
            <blockquote>
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption>
              <span className="note__av" aria-hidden="true">{t.initials}</span>
              <span className="note__who">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </span>
              <span className="note__about">
                <TypeDot type={t.type as DataType} />
                {t.about}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Cluster>
  );
}
