/** Fetches every outside AI skill at the exact version the site offers, and scans it with skill-safety-lint.
 *  `npm run ai-skills` compares with the saved result. `npm run ai-skills -- --write` saves a new one. */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { lintSkills, loadSkills } from "skill-safety-lint";
import { aiSkills, pins } from "../content/ai-skills";

const file = "content/ai-skills-checked.json", write = process.argv.includes("--write"), bad: string[] = [];
const git = (cwd: string, ...a: string[]) => execFileSync("git", ["-C", cwd, ...a], { stdio: ["ignore", "pipe", "pipe"], timeout: 180_000 });
/** Findings that a person read and found harmless, for the pinned version only. */
const looked: Record<string, string> = { "hallmark SL002 scripts/sloplint.mjs": "The joiner is part of a pattern that finds emoji used as icons (line 1717)." };
type Row = { files: number; scripts: number; warnings: number; path: string };
const result: Record<string, Row> = {}, work = mkdtempSync(join(tmpdir(), "ai-skills-"));
try {
  for (const [repo, { commit }] of Object.entries(pins)) {
    const dir = mkdtempSync(join(work, "r-"));
    git(dir, "init", "-q"); git(dir, "fetch", "-q", "--depth", "1", `https://github.com/${repo}.git`, commit); git(dir, "-c", "core.symlinks=false", "checkout", "-q", "FETCH_HEAD");
    const all = loadSkills(dir);
    for (const want of aiSkills.filter((s) => s.repo === repo)) {
      const found = all.filter((s) => (/^name:\s*["']?([\w-]+)/m.exec(readFileSync(join(s.root, "SKILL.md"), "utf8"))?.[1] ?? basename(s.root)) === want.name && (!want.at || s.root.slice(dir.length + 1) === want.at));
      if (found.length !== 1) { bad.push(`${repo}: ${found.length} skills are called ${want.name}`); continue; }
      const r = lintSkills(found).results[0], errors = r.findings.filter((f) => f.severity === "error" && !(`${want.name} ${f.ruleId} ${f.file}` in looked));
      for (const e of errors) bad.push(`${want.name}: ${e.ruleId} ${e.message} (${e.file})`);
      const names = found[0].files.map((f) => f.path);
      result[want.name] = { files: names.length, scripts: names.filter((f) => /\.(py|sh|js|mjs|cjs|ts|rb|ps1)$/.test(f)).length, warnings: r.findings.filter((f) => f.severity === "warning").length, path: found[0].root.slice(dir.length + 1) };
    }
  }
} finally { rmSync(work, { recursive: true, force: true }); }
if (write && !bad.length) writeFileSync(file, `${JSON.stringify({ on: new Date().toISOString().slice(0, 10), skills: result }, null, 1)}\n`);
else if (JSON.stringify(JSON.parse(readFileSync(file, "utf8")).skills) !== JSON.stringify(result)) bad.push(`${file} does not match. Look at the change, then run: npm run ai-skills -- --write`);
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`${Object.keys(result).length} AI skills from ${Object.keys(pins).length} repositories, scanned without an error`);
