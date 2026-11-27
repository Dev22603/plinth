"use client";

import { useSyncExternalStore } from "react";

// One tiny shared state for the whole "device": the hero dial and AI switch
// light the matching module LEDs further down the page.
export type DialId = "flutter" | "full-stack" | "data";
export type InstrumentState = { service: DialId; ai: boolean; booted: boolean };

const SERVER: InstrumentState = { service: "full-stack", ai: false, booted: false };
let state: InstrumentState = SERVER;
const listeners = new Set<() => void>();

export const instrument = {
  get: () => state,
  set(patch: Partial<InstrumentState>) {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

export function useInstrument() {
  return useSyncExternalStore(instrument.subscribe, instrument.get, () => SERVER);
}
