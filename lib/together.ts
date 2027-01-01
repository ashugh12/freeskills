/** What everybody did here together. GoatCounter already counts it, so there is no database and nothing about one person. */
export type Together = { visits?: string; courses?: string; sets?: string };
const KEY = "freeskills-together", LEAST = 10, KEEP = 30 * 60e3;
const paths = { visits: "TOTAL", courses: "course/finished", sets: "words/five" } as const;
/** Small numbers say nothing yet, so a number stays away until ten people are in it. */
const one = async (path: string) => { const r = await fetch(`https://thefreeskills.goatcounter.com/counter/${encodeURIComponent(path)}.json`); if (!r.ok) return; const n = Number(String((await r.json()).count).replace(/\D/g, "")); return n >= LEAST ? n.toLocaleString() : undefined; };
export async function together(): Promise<Together> {
  try { const s = JSON.parse(sessionStorage.getItem(KEY) ?? "null"); if (s && Date.now() - s.at < KEEP) return s.now; } catch { /* broken or blocked */ }
  const got = await Promise.all(Object.values(paths).map((p) => one(p).catch(() => undefined))), now = Object.fromEntries(Object.keys(paths).map((k, i) => [k, got[i]])) as Together;
  try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), now })); } catch { /* storage is blocked */ }
  return now;
}
