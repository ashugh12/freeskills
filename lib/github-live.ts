import { entry, relevance, topTen, type Entry } from "./repo-score";

type Hit = { full_name: string; description: string | null; topics?: string[]; license: { spdx_id: string } | null; stargazers_count: number };
export class Busy extends Error {}
const api = async (path: string) => {
  const r = await fetch(`https://api.github.com/${path}`, { headers: { Accept: "application/vnd.github+json" } });
  if (r.status === 403 || r.status === 429) throw new Busy();
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
};
/** Looks a word up on GitHub from the visitor's own browser, and scores the files of the ten best matches. */
export async function live(word: string): Promise<Entry[]> {
  const key = `dial/${word}`;
  try { const saved = sessionStorage.getItem(key); if (saved) return JSON.parse(saved); } catch { /* no storage */ }
  const clean = word.replace(/[^\p{L}\p{N}+#.\- ]/gu, " ").trim(), terms = [clean];
  const found: Hit[] = (await api(`search/repositories?per_page=40&q=${encodeURIComponent(`${clean} in:name,description,topics stars:>100 archived:false`)}`)).items;
  const best = found.filter((h) => h.description).map((h) => ({ h, r: relevance({ repo: h.full_name, about: h.description!, topics: h.topics ?? [], readme: "" }, terms) })).sort((a, b) => b.r - a.r || b.h.stargazers_count - a.h.stargazers_count).slice(0, 10);
  const list = await Promise.all(best.map(async ({ h }) => {
    const [tree, readme] = await Promise.all([
      api(`repos/${h.full_name}/git/trees/HEAD?recursive=1`).then((t) => (t.tree as { path: string; type: string }[]).filter((x) => x.type === "blob").map((x) => x.path)),
      fetch(`https://raw.githubusercontent.com/${h.full_name}/HEAD/README.md`).then((r) => (r.ok ? r.text() : "")).catch(() => ""),
    ]);
    const id = h.license?.spdx_id;
    return entry({ repo: h.full_name, about: h.description!, topics: h.topics ?? [], stars: h.stargazers_count, licence: id ? (id === "NOASSERTION" ? "Own licence" : id) : null, paths: tree, readme: readme.slice(0, 200_000) }, terms);
  }));
  const ten = topTen(list);
  try { sessionStorage.setItem(key, JSON.stringify(ten)); } catch { /* full or blocked */ }
  return ten;
}
