"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "motion/react";
import type { NeedId, StageId, WorryId } from "../lib/data";
import { buildScope, DEFAULT_INPUT, inputToQuery, queryToInput, type Scope, type ScopeInput } from "../lib/scope";

type Ctx = {
  input: ScopeInput;
  scope: Scope;
  link: string;
  touched: boolean;
  toggleNeed: (id: NeedId) => void;
  setStage: (id: StageId) => void;
  toggleWorry: (id: WorryId) => void;
};

const ScopeCtx = createContext<Ctx | null>(null);

export function ScopeProvider({ children }: { children: React.ReactNode }) {
  const [input, setInput] = useState<ScopeInput>(DEFAULT_INPUT);
  const [base, setBase] = useState("https://plinth.agency/");
  const [touched, setTouched] = useState(false);

  // A shared draft link (?need=web,ai&start=idea) opens with those answers.
  useEffect(() => {
    const fromUrl = queryToInput(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (fromUrl) setInput(fromUrl);
    setBase(window.location.origin + window.location.pathname);
  }, []);

  const toggleNeed = useCallback((id: NeedId) => {
    setTouched(true);
    setInput((p) => ({ ...p, needs: p.needs.includes(id) ? p.needs.filter((x) => x !== id) : [...p.needs, id] }));
  }, []);
  const setStage = useCallback((id: StageId) => {
    setTouched(true);
    setInput((p) => ({ ...p, stage: id }));
  }, []);
  const toggleWorry = useCallback((id: WorryId) => {
    setTouched(true);
    setInput((p) => ({ ...p, worries: p.worries.includes(id) ? p.worries.filter((x) => x !== id) : [...p.worries, id] }));
  }, []);

  const scope = useMemo(() => buildScope(input), [input]);
  const link = `${base}${inputToQuery(input)}#draft`;

  const value = useMemo(
    () => ({ input, scope, link, touched, toggleNeed, setStage, toggleWorry }),
    [input, scope, link, touched, toggleNeed, setStage, toggleWorry],
  );
  return (
    <ScopeCtx.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ScopeCtx.Provider>
  );
}

export function useScope() {
  const c = useContext(ScopeCtx);
  if (!c) throw new Error("useScope outside ScopeProvider");
  return c;
}
