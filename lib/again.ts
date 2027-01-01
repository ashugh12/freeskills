"use client";
import { useSyncExternalStore } from "react";

/** The words somebody swiped to the left. They come back first, and they have a soft colour in the texts. Kept in this browser only. */
const KEY = "freeskills-again-v1", NONE: string[] = [];
const ears = new Set<() => void>();
let list: string[] | null = null;
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []; } catch { return []; } };
const read = () => (list ??= load());
const tell = () => ears.forEach((f) => f());
const other = (e: StorageEvent) => { if (e.key === KEY) { list = load(); tell(); } };
const listen = (f: () => void) => { if (!ears.size) addEventListener("storage", other); ears.add(f); return () => { ears.delete(f); if (!ears.size) removeEventListener("storage", other); }; };
export function setAgain(id: string, on: boolean) {
  const now = read(); if (now.includes(id) === on) return;
  list = on ? [...now, id] : now.filter((x) => x !== id);
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* storage is blocked */ }
  tell();
}
export const useAgain = () => useSyncExternalStore(listen, read, () => NONE);

/** One warm-up a day for each skill. */
const day = () => new Date().toDateString(), key = (slug: string) => `freeskills-recap:${slug}`;
export const markToday = (slug: string) => { try { localStorage.setItem(key(slug), day()); } catch { /* storage is blocked */ } };
export const didToday = (slug: string) => { try { return localStorage.getItem(key(slug)) === day(); } catch { return true; } };
