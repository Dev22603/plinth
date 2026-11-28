"use client";

import { motion } from "motion/react";
import { useScope } from "./ScopeContext";
import { sections, testimonials } from "../lib/data";
import type { NeedId, WorryId } from "../lib/data";
import { NEEDS, WORRIES } from "../lib/scope";

const T = sections.clients;

export default function Testimonials() {
  const { input } = useScope();
  const items = testimonials.items.map((t, i) => {
    const needs = t.needs as NeedId[];
    const worries = t.worries as WorryId[];
    const score = needs.filter((n) => input.needs.includes(n)).length * 2 + worries.filter((w) => input.worries.includes(w)).length;
    return { ...t, needs, worries, score, i };
  });
  // Closest to the visitor's draft first; ties keep the original order. All three share one size.
  const sorted = [...items].sort((a, b) => b.score - a.score || a.i - b.i);

  return (
    <section id="clients" className="section words" aria-labelledby="words-title">
      <div className="wrap">
        <div className="sec-head sec-head-stack">
          <h2 id="words-title" className="sec-title">{T.title}</h2>
          <p className="sec-lede">{T.lede}</p>
        </div>
        <ul className="quotes">
          {sorted.map((t) => (
            <motion.li key={t.id} layout="position" className="quote"
              transition={{ layout: { duration: 0.45, ease: [0.2, 0, 0, 1] } }}>
              <figure>
                <blockquote>
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption>
                  <span className="q-name">{t.name}</span>
                  <span className="q-role">{t.role}</span>
                </figcaption>
              </figure>
              <p className="tags q-tags">
                {t.needs.map((n) => (
                  <span key={n} className="tag" data-match={input.needs.includes(n) || undefined}>
                    {NEEDS.find((x) => x.id === n)!.label}
                  </span>
                ))}
                {t.worries.map((w) => (
                  <span key={w} className="tag" data-match={input.worries.includes(w) || undefined}>
                    {WORRIES.find((x) => x.id === w)!.title}
                  </span>
                ))}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
