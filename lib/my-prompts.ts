import { useSyncExternalStore } from "react";

/** Copies that somebody saved for themselves. Only in this browser. The prompt in the library never changes. */
export type Mine = { id: string; name: string; from: string; text: string; at: number };
const KEY = "freeskills-prompts", MOST = 60, none: Mine[] = [], tell = new Set<() => void>();
let raw: string | null = null, list = none;
const ok = (x: unknown): x is Mine => { const m = x as Mine; return !!m && ["id", "name", "from", "text"].every((k) => typeof m[k as "id"] === "string") && typeof m.at === "number"; };
const read = () => { let s: string | null = null; try { s = localStorage.getItem(KEY); } catch { /* blocked */ } if (s !== raw) { raw = s; try { const a = JSON.parse(s ?? "[]"); list = Array.isArray(a) ? a.filter(ok) : none; } catch { list = none; } } return list; };
const write = (l: Mine[]) => { try { localStorage.setItem(KEY, JSON.stringify(l.slice(0, MOST))); } catch { return false; } tell.forEach((f) => f()); return true; };
/** Says if it worked, because a browser can refuse. */
export const saveMine = (m: Omit<Mine, "id" | "at">) => write([{ ...m, text: m.text.slice(0, 20_000), id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, at: Date.now() }, ...read()]);
export const changeMine = (id: string, text: string) => write(read().map((m) => (m.id === id ? { ...m, text } : m)));
export const dropMine = (id: string) => write(read().filter((m) => m.id !== id));
export const putBack = (m: Mine) => write([...read(), m].sort((a, b) => b.at - a.at));
export const useMine = () => useSyncExternalStore((f) => { tell.add(f); addEventListener("storage", f); return () => { tell.delete(f); removeEventListener("storage", f); }; }, read, () => none);
