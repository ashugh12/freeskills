/** Reads GitHub for the phone book: search results, and the file list and README of a repository. Everything is kept in the temporary folder, so a second run is quick. */
import { execFile, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile), keep = join(tmpdir(), "dial"); mkdirSync(keep, { recursive: true });
export type Hit = { full_name: string; description: string | null; topics: string[]; license: { spdx_id: string; name: string } | null; stargazers_count: number; archived: boolean; fork: boolean; pushed_at: string; size: number };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const cached = async (key: string, get: () => Promise<string>) => { const f = join(keep, createHash("sha1").update(key).digest("hex")); if (existsSync(f)) return readFileSync(f, "utf8"); const v = await get(); writeFileSync(f, v); return v; };

export async function search(q: string): Promise<Hit[]> {
  const full = q.startsWith("repo:") ? q : `${q}${/stars:/.test(q) ? "" : " stars:>300"} archived:false fork:false pushed:>2024-06-01`;
  return JSON.parse(await cached(`s ${full}`, async () => {
    for (let i = 0; ; i++) try { const out = execFileSync("gh", ["api", "-X", "GET", "search/repositories", "-f", `q=${full}`, "-f", "sort=stars", "-f", "per_page=40"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1e8 }); await wait(2100); return JSON.stringify(JSON.parse(out).items.map((x: Hit) => ({ full_name: x.full_name, description: x.description, topics: x.topics, license: x.license && { spdx_id: x.license.spdx_id, name: x.license.name }, stargazers_count: x.stargazers_count, archived: x.archived, fork: x.fork, pushed_at: x.pushed_at, size: x.size }))); } catch (e) { if (/HTTP 422/.test(String((e as { stderr?: string }).stderr))) return "[]"; if (i > 4) throw e; await wait(15000); }
  }));
}
export async function look(repo: string): Promise<{ paths: string[]; readme: string } | null> {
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
