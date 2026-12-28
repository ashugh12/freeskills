/** Uses the helper the way an AI app does, against the site in out/: every tool, every skill, and a few wrong questions. */
import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { AddressInfo } from "node:net";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import type { Index, JobRow, LessonRow } from "../mcp/types";

const file = <T,>(f: string) => JSON.parse(readFileSync(`out/data/${f}`, "utf8")) as T, bad: string[] = [];
async function main() {
  const site = createServer((q, r) => { const f = join("out", decodeURIComponent((q.url ?? "/").split("?")[0])); if (existsSync(f)) r.end(readFileSync(f)); else { r.statusCode = 404; r.end(); } });
  await new Promise<void>((go) => site.listen(0, "127.0.0.1", go));
  const at = `http://127.0.0.1:${(site.address() as AddressInfo).port}`, dir = mkdtempSync(join(tmpdir(), "try-"));
  execFileSync("tar", ["xzf", join(process.cwd(), "out/freeskills-mcp.tgz"), "-C", dir]);
  const client = new Client({ name: "check", version: "1" });
  await client.connect(new StdioClientTransport({ command: "node", args: [join(dir, "package/index.mjs")], env: { ...process.env as Record<string, string>, FREESKILLS_SITE: at } }));
  const ask = async (name: string, args: Record<string, unknown>) => { const r = await client.callTool({ name, arguments: args }); return { text: (r.content as { text: string }[]).map((c) => c.text).join("\n"), wrong: !!r.isError }; };
  const want = async (name: string, args: Record<string, unknown>, has: RegExp, wrong = false) => { const r = await ask(name, args); if (!has.test(r.text) || r.wrong !== wrong) bad.push(`${name} ${JSON.stringify(args)} gave: ${r.text.slice(0, 160)}`); if (process.env.SHOW) console.log(`\n=== ${name} ${JSON.stringify(args)} (${r.text.length})\n${r.text.slice(0, 700)}`); return r.text; };

  const { tools } = await client.listTools(), { prompts } = await client.listPrompts();
  if (tools.length !== 6 || prompts.length !== 2) bad.push(`${tools.length} tools and ${prompts.length} prompts`);
  const { skills } = file<Index>("index.json"), lessons = file<LessonRow[]>("lessons.json"), jobs = file<JobRow[]>("jobs.json");
  for (const s of skills) {
    for (const x of [s.id, s.name]) await want("get_skill", { skill: x }, new RegExp(`^# ${s.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\n`));
    await want("get_skill", { skill: s.id, part: "keywords" }, /## Keywords/); await want("get_skill", { skill: s.id, part: "build" }, /./);
    await want("practise_words", { skill: s.id, count: 3 }, /3\. /); await want("get_lesson", { skill: s.id }, s.lessons ? /1\. / : /no short lessons/);
  }
  for (const l of lessons) await want("get_lesson", { skill: l.skill, lesson: l.id }, /On the web: /);
  await want("list_skills", {}, /agentic-engineer/); await want("list_skills", { search: "robot" }, /robotics/); await want("list_skills", { search: "zzzz" }, /Nothing matches/);
  for (const [say, id] of [["agentic engineering", "Agentic engineer"], ["Civil", "Civil engineering"], ["psychology", "Psychology"], ["RL", "RL environment engineer"], ["devops", "Cloud and DevOps engineer"], ["AI", "AI and machine learning"], ["machine learning", "AI and machine learning"], ["data", "Data engineer"], ["full stack developer", "Full stack engineer"]]) await want("get_skill", { skill: say }, new RegExp(`^# ${id}\\n`));
  await want("get_skill", { skill: "astrology" }, /no skill called "astrology"/, true);
  await want("explain_word", { word: "closure" }, /^- Closure: /); await want("explain_word", { word: "context window", skill: "agentic-engineer" }, /at once/); await want("explain_word", { word: "blorptastic" }, /not among/); await want("explain_word", { word: "!!" }, /one word/);
  await want("find_jobs", { skill: "backend" }, /roles:/); const paid = await want("find_jobs", { type: "contract", count: 25 }, /referral link/); if (!/may earn money if they are hired/.test(paid)) bad.push("a referral link is shown without saying so");
  if (jobs.some((j) => j.type !== "contract")) await want("find_jobs", { type: "internship" }, /internship/);
  await want("find_jobs", { search: "zzzz" }, /No role/);
  await client.close(); site.close();
  if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
  console.log(`${tools.length} tools answer for ${skills.length} skills and ${lessons.length} lessons`);
}
main().catch((e) => { console.error(e); process.exit(1); });
