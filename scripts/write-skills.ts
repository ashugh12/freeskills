/** Writes our own skills into skills/, so that `npx skills add ashugh12/freeskills` finds them. With --check it only compares.
 *  An AI app reads SKILL.md each time, so it only holds the way to teach and the path. The rest waits in references/. */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { lintSkills, loadSkills } from "skill-safety-lint";
import { installName } from "../lib/install";
import { firstTitle } from "../lib/first-words";
import { doSkills } from "../lib/do-skills";
import { skillFile } from "../lib/skill-file";
import { ownSkills, slugs } from "../lib/skill-list";

const MOST = 1050; // words in one SKILL.md
type Part = { file: string; when: string };
/** Where a section goes. No answer means that it stays in SKILL.md. */
function place(title: string, slug: string): Part | undefined {
  if (title === "Keywords") return { file: "keywords", when: "Before you explain a term, or to practise words. Every word has a short meaning" };
  if (title === "The map") return { file: "map", when: "Before each stop: what it is, the task, the common mistake and the sources" };
  if (["What to read in the documentation", "Free videos", "Tools"].includes(title)) return { file: "reading", when: "When they need a page, a video or a tool for one topic" };
  if (title === "Interview questions") return { file: "interview", when: "When they prepare for an interview. Questions, good answers and what to ask next" };
  if (["Building something", "Small projects first", "Open source to add to"].includes(title) || title.startsWith("First project")) return { file: "build", when: "When they want to make something, step by step" };
  if (slug === "humanities" && !["How to help", firstTitle].includes(title)) return { file: title.toLowerCase().replace(/[^a-z]+/g, "-"), when: title === "Be fluent with AI" ? "First, for everybody: how to use AI and still think" : `When the subject is ${title.toLowerCase()}` };
  if (slug.startsWith("hu-") && !["How to help", firstTitle, "Six ideas", "Where to start"].includes(title) && !title.startsWith("Practice")) return { file: "lessons", when: "For one lesson at a time, with a prompt they can use" };
}
const check = process.argv.includes("--check"), bad: string[] = [], want = new Map<string, string>(), sizes: number[] = [];
for (const slug of slugs) {
  const name = installName(slug), dir = `skills/${name}`, [head, ...sections] = skillFile(slug).trimEnd().split(/\n(?=## )/);
  const stay: string[] = [], away = new Map<string, { when: string; text: string[] }>();
  for (const s of sections) {
    const title = s.slice(3, s.indexOf("\n")), p = place(title, slug);
    if (!p) { stay.push(s.trimEnd()); continue; }
    const f = away.get(p.file) ?? { when: p.when, text: [] }; f.text.push(s.trimEnd()); away.set(p.file, f);
    // The stops of a map stay visible as a short list.
    if (title === "The map") stay.push(`## The map, in short\n\n${s.split("\n").flatMap((l) => (l.startsWith("### ") ? [`\n${l.slice(4)}`] : l.startsWith("- ") ? [`- ${/^- (.*?[.?!])(?:\s|$)/.exec(l)?.[1] ?? l.slice(2)}`] : [])).join("\n").trim()}`);
  }
  if (!away.has("keywords")) bad.push(`${slug}: has no keywords`);
  const list = `## Open a file only when you need it\n\n${[...away].map(([f, x]) => `- [references/${f}.md](references/${f}.md): ${x.when}.`).join("\n")}`;
  const main = `${[head.trimEnd(), stay[0], stay[1], list, ...stay.slice(2)].join("\n\n")}\n`.replace(/^name: .*$/m, `name: ${name}`).replace("Use the keywords below in the right place", "Use the words from references/keywords.md in the right place").replace("the exact page listed below", "the exact page named in this skill").replace("the sources listed below first", "the sources named in this skill first");
  const count = main.split(/\s+/).length; sizes.push(count);
  if (count > MOST) bad.push(`${name}: SKILL.md has ${count} words. Move a part into references/`);
  want.set(`${dir}/SKILL.md`, main);
  for (const [f, x] of away) want.set(`${dir}/references/${f}.md`, `# ${head.match(/^# (.*)$/m)![1]}: ${f.replace(/-/g, " ")}\n\n${x.text.join("\n\n")}\n`);
  // Shrinking must not lose anything: each line of the whole text is in one of the files.
  const have = new Set([...want].filter(([p]) => p.startsWith(`${dir}/`)).flatMap(([, t]) => t.split("\n")));
  for (const l of sections.join("\n").split("\n")) if (l.trim() && !have.has(l) && !/^\d\. (Use the keywords|Send them)/.test(l)) bad.push(`${name}: lost the line ${l.slice(0, 80)}`);
}
for (const k of doSkills()) { const n = k.files["SKILL.md"].split(/\s+/).length; if (n > MOST) bad.push(`${k.name}: SKILL.md has ${n} words`); for (const [f, t] of Object.entries(k.files)) want.set(`skills/${k.name}/${f}`, t); }
if (check) for (const [p, t] of want) { if (!existsSync(p) || readFileSync(p, "utf8") !== t) bad.push(`${p} is old. Run: npm run skills`); }
else { rmSync("skills", { recursive: true, force: true }); for (const [p, t] of want) { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, t); } }
if (existsSync("skills")) {
  for (const f of readdirSync("skills", { recursive: true, encoding: "utf8" })) { const p = join("skills", f).replace(/\\/g, "/"); if (p.endsWith(".md") && !want.has(p)) bad.push(`${p} belongs to no skill. Run: npm run skills`); }
  for (const r of lintSkills(loadSkills(join(process.cwd(), "skills"))).results) for (const f of r.findings) if (f.severity !== "info") bad.push(`${r.name}: ${f.severity} ${f.ruleId} ${f.message} (${f.file}:${f.line ?? ""})`);
}
if (bad.length) { console.error(bad.slice(0, 30).join("\n")); process.exit(1); }
console.log(`${slugs.length + ownSkills.length} own skills are ready to install, ${Math.round(sizes.reduce((a, b) => a + b) / sizes.length)} words on average and ${Math.max(...sizes)} at most, and the safety scan found nothing`);
