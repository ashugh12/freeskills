// Fails when a module is incomplete, so mistakes never reach the site.
import { existsSync, readdirSync } from "node:fs";
import { modules } from "../content/index";

const problems: string[] = [];
const slugs = new Set<string>();
for (const m of modules) {
  const say = (text: string) => problems.push(`${m.slug}: ${text}`);
  if (slugs.has(m.slug)) say("slug is used twice");
  slugs.add(m.slug);
  if (!existsSync(`content/code/${String(m.number).padStart(2, "0")}-${m.slug}.py`)) say("code sample is missing");
  if (m.read.length < 1 || m.read.length > 2) say("needs one or two readings");
  if (m.build.done.length < 3) say("needs three finish conditions");
  if (m.quiz.length !== 3) say("needs three questions");
  for (const q of m.quiz) if (!q.options[q.answer]) say(`bad answer index in "${q.q}"`);
  for (const l of [...(m.watch ? [m.watch] : []), ...m.read]) if (new URL(l.url).protocol !== "https:") say(`not https: ${l.url}`);
}
const samples = readdirSync("content/code").filter((f) => f.endsWith(".py")).length;
if (samples !== modules.length) problems.push(`${samples} samples for ${modules.length} modules`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${modules.length} modules are complete`);
