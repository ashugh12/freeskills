/** Which repositories do other people recommend? Reads curated lists on GitHub for each word of the phone book, and counts in how many of them a repository stands.
 *  `npm run dial:lists` writes content/dial-lists.json. `npm run dial` uses it. */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { topics } from "../content/dial";
import { look, search } from "./dial-read";
import { relevance } from "../lib/repo-score";

const file = "content/dial-lists.json", only = process.argv.slice(2);
type Out = Record<string, { lists: string[]; named: Record<string, string[]> }>;
const all: Out = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
const LIST = /awesome|curated|resource|roadmap|collection|handbook|guide|list of|best of|learn/i, NOT = new Set(["topics", "sponsors", "features", "orgs", "marketplace", "apps", "settings", "about", "search", "collections", "user-attachments", "trending", "login", "site", "contact", "explore", "users", "stars"]);
for (const t of topics) {
  if (only.length && !only.includes(t.id)) continue;
  const terms = [t.name, ...t.also], hits = new Map<string, Awaited<ReturnType<typeof search>>[number]>(), key = t.also.find((a) => a.length > 6) ?? t.name;
  for (const q of [`awesome ${t.name} in:name,description stars:>100`, `awesome ${key} in:name,description stars:>100`, `${t.name} resources in:name,description stars:>500`, `learn ${t.name} in:name,description stars:>1000`]) for (const h of await search(q)) if (LIST.test(`${h.full_name} ${h.description}`)) hits.set(h.full_name, h);
  const lists = [...hits.values()].map((h) => ({ h, r: relevance({ repo: h.full_name, about: h.description ?? "", topics: h.topics, readme: "" }, terms) })).filter((x) => x.r >= 4.5).sort((a, b) => b.h.stargazers_count - a.h.stargazers_count).slice(0, 24);
  const named = new Map<string, Set<string>>(), used: string[] = [], queue = [...lists];
  await Promise.all(Array.from({ length: 6 }, async () => { for (let x = queue.shift(); x; x = queue.shift()) {
    const me = x.h.full_name, seen = await look(me); if (!seen) continue;
    const found = new Set([...seen.readme.matchAll(/github\.com\/([\w-]+)\/([\w.-]+?)(?:\.git)?(?=[/)#?"'\s>\]]|$)/g)].filter((m) => !NOT.has(m[1].toLowerCase())).map((m) => `${m[1]}/${m[2]}`.toLowerCase()).filter((r) => r !== me.toLowerCase() && r.split("/")[0] !== me.split("/")[0].toLowerCase()));
    // A list of thousands says nothing about a single entry, and a list of three is not a list.
    if (found.size < 8 || found.size > 1500) continue;
    used.push(me); for (const r of found) named.set(r, (named.get(r) ?? new Set()).add(me));
  } }));
  // One person with several lists counts once.
  const votes = [...named].map(([r, s]) => [r, [...new Map([...s].map((l) => [l.split("/")[0], l])).values()]] as const).filter(([, l]) => l.length > 1).sort((a, b) => b[1].length - a[1].length).slice(0, 60);
  all[t.id] = { lists: used, named: Object.fromEntries(votes.map(([r, l]) => [r, [...l]])) };
  console.log(`${t.id}: ${used.length} lists. ${votes.slice(0, 7).map(([r, l]) => `${r} ${l.length}`).join(", ")}`);
  writeFileSync(file, `${JSON.stringify(all, null, 1)}\n`);
}
