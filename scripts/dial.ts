/** Fills the phone book of /github/. Finds repositories with GitHub's search, copies only their list of files and the README, and scores them.
 *  `npm run dial`, or `npm run dial -- eval rag` for a few topics. Look through the result before you commit it. */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { articles } from "../content/dial-articles";
import { ours, skip, topics } from "../content/dial";
import { entry, recommended, relevance, topTen, type Entry, type Facts } from "../lib/repo-score";
import { look, search, type Hit } from "./dial-read";

const file = "content/dial.json", only = process.argv.slice(2);
const lists: Record<string, { named: Record<string, string[]> }> = JSON.parse(readFileSync("content/dial-lists.json", "utf8"));
const old: Record<string, Entry[]> = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).topics : {};
for (const t of topics) {
  if (only.length && !only.includes(t.id)) continue;
  const terms = [t.name, ...t.also], hits = new Map<string, Hit>(), hand = new Set<string>();
  const want = (ours[t.id] ?? "").split(" ").filter(Boolean); for (const h of want.length ? await search(want.map((r) => `repo:${r}`).join(" ")) : []) { hits.set(h.full_name, h); hand.add(h.full_name); }
  if (hand.size < want.length) console.error(`  ${t.id}: not found: ${want.filter((r) => ![...hand].some((h) => h.toLowerCase() === r.toLowerCase())).join(", ")}`);
  // What other people recommend: the curated lists, and the articles
  const votes = new Map(Object.entries(lists[t.id]?.named ?? {}).map(([r, l]) => [r, new Set(l.map((x) => x.split("/")[0]))]));
  for (const a of articles) if (a.topics.includes(t.id)) for (const r of a.repos.split(" ")) votes.set(r.toLowerCase(), (votes.get(r.toLowerCase()) ?? new Set()).add(a.by));
  const guides = (repo: string) => votes.get(repo.toLowerCase())?.size ?? 0, written = new Set(articles.filter((a) => a.topics.includes(t.id)).flatMap((a) => a.repos.toLowerCase().split(" ")));
  const named = [...votes].filter(([r, v]) => v.size > 1 || written.has(r)).sort((a, b) => b[1].size - a[1].size).slice(0, 40).map(([r]) => r).filter((r) => ![...hits.keys()].some((h) => h.toLowerCase() === r));
  for (let i = 0; i < named.length; i += 5) for (const h of await search(named.slice(i, i + 5).map((r) => `repo:${r}`).join(" "))) if (!h.archived && !skip.has(h.full_name)) hits.set(h.full_name, h);
  for (const q of t.ask) for (const h of await search(q)) if (!skip.has(h.full_name) && h.description) hits.set(h.full_name, h);
  // The README is not known yet, so the first cut uses the name, the topics and the description.
  const cut = [...hits.values()].map((h) => ({ h, r: relevance({ repo: h.full_name, about: h.description ?? "", topics: h.topics, readme: "" }, terms) })).sort((a, b) => +hand.has(b.h.full_name) - +hand.has(a.h.full_name) || b.r + 1.5 * guides(b.h.full_name) - a.r - 1.5 * guides(a.h.full_name) || b.h.stargazers_count - a.h.stargazers_count).slice(0, 44);
  const found: Entry[] = [], queue = [...cut];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let x = queue.shift(); x; x = queue.shift()) { const seen = await look(x.h.full_name); if (!seen) continue; const f: Facts = { repo: x.h.full_name, about: (x.h.description ?? "").trim(), topics: x.h.topics, stars: x.h.stargazers_count, licence: x.h.license ? (x.h.license.spdx_id === "NOASSERTION" ? "Own licence" : x.h.license.spdx_id) : null, ...seen }; const own = entry(f, terms), n = guides(f.repo), known = written.has(f.repo.toLowerCase());
    // Small projects put themselves into many lists, and old lists keep old projects. So three guides must agree, and the project must be popular and alive.
    const g = known || (n >= 3 && f.stars >= 1500 && x.h.pushed_at > "2025-06-01") ? n : 0;
    if (!hand.has(f.repo) && !known && (own.relevance < 4 && !(g >= 4 && own.relevance >= 2.5) || f.stars < 300 || x.h.pushed_at < "2024-06-01")) continue; found.push({ ...recommended(own, g), ...(hand.has(f.repo) ? { ours: true as const } : {}) }); } }));
  const place = (e: Entry) => { const i = want.findIndex((r) => r.toLowerCase() === e.repo.toLowerCase()); return i < 0 ? 99 : i; };
  old[t.id] = topTen(found.sort((a, b) => place(a) - place(b)), 0);
  console.log(`${t.name}: ${hits.size} found, ${old[t.id].length} listed`);
  writeFileSync(file, `${JSON.stringify({ on: new Date().toISOString().slice(0, 10), topics: Object.fromEntries(topics.filter((x) => old[x.id]).map((x) => [x.id, old[x.id]])) }, null, 1)}\n`);
}
