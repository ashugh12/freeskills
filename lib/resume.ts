import { readLastMap } from "@/lib/last-map";

/** The page somebody last finished something on. Only our own address and its heading, and only in this browser. */
export type Left = { path: string; title: string };
const KEY = "freeskills-left";
/** Pages with steps to come back to. A plan or the first page is not one. */
const good = (p: unknown): p is string => typeof p === "string" && /^(\/(hi|ja|de|fr|zh))?\/(tech|fields|roles|picks|foundations|learn|build|project)\/[\w-]+\/([\w-]+\/)*$/.test(p);
export const saveLeft = (base: string) => { const path = location.pathname.slice(base.length), title = document.querySelector("h1")?.textContent?.trim().slice(0, 80) ?? ""; if (good(path) && title) try { localStorage.setItem(KEY, JSON.stringify({ path, title })); } catch { /* storage is blocked */ } };
/** Nothing without real progress. Older visitors have ticks but no address, so theirs is worked out from the last tick. */
export function readLeft(done: string[]): Left | null {
  const real = done.filter((d) => !/^(plan|platform)\//.test(d));
  if (!real.length) return null;
  try { const l = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (good(l?.path) && typeof l.title === "string" && l.title) return l; } catch { /* broken or blocked */ }
  const skill = /^skill\/([\w-]+)\//.exec(real.at(-1)!)?.[1];
  if (skill) return { path: `/tech/${skill}/`, title: "" };
  const map = readLastMap();
  if (map && /^(tech|business|humanities|law|medicine)$/.test(map)) return { path: `/fields/${map}/`, title: "" };
  return map && /^(everyday-ai|ai-trainer|open-source|[\w-]+-engineer)$/.test(map) ? { path: `/roles/${map}/`, title: "" } : null;
}
