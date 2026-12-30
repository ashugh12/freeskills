"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { countEvent } from "@/lib/count";
import { nothing, readLooking, toSearch, type Allowed, type Looking } from "@/lib/job-filter";
import { note } from "@/lib/turn";

/** The first page of jobs comes with the page. The whole list is a separate file, read when somebody looks for something. */
export function useBoard<T>({ first, total, file, allowed, open, name }: { first: T[]; total: number; file: string; allowed: Allowed; open: (data: unknown) => T[]; name: string }) {
  const [looking, setLooking] = useState<Looking>(nothing), [all, setAll] = useState<T[] | null>(first.length >= total ? first : null), [state, setState] = useState<"" | "loading" | "failed">("");
  const asked = useRef<Promise<void> | null>(null), typing = useRef<ReturnType<typeof setTimeout>>(undefined), counted = useRef(false);
  const load = useCallback(() => {
    if (first.length >= total) return;
    asked.current ??= (async () => {
      setState("loading");
      try { const r = await fetch(file); if (!r.ok) throw new Error(String(r.status)); const list = open(await r.json()); if (!list.length) throw new Error("empty"); setAll(list); setState(""); }
      catch { asked.current = null; setState("failed"); }
    })();
  }, [file, first.length, total, open]);
  const rules = useRef(allowed);
  useEffect(() => {
    const read = () => { const l = readLooking(location.search, rules.current); setLooking(l); if (toSearch(l)) load(); };
    const t = setTimeout(read, 0); addEventListener("popstate", read);
    return () => { clearTimeout(t); clearTimeout(typing.current); removeEventListener("popstate", read); };
  }, [load]);
  /** A choice gets its own place in the history. Letters do not, or Back would take one letter at a time. */
  const change = (part: Partial<Looking>) => {
    const next = { ...looking, ...part }; if (part.field !== undefined) next.skill = "";
    setLooking(next); load();
    const go = () => { const url = location.pathname + toSearch(next); if (url === location.pathname + location.search) return; if (part.q === undefined || Object.keys(part).length > 1) { history.pushState(null, "", url); note(); } else history.replaceState(history.state, "", url); };
    clearTimeout(typing.current); if (part.q !== undefined && Object.keys(part).length === 1) typing.current = setTimeout(go, 250); else go();
    if (!counted.current) { counted.current = true; countEvent(`jobs/${name}/filtered`); }
  };
  const search = useMemo(() => toSearch(looking), [looking]);
  return { looking, change, reset: () => change({ ...nothing }), list: all ?? first, whole: all !== null, state, load, search };
}
