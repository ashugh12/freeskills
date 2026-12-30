/** Fills the phone book of /github/. Finds repositories with GitHub's search, copies only their list of files and the README, and scores them.
 *  `npm run dial`, or `npm run dial -- eval rag` for a few topics. Look through the result before you commit it. */
import { execFile, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { promisify } from "node:util";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import { ours, skip, topics } from "../content/dial";
import { entry, relevance, topTen, type Entry, type Facts } from "../lib/repo-score";

const run = promisify(execFile), file = "content/dial.json", only = process.argv.slice(2), keep = join(tmpdir(), "dial"); mkdirSync(keep, { recursive: true });
type Hit = { full_name: string; description: string | null; topics: string[]; license: { spdx_id: string; name: string } | null; stargazers_count: number; archived: boolean; fork: boolean; pushed_at: string; size: number };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const cached = async (key: string, get: () => Promise<string>) => { const f = join(keep, createHash("sha1").update(key).digest("hex")); if (existsSync(f)) return readFileSync(f, "utf8"); const v = await get(); writeFileSync(f, v); return v; };

async function search(q: string): Promise<Hit[]> {
  const full = q.startsWith("repo:") ? q : `${q}${/stars:/.test(q) ? "" : " stars:>300"} archived:false fork:false pushed:>2024-06-01`;
  return JSON.parse(await cached(`s ${full}`, async () => {
    for (let i = 0; ; i++) try { const out = execFileSync("gh", ["api", "-X", "GET", "search/repositories", "-f", `q=${full}`, "-f", "sort=stars", "-f", "per_page=40"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1e8 }); await wait(2100); return JSON.stringify(JSON.parse(out).items.map((x: Hit) => ({ full_name: x.full_name, description: x.description, topics: x.topics, license: x.license && { spdx_id: x.license.spdx_id, name: x.license.name }, stargazers_count: x.stargazers_count, archived: x.archived, fork: x.fork, pushed_at: x.pushed_at, size: x.size }))); } catch (e) { if (i > 4) throw e; await wait(15000); }
  }));
}
async function look(repo: string): Promise<{ paths: string[]; readme: string } | null> {
  try {
    return JSON.parse(await cached(`r ${repo}`, async () => {
      const dir = join(keep, repo.replace("/", "__")), git = (...a: string[]) => run("git", ["-C", dir, ...a], { timeout: 90_000, maxBuffer: 3e8, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } });
      if (!existsSync(dir)) await run("git", ["clone", "-q", "--depth", "1", "--filter=blob:none", "--no-checkout", `https://github.com/${repo}.git`, dir], { timeout: 120_000, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } });
      const paths = (await git("ls-tree", "-r", "-z", "--name-only", "HEAD")).stdout.split("\0").filter(Boolean);
      const name = paths.find((p) => /^readme(\.(md|mdx|rst|txt))?$/i.test(p)) ?? paths.find((p) => /^(\.github|docs)\/readme\.md$/i.test(p));
      return JSON.stringify({ paths, readme: name ? (await git("show", `HEAD:${name}`)).stdout.slice(0, 200_000) : "" });
    }));
  } catch (e) { console.error(`  could not read ${repo}: ${String(e).split("\n")[0].slice(0, 120)}`); return null; }
}
const old: Record<string, Entry[]> = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).topics : {};
for (const t of topics) {
  if (only.length && !only.includes(t.id)) continue;
  const terms = [t.name, ...t.also], hits = new Map<string, Hit>(), hand = new Set<string>();
  const want = (ours[t.id] ?? "").split(" ").filter(Boolean); for (const h of want.length ? await search(want.map((r) => `repo:${r}`).join(" ")) : []) { hits.set(h.full_name, h); hand.add(h.full_name); }
  if (hand.size < want.length) console.error(`  ${t.id}: not found: ${want.filter((r) => ![...hand].some((h) => h.toLowerCase() === r.toLowerCase())).join(", ")}`);
  for (const q of t.ask) for (const h of await search(q)) if (!skip.has(h.full_name) && h.description) hits.set(h.full_name, h);
  // The README is not known yet, so the first cut uses the name, the topics and the description.
  const cut = [...hits.values()].map((h) => ({ h, r: relevance({ repo: h.full_name, about: h.description ?? "", topics: h.topics, readme: "" }, terms) })).sort((a, b) => +hand.has(b.h.full_name) - +hand.has(a.h.full_name) || b.r - a.r || b.h.stargazers_count - a.h.stargazers_count).slice(0, 26);
  const found: Entry[] = [], queue = [...cut];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let x = queue.shift(); x; x = queue.shift()) { const seen = await look(x.h.full_name); if (!seen) continue; const f: Facts = { repo: x.h.full_name, about: (x.h.description ?? "").trim(), topics: x.h.topics, stars: x.h.stargazers_count, licence: x.h.license ? (x.h.license.spdx_id === "NOASSERTION" ? "Own licence" : x.h.license.spdx_id) : null, ...seen }; found.push({ ...entry(f, terms), ...(hand.has(f.repo) ? { ours: true as const } : {}) }); } }));
  old[t.id] = topTen(found);
  console.log(`${t.name}: ${hits.size} found, ${old[t.id].length} listed`);
  writeFileSync(file, `${JSON.stringify({ on: new Date().toISOString().slice(0, 10), topics: Object.fromEntries(topics.filter((x) => old[x.id]).map((x) => [x.id, old[x.id]])) }, null, 1)}\n`);
}
