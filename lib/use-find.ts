"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/** A search that lives in the address. Back, a refresh and a shared link all bring it back, with the groups that were open and the place on the page. */
export function useFind() {
  const [find, set] = useState(""), [open, setOpen] = useState<string[]>([]), late = useRef<ReturnType<typeof setTimeout>>(undefined), now = useRef({ q: "", open: [] as string[] });
  const write = useCallback(() => { const p = new URLSearchParams(location.search), { q, open: o } = now.current; if (q.trim()) p.set("q", q.trim()); else p.delete("q"); if (o.length) p.set("all", o.join(".")); else p.delete("all"); const s = p.toString(), url = location.pathname + (s ? `?${s}` : "") + location.hash; if (url !== location.pathname + location.search + location.hash) history.replaceState(history.state, "", url); }, []);
  useEffect(() => {
    const key = () => `freeskills-place:${location.pathname}${location.search}`;
    const t = setTimeout(() => {
      const p = new URLSearchParams(location.search), q = (p.get("q") ?? "").slice(0, 80), o = (p.get("all") ?? "").split(".").filter(Boolean); if (!q && !o.length) return;
      now.current = { q, open: o }; set(q); setOpen(o);
      try { const y = Number(sessionStorage.getItem(key())); sessionStorage.removeItem(key()); if (y) setTimeout(() => scrollTo({ top: y, behavior: "instant" }), 60); } catch { /* no storage */ }
    }, 0);
    // The place is kept when somebody opens something from the list.
    const leave = (e: MouseEvent) => { if (e.target instanceof Element && e.target.closest("main a[href]") && location.search) { write(); try { sessionStorage.setItem(key(), String(scrollY)); } catch { /* no storage */ } } };
    addEventListener("click", leave, true); return () => { clearTimeout(t); clearTimeout(late.current); removeEventListener("click", leave, true); };
  }, [write]);
  const setFind = useCallback((q: string) => { now.current.q = q; set(q); clearTimeout(late.current); late.current = setTimeout(write, 200); }, [write]);
  const showAll = useCallback((g: string) => { now.current.open = [...new Set([...now.current.open, g])]; setOpen(now.current.open); write(); }, [write]);
  return { find, setFind, open, showAll };
}
