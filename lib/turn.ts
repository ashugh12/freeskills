"use client";
import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

/** The screens this person really visited on this site, in this tab. The arrows walk along it and never anywhere else. */
type Trail = { list: string[]; at: number };
const KEY = "freeskills-trail", listeners = new Set<() => void>();
let trail: Trail = { list: [], at: -1 };
const here = () => location.pathname + location.search + location.hash;
const ours = (url: string | null) => { if (!url) return false; const u = new URL(url); return u.origin === location.origin && u.pathname.startsWith(`${site.basePath}/`); };

type Entry = { url: string | null; index: number };
type Nav = EventTarget & { entries(): Entry[]; currentEntry: Entry | null };
/** Most browsers can say exactly what lies before and after this screen. */
const nav = () => (window as unknown as { navigation?: Nav }).navigation;

const load = () => { if (trail.at < 0) try { const t = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Trail | null; if (Array.isArray(t?.list) && t.list[t.at]) trail = t; } catch {} };
/** Writes down the screen we are on. After the browser's own back or forward, it looks for the nearest visit instead of adding one. */
export function note(moved = false) {
  load();
  const url = here();
  if (trail.list[trail.at] !== url) {
    const near = moved ? trail.list.map((u, i) => (u === url ? i : -1)).filter((i) => i >= 0).sort((a, b) => Math.abs(a - trail.at) - Math.abs(b - trail.at))[0] : undefined;
    trail = near !== undefined ? { ...trail, at: near } : { list: [...trail.list.slice(0, trail.at + 1), url].slice(-60), at: Math.min(trail.at + 1, 59) };
    try { sessionStorage.setItem(KEY, JSON.stringify(trail)); } catch {}
  }
  listeners.forEach((f) => f());
}
const can = (step: -1 | 1) => { const n = nav(), i = n?.currentEntry?.index; return n && i !== undefined && i >= 0 ? ours(n.entries()[i + step]?.url ?? null) : !!trail.list[trail.at + step]; };
const watch = (f: () => void) => {
  // The browser reports a new address while React may still be drawing the page. The arrows wait until it is done.
  let on = true;
  const moved = () => note(true), later = () => queueMicrotask(() => { if (on) f(); }), n = nav();
  listeners.add(f); addEventListener("popstate", moved); n?.addEventListener("currententrychange", later);
  return () => { on = false; listeners.delete(f); removeEventListener("popstate", moved); n?.removeEventListener("currententrychange", later); };
};
export const useCanBack = () => useSyncExternalStore(watch, () => can(-1), () => false);
export const useCanForward = () => useSyncExternalStore(watch, () => can(1), () => false);

/** A new screen on the same page, so that Back returns to the one before. `from` names the screen we leave, if its address does not yet. */
export const enter = (hash: string, from?: string) => {
  if (from && !location.hash) { history.replaceState(history.state, "", `#${from}`); load(); if (trail.at >= 0) trail.list[trail.at] = here(); }
  history.pushState(null, "", hash ? `#${hash}` : location.pathname); note();
};
