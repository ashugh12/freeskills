import { entry, relevance, topTen, type Entry } from "./repo-score";

type Hit = { full_name: string; description: string | null; topics?: string[]; license: { spdx_id: string } | null; stargazers_count: number };
/** An entry from a live search. `state` says how far we are with reading its files. */
export type Live = Entry & { state?: "reading" | "unread" };
export class Busy extends Error {}
const api = async (path: string, signal: AbortSignal) => {
  const r = await fetch(`https://api.github.com/${path}`, { headers: { Accept: "application/vnd.github+json" }, signal });
  if (r.status === 403 || r.status === 429) throw new Busy();
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
};
/** "  Eval  Tools " and "eval tools" are the same question. */
export const plainWord = (word: string) => word.replace(/[^\p{L}\p{N}+#.\- ]/gu, " ").replace(/\s+/g, " ").trim().toLowerCase();
const KEY = "freeskills-dial-live", DAY = 864e5, MOST = 20;
type Saved = Record<string, { at: number; list: Entry[] }>;
const saved = (): Saved => { try { const s = JSON.parse(localStorage.getItem(KEY) ?? "{}"); return s && typeof s === "object" && !Array.isArray(s) ? s : {}; } catch { return {}; } };
const keep = (word: string, list: Entry[]) => { try { const all = Object.entries({ ...saved(), [word]: { at: Date.now(), list } }).filter(([, v]) => Date.now() - v.at < DAY).sort((a, b) => b[1].at - a[1].at).slice(0, MOST); localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(all))); } catch { /* full or blocked */ } };

/** Looks a word up on GitHub from the visitor's own browser. The names come first. Then the files of ten repositories are read, three at a time,
 *  and `show` gets the list after each one. If GitHub stops answering, everything found until then stays. */
export async function live(word: string, signal: AbortSignal, show: (list: Live[]) => void): Promise<Live[]> {
  const clean = plainWord(word), terms = [clean], old = saved()[clean];
  if (old && Date.now() - old.at < DAY && Array.isArray(old.list)) { show(old.list); return old.list; }
  const found: Hit[] = (await api(`search/repositories?per_page=40&q=${encodeURIComponent(`${clean} in:name,description,topics stars:>100 archived:false`)}`, signal)).items;
  const licence = (h: Hit) => { const id = h.license?.spdx_id; return id ? (id === "NOASSERTION" ? "Own licence" : id) : null; };
  const first = found.filter((h) => h.description).map((h) => ({ h, r: relevance({ repo: h.full_name, about: h.description!, topics: h.topics ?? [], readme: "" }, terms) })).sort((a, b) => b.r - a.r || b.h.stargazers_count - a.h.stargazers_count).slice(0, 10);
  let list: Live[] = first.map(({ h, r }) => ({ repo: h.full_name, about: h.description!, stars: h.stargazers_count, licence: licence(h), relevance: r, depth: 0, structure: 0, start: "", startIs: "file", state: "reading" }));
  if (!list.length) return [];
  show(list);
  let stop = false;
  const queue = [...first], read = async () => {
    for (let x = queue.shift(); x; x = queue.shift()) {
      const h = x.h; let done: Live | null = null;
      if (!stop) try {
        const [paths, readme] = await Promise.all([
          api(`repos/${h.full_name}/git/trees/HEAD?recursive=1`, signal).then((t) => (t.tree as { path: string; type: string }[]).filter((p) => p.type === "blob").map((p) => p.path)),
          fetch(`https://raw.githubusercontent.com/${h.full_name}/HEAD/README.md`, { signal }).then((r) => (r.ok ? r.text() : "")).catch(() => ""),
        ]);
        done = entry({ repo: h.full_name, about: h.description!, topics: h.topics ?? [], stars: h.stargazers_count, licence: licence(h), paths, readme: readme.slice(0, 200_000) }, terms);
      } catch (e) { if (signal.aborted) throw e; if (e instanceof Busy) stop = true; }
      list = list.map((l) => (l.repo === h.full_name ? done ?? { ...l, state: "unread" } : l)); show(list);
    }
  };
  await Promise.all([read(), read(), read()]);
  const full = list.filter((l) => !l.state);
  if (full.length === list.length) { const ten = topTen(full); keep(clean, ten); return ten.length ? ten : list; }
  return [...topTen(full), ...list.filter((l) => l.state)];
}
