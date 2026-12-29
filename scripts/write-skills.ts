/** Writes our own skills into skills/, so that `npx skills add ashugh12/freeskills` finds them. With --check it only compares.
 *  The keywords go into a second file, so that an AI app opens them only when it needs them. */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { lintSkills, loadSkills } from "skill-safety-lint";
import { slugs } from "../lib/skill-list";
import { skillFile } from "../lib/skill-file";
import { installName } from "../lib/install";

const check = process.argv.includes("--check"), bad: string[] = [], want = new Map<string, string>();
for (const slug of slugs) {
  const text = skillFile(slug), at = text.indexOf("\n## Keywords\n"), end = text.indexOf("\n## ", at + 5), name = installName(slug);
  if (at < 0) { bad.push(`${slug}: has no keywords`); continue; }
  const words = text.slice(at + 1, end < 0 ? undefined : end + 1), rest = end < 0 ? "" : text.slice(end);
  want.set(`skills/${name}/SKILL.md`, `${`${text.slice(0, at)}\n## Keywords\n\nEvery word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.\n${rest}`.replace(/^name: .*$/m, `name: ${name}`).trimEnd()}\n`);
  want.set(`skills/${name}/references/keywords.md`, `${words.replace("## Keywords", "# Keywords").trimEnd()}\n`);
}
if (check) for (const [p, t] of want) { if (!existsSync(p) || readFileSync(p, "utf8") !== t) bad.push(`${p} is old. Run: npm run skills`); }
else { rmSync("skills", { recursive: true, force: true }); for (const [p, t] of want) { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, t); } }
const known = new Set([...want.keys()].map((p) => p.split("/")[1]));
if (existsSync("skills")) for (const d of readdirSync("skills")) if (d !== "README.md" && !known.has(d)) bad.push(`skills/${d} belongs to no skill`);
if (existsSync("skills")) for (const r of lintSkills(loadSkills(join(process.cwd(), "skills"))).results) for (const f of r.findings) if (f.severity !== "info") bad.push(`${r.name}: ${f.severity} ${f.ruleId} ${f.message} (${f.file}:${f.line ?? ""})`);
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`${want.size / 2} own skills are ready to install, and the safety scan found nothing`);
