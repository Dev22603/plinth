"use client";

import type { View } from "./ViewProvider";

type Props = {
  value: View;
  onChange: (view: View) => void;
  label: string;
  className?: string;
};

const OPTIONS: { view: View; text: string }[] = [
  { view: "page", text: "Page" },
  { view: "source", text: "Source" },
];

export default function ViewSwitch({ value, onChange, label, className = "" }: Props) {
  return (
    <div className={`vswitch ${className}`} role="group" aria-label={label} data-value={value}>
      {OPTIONS.map(({ view, text }) => (
        <button
          key={view}
          type="button"
          className="vswitch__opt"
          aria-pressed={value === view}
          onClick={() => onChange(view)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
