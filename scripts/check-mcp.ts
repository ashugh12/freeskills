/** Uses the helper the way an AI app does, against the site in out/: every tool, every skill, and a few wrong questions. */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { recipes } from "../lib/studio/recipes";
import { serveOut } from "./serve-out";
import type { DoRow, Index, JobRow, LessonRow, PartRow, PromptBook } from "../mcp/types";

const file = <T,>(f: string) => JSON.parse(readFileSync(`out/data/${f}`, "utf8")) as T, bad: string[] = [];
async function main() {
  const { server: site, at } = await serveOut(), dir = mkdtempSync(join(tmpdir(), "try-"));
  execFileSync("tar", ["xzf", join(process.cwd(), "out/freeskills-mcp.tgz"), "-C", dir]);
  const client = new Client({ name: "check", version: "1" });
  await client.connect(new StdioClientTransport({ command: "node", args: [join(dir, "package/index.mjs")], env: { ...process.env as Record<string, string>, FREESKILLS_SITE: at } }));
  const ask = async (name: string, args: Record<string, unknown>) => { const r = await client.callTool({ name, arguments: args }); return { text: (r.content as { text: string }[]).map((c) => c.text).join("\n"), wrong: !!r.isError }; };
  const want = async (name: string, args: Record<string, unknown>, has: RegExp, wrong = false) => { const r = await ask(name, args); if (!has.test(r.text) || r.wrong !== wrong) bad.push(`${name} ${JSON.stringify(args)} gave: ${r.text.slice(0, 160)}`); if (process.env.SHOW) console.log(`\n=== ${name} ${JSON.stringify(args)} (${r.text.length})\n${r.text.slice(0, 700)}`); return r.text; };

  const { tools } = await client.listTools(), { prompts } = await client.listPrompts();
  if (tools.length !== 13 || prompts.length !== 27) bad.push(`${tools.length} tools and ${prompts.length} prompts`);
  const { skills } = file<Index>("index.json"), lessons = file<LessonRow[]>("lessons.json"), jobs = file<JobRow[]>("jobs.json");
  for (const s of skills) {
    for (const x of [s.id, s.name]) await want("get_skill", { skill: x }, new RegExp(`^# ${s.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\n`));
    await want("get_skill", { skill: s.id, part: "keywords" }, /## Keywords/); await want("get_skill", { skill: s.id }, /^# [^#]*\n## Six words first\n[^#]*\n6\. \*\*[^#]*\n## How to help/); await want("get_skill", { skill: s.id, part: "build" }, /./);
    await want("practise_words", { skill: s.id, count: 3 }, /3\. /); await want("get_lesson", { skill: s.id }, s.lessons ? /1\. / : /no short lessons/);
  }
  for (const l of lessons) await want("get_lesson", { skill: l.skill, lesson: l.id }, /On the web: /);
  { const all = await want("use_skill", {}, /ux-laws/); for (const k of file<DoRow[]>("do.json")) { if (!all.includes(k.name)) bad.push(`use_skill does not list ${k.name}`); await want("use_skill", { name: k.name }, /## Six words first\n[^#]*\n6\. \*\*/); const t = await want("use_skill", { name: k.title }, /Follow this text now/); for (const f of Object.keys(k.files)) if (f !== "SKILL.md") { if (!t.includes(f)) bad.push(`${k.name}: ${f} is not named`); await want("use_skill", { name: k.name, file: f }, /^# /); } } await want("use_skill", { name: "zzzz" }, /No skill called/); await want("use_skill", { name: "ux-laws", file: "nope" }, /has no file/); }
  await want("list_skills", {}, /agentic-engineer/); await want("list_skills", { search: "robot" }, /robotics/); await want("list_skills", { search: "zzzz" }, /Nothing matches/);
  for (const [say, id] of [["agentic engineering", "Agentic engineer"], ["Civil", "Civil engineering"], ["psychology", "Psychology"], ["RL", "RL environment engineer"], ["devops", "Cloud and DevOps engineer"], ["AI", "AI and machine learning"], ["machine learning", "AI and machine learning"], ["data", "Data engineer"], ["full stack developer", "Full stack engineer"]]) await want("get_skill", { skill: say }, new RegExp(`^# ${id}\\n`));
  await want("get_skill", { skill: "astrology" }, /no skill called "astrology"/, true);
  await want("explain_word", { word: "closure" }, /^- Closure: /); await want("explain_word", { word: "context window", skill: "agentic-engineer" }, /at once/); await want("explain_word", { word: "blorptastic" }, /not among/); await want("explain_word", { word: "!!" }, /one word/);
  await want("find_jobs", { skill: "backend" }, /roles:/); const paid = await want("find_jobs", { type: "contract", count: 25 }, /referral link/); if (!/may earn money if they are hired/.test(paid)) bad.push("a referral link is shown without saying so");
  if (jobs.some((j) => j.type !== "contract")) await want("find_jobs", { type: "internship" }, /internship/);
  await want("find_jobs", { search: "zzzz" }, /No role/);
  await want("find_prompt", {}, /opening-board[\s\S]*dolly-zoom/); await want("find_prompt", { search: "vertigo" }, /Dolly zoom/); await want("find_prompt", { search: "zzzz" }, /Nothing in the prompt library/);
  const full = await want("find_prompt", { id: "product-teaser", fill: { Name: "NOVA", colour: "red" } }, /the name "NOVA"[\s\S]*do not exist: colour/); if (/\{[a-z]/.test(full)) bad.push("a prompt still has an empty blank"); await want("find_prompt", { id: "vertigo effect", fill: { subject: "a blue teapot" } }, /with one effect: dolly zoom[\s\S]*a blue teapot[\s\S]*Output: one HTML file/); await want("find_prompt", { id: "nope" }, /No prompt called/);
  await want("build_prompt", { job: "A search box", words: ["Debounce", "dolly-zoom", "blorp"], skill: "frontend" }, /- Debounce: [\s\S]*Dolly zoom: the camera[\s\S]*no meaning for: blorp/);
  await want("build_prompt", { job: "Teach me", does: "teach", words: [] }, /one question at a time/);
  // The library as prompts and as things to read. Every text must work alone, without an open blank.
  const book = file<PromptBook>("prompts.json"), say = async (name: string, args: Record<string, string>) => { const { messages } = await client.getPrompt({ name, arguments: args }); return (messages[0].content as { text: string }).text; };
  for (const p of prompts.filter((x) => x.name.startsWith("make_"))) { const a = p.arguments![0].name, t = await say(p.name, { [a]: "Zebra crossing" }); if (!t.includes("Zebra crossing") || /\{[a-z]/.test(t)) bad.push(`prompt ${p.name} does not take ${a}`); }
  for (const e of book.effects) { const t = await say(`${e.kind}_effect`, { effect: e.id, idea: "A film about bread" }); if (/\{[a-z]/.test(t) || !t.includes(e.line) || !/Output: one HTML file/.test(t) || !t.includes("A film about bread")) bad.push(`effect prompt ${e.id} is not complete`); }
  await client.getPrompt({ name: "video_effect", arguments: { effect: "nope" } }).then(() => bad.push("a wrong effect gives a prompt"), () => {});
  const { completions } = { completions: (await client.complete({ ref: { type: "ref/prompt", name: "video_effect" }, argument: { name: "effect", value: "zoom" } })).completion.values }; if (!completions.includes("dolly-zoom")) bad.push("no suggestions for an effect");
  { const parts = file<PartRow[]>("parts.json"), ask = async (a: Record<string, unknown>) => ((await client.callTool({ name: "find_part", arguments: a })).content as { text: string }[])[0].text;
    for (const p of parts) { const c = await ask({ id: p.id }), t = await ask({ id: p.id, give: "prompt" }); if ((p.code ? !c.includes("<!doctype html>") : !c.includes("no code for this one")) || !c.includes(p.url)) bad.push(`part ${p.id}: no code`); if (/\{[a-z]/.test(t)) bad.push(`part ${p.id}: open blank`); }
    for (const [q, id] of [["date picker", "day-picker"], ["password", "password"], ["kanban", "board-screen"], ["sankey", "flow-chart"], ["command palette", "command"], ["calendar week", "week-screen"], ["loading squares", "nine-squares"]] as const) if (!(await ask({ search: q })).includes(id)) bad.push(`find_part: "${q}" does not find ${id}`);
    if (!(await ask({})).includes("## Motion: Backgrounds") || !(await ask({ id: "nope" })).includes("No part")) bad.push("find_part: the list or the mistake is wrong"); }
  const { resources } = await client.listResources(), { resourceTemplates } = await client.listResourceTemplates(), hope = 3 + 3 + recipes.length + book.effects.length + book.prompts.length + skills.length; if (resources.length !== hope || resourceTemplates.length !== 4) bad.push(`${resources.length} resources instead of ${hope}, ${resourceTemplates.length} templates`);
  for (const r of resources.filter((x) => !x.uri.startsWith("ui:"))) { const c = (await client.readResource({ uri: r.uri })).contents[0] as { text: string; mimeType?: string }; if (!c.text?.startsWith("# ") || c.text.length < 300 || c.mimeType !== "text/markdown") bad.push(`resource ${r.uri} is empty or strange`); }
  await client.readResource({ uri: "freeskills://effect/nope" }).then(() => bad.push("a wrong resource gives something"), () => {});
  await client.close(); site.close();
  if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
  console.log(`${tools.length} tools, ${prompts.length} prompts and ${resources.length} resources answer for ${skills.length} skills and ${lessons.length} lessons`);
}
main().catch((e) => { console.error(e); process.exit(1); });
