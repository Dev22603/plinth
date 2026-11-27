"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { SourceBundle } from "../../lib/source-types";

export type View = "page" | "source";

type Anchor = { id: string; top: number } | null;

type ViewState = {
  global: View;
  viewOf: (id: string) => View;
  setGlobal: (view: View) => void;
  setSection: (id: string, view: View) => void;
  bundle: SourceBundle | null;
  failed: boolean;
  retry: () => void;
};

const ViewContext = createContext<ViewState | null>(null);
const NAV_HEIGHT = 64;

let request: Promise<SourceBundle> | null = null;
function loadBundle() {
  request ??= fetch("/source.json").then((res) => {
    if (!res.ok) throw new Error(`source.json ${res.status}`);
    return res.json() as Promise<SourceBundle>;
  });
  request.catch(() => (request = null));
  return request;
}

/** The first section still visible under the nav, and where its top edge sits. */
function currentAnchor(): Anchor {
  const sections = document.querySelectorAll<HTMLElement>("[data-shell]");
  for (const el of sections) {
    const box = el.getBoundingClientRect();
    if (box.bottom > NAV_HEIGHT + 24) return { id: el.id, top: box.top };
  }
  return null;
}

function restore(anchor: Anchor) {
  if (!anchor) return;
  const el = document.getElementById(anchor.id);
  if (!el) return;
  const target = Math.max(anchor.top, NAV_HEIGHT);
  window.scrollBy({ top: el.getBoundingClientRect().top - target, behavior: "instant" });
}

export function ViewProvider({ children }: { children: ReactNode }) {
  const [global, setGlobalView] = useState<View>("page");
  const [local, setLocal] = useState<Record<string, View>>({});
  const [bundle, setBundle] = useState<SourceBundle | null>(null);
  const [failed, setFailed] = useState(false);
  const anchor = useRef<Anchor>(null);

  const fetchSource = useCallback(() => {
    setFailed(false);
    loadBundle().then(setBundle, () => setFailed(true));
  }, []);

  // Keep the reader's place: after the page changes height, put the section
  // they were looking at back where it was.
  useEffect(() => {
    if (!anchor.current) return;
    const saved = anchor.current;
    requestAnimationFrame(() => restore(saved));
    if (bundle) anchor.current = null;
  }, [global, local, bundle]);

  const setGlobal = useCallback(
    (view: View) => {
      anchor.current = currentAnchor();
      if (view === "source") fetchSource();
      setGlobalView(view);
      setLocal({});
    },
    [fetchSource],
  );

  const setSection = useCallback(
    (id: string, view: View) => {
      const el = document.getElementById(id);
      const top = el ? el.getBoundingClientRect().top : NAV_HEIGHT;
      anchor.current = { id, top: Math.max(top, NAV_HEIGHT) };
      if (view === "source") fetchSource();
      setLocal((prev) => ({ ...prev, [id]: view }));
    },
    [fetchSource],
  );

  const value = useMemo<ViewState>(
    () => ({
      global,
      viewOf: (id) => local[id] ?? global,
      setGlobal,
      setSection,
      bundle,
      failed,
      retry: fetchSource,
    }),
    [global, local, setGlobal, setSection, bundle, failed, fetchSource],
  );

  return <ViewContext.Provider value={value}>{children}</ViewContext.Provider>;
}

export function useView() {
  const ctx = useContext(ViewContext);
  if (!ctx) throw new Error("useView needs a <ViewProvider> above it");
  return ctx;
}
