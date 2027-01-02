import { completable, McpServer, ResourceTemplate } from "@modelcontextprotocol/server";
import { z } from "zod";
import { effects as words } from "../content/effects";
import { prompts as ready } from "../content/prompts";
import { buildPrompt, jobs as doing, MOST, type JobId } from "../lib/prompt-build";
import { films } from "./film";
import { ownSkills } from "../lib/own-skills";
import type { DoRow, Index, JobRow, LessonRow, PartRow, PromptBook, SkillRow, WordRow } from "./types";

/** FreeSkills inside an AI app. It only reads public files from the site: no login, no keys, and nothing about the person is sent. */
const HOUR = 3_600_000;
type Kept = { at: number; body: string };

export function freeskills(site: string, version: string) {
  const kept = new Map<string, Kept>(), made = new Map<string, { from: string; data: unknown }>();
  // Only finished texts are kept. An unfinished one must never be shared, because an online server may not wait for the request of somebody else.
  const read = async (path: string) => {
    const old = kept.get(path); if (old && Date.now() - old.at < HOUR) return old.body;
    try {
      const r = await fetch(`${site}${path}`, { signal: AbortSignal.timeout(20_000) }); if (!r.ok) throw new Error(`${path} answered ${r.status}`);
      const body = await r.text(); kept.set(path, { at: Date.now(), body }); return body;
    } catch (e) {
      if (old) { kept.set(path, { at: Date.now() - HOUR + 60_000, body: old.body }); return old.body; }
      throw new Error(`FreeSkills could not be reached (${e instanceof Error ? e.message : e}). Try again, or open ${site}/`);
    }
  };
  const json = async <T,>(path: string): Promise<T> => { const from = await read(path), old = made.get(path); if (old?.from === from) return old.data as T; const data = JSON.parse(from) as T; made.set(path, { from, data }); return data; };

  const flat = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}+#]+/gu, " ").trim();
  const all = async () => (await json<Index>("/data/index.json")).skills;
  /** Finds a skill by its id, its name or a part of the name. */
  const pick = async (ask: string): Promise<SkillRow> => {
    const list = await all(), q = flat(ask), by = (f: (s: SkillRow) => boolean) => list.filter(f), words = q.split(" ").filter((w) => !["engineer", "engineering", "developer", "learn", "and"].includes(w));
    const found = by((s) => flat(s.id) === q || flat(s.name) === q || flat(s.id) === `hu ${q}`)[0] ?? by((s) => flat(s.name).startsWith(q) || flat(s.id).startsWith(q))[0] ?? (words.length ? by((s) => words.every((w) => ` ${flat(`${s.id} ${s.name}`)}`.includes(` ${w}`)))[0] : undefined);
    if (!found) throw new Error(`FreeSkills has no skill called "${ask}". It has: ${list.map((s) => `${s.name} (${s.id})`).join(", ")}.`);
    return found;
  };
  const say = (text: string) => ({ content: [{ type: "text" as const, text }] });
  const safe = <A,>(work: (a: A) => Promise<string>) => async (a: A) => { try { return say(await work(a)); } catch (e) { return { ...say(e instanceof Error ? e.message : String(e)), isError: true }; } };
  const hints = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
  const skillArg = z.string().max(80).describe("Skill id or name, such as agentic-engineer, backend, civil or psychology");

  const list = async ({ search }: { search?: string }) => {
    const q = search ? flat(search) : "", hit = (await all()).filter((s) => !q || q.split(" ").some((w) => flat(`${s.id} ${s.name} ${s.line} ${s.group}`).includes(w)));
    if (!hit.length) return `Nothing matches "${search}". Call list_skills without a search to see all of them.`;
    const groups = [...new Set(hit.map((s) => s.group))];
    return groups.map((g) => `## ${g}\n${hit.filter((s) => s.group === g).map((s) => `- ${s.name} (id: ${s.id}): ${s.line} ${s.words} keywords${s.lessons ? `, ${s.lessons} short lessons` : ""}. ${s.url}`).join("\n")}`).join("\n\n");
  };
  const long = ["Keywords", "Building something"];
  const get = async ({ skill, part }: { skill: string; part: "path" | "keywords" | "build" | "all" }) => {
    const s = await pick(skill), md = (await read(`/skills/${s.id}.md`)).replace(/^---[\s\S]*?---\s*/, "");
    if (part === "all") return md;
    const [head, ...rest] = md.split(/\n(?=## )/), named = (names: string[]) => rest.filter((x) => names.some((n) => x.startsWith(`## ${n}`)));
    if (part === "keywords") return [`# ${s.name}`, ...named(["Six words first", "Keywords"]), `On the web: ${s.url}`].join("\n\n");
    if (part === "build") { const b = named(["Building something", "First project", "Open source to add to"]); return b.length ? [`# ${s.name}`, ...b, `On the web: ${s.url}`].join("\n\n") : `${s.name} has no project steps yet. Use part "path" and suggest a small first project yourself.`; }
    const left = rest.filter((x) => long.some((n) => x.startsWith(`## ${n}`))).map((x) => x.startsWith("## Keywords") ? 'part "keywords" has the words' : 'part "build" has the project, step by step');
    return [head, ...rest.filter((x) => !long.some((n) => x.startsWith(`## ${n}`))), `More: ${[...left, ...(s.lessons ? ["get_lesson has the short lessons"] : [])].join("; ")}.`].join("\n\n");
  };
  const explain = async ({ word, skill }: { word: string; skill?: string }) => {
    const [rows, skills] = await Promise.all([json<WordRow[]>("/data/words.json"), all()]), only = skill ? (await pick(skill)).id : null, q = flat(word), name = (id: string) => skills.find((s) => s.id === id)?.name ?? id;
    if (!q) return "Give one word to look up.";
    const mine = rows.filter((r) => !only || r[0] === only), exact = mine.filter((r) => flat(r[1]) === q), hit = exact.length ? exact : mine.filter((r) => ` ${flat(r[1])} `.includes(` ${q} `)), near = hit.length ? hit : mine.filter((r) => flat(r[1]).includes(q));
    const same = new Map<string, { w: string; m: string; at: string[]; ask: boolean }>();
    for (const [s, w, m, , ask] of near) { const k = `${flat(w)}|${m}`, x = same.get(k) ?? { w, m, at: [], ask: false }; x.at.push(name(s)); x.ask ||= ask === 1; same.set(k, x); }
    if (!same.size) return `"${word}" is not among the FreeSkills keywords${only ? ` for ${name(only)}` : ""}. Explain it from what you know, and say that it is not from FreeSkills.`;
    return [...same.values()].slice(0, 12).map((x) => `- ${x.w}: ${x.m}${x.ask ? " Often asked in interviews." : ""} (${x.at.slice(0, 4).join(", ")}${x.at.length > 4 ? " and others" : ""})`).join("\n");
  };
  const practise = async ({ skill, count, interview }: { skill: string; count: number; interview: boolean }) => {
    const s = await pick(skill), mine = (await json<WordRow[]>("/data/words.json")).filter((r) => r[0] === s.id), pool = interview ? mine.filter((r) => r[4]) : mine;
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return `Ask about these ${s.name} words one at a time. Let the person explain first, in their own words. Then compare with the meaning, say what was right and what was missing, and go on.\n\n${pool.slice(0, count).map((r, i) => `${i + 1}. ${r[1]}: ${r[2]}`).join("\n")}`;
  };
  const lesson = async ({ skill, lesson: ask }: { skill: string; lesson?: string }) => {
    const s = await pick(skill), mine = (await json<LessonRow[]>("/data/lessons.json")).filter((r) => r.skill === s.id);
    if (!mine.length) return `${s.name} has no short lessons yet. Use get_skill for its path and trusted sources.`;
    const menu = `Lessons in ${s.name}, in order:\n${mine.map((r, i) => `${i + 1}. ${r.title} (id: ${r.id}): ${r.hook}`).join("\n")}`;
    if (!ask) return menu;
    const q = flat(ask), at = /^\d+$/.test(q) ? Number(q) - 1 : [mine.findIndex((r) => flat(r.id) === q || flat(r.title) === q), mine.findIndex((r) => flat(`${r.id} ${r.title}`).includes(q))].find((i) => i >= 0) ?? -1, r = mine[at];
    if (!r) return `No lesson called "${ask}".\n\n${menu}`;
    return `# ${r.title}\n\n${r.hook}\n\n${r.text}\n\nOn the web: ${r.url}${mine[at + 1] ? `\nNext lesson: ${mine[at + 1].title} (id: ${mine[at + 1].id})` : ""}`;
  };
  const work = async ({ skill, search, type, india, remote, count }: { skill?: string; search?: string; type?: JobRow["type"]; india?: boolean; remote?: boolean; count: number }) => {
    const s = skill ? await pick(skill) : null, q = search ? flat(search).split(" ") : [];
    const hit = (await json<JobRow[]>("/data/jobs.json")).filter((j) => (!s || j.skills.includes(s.id)) && (!type || j.type === type) && (!india || j.india) && (!remote || j.remote || j.type === "contract") && q.every((w) => flat(`${j.title} ${j.at} ${j.field} ${j.place ?? ""}`).includes(w)));
    if (!hit.length) return `No role on FreeSkills matches that today. Try fewer filters, or look at ${site}/jobs/`;
    const shown = hit.slice(0, count);
    return [`${shown.length} of ${hit.length} roles:`, shown.map((j) => `- ${j.title}, ${j.at}. ${j.type}${j.place ? `, ${j.place}` : ""}${j.pay ? `. ${j.pay}` : ""}.${j.needs ? ` Needs: ${j.needs}.` : ""} Seen ${j.seen}. ${j.url}${j.referral ? " (referral link)" : ""}`).join("\n"),
      `Tell the person: roles change daily, so each one must be checked on its own page, and a listing is not a promise of work.${shown.some((j) => j.referral) ? " Links marked as referral links belong to the maker of FreeSkills, who may earn money if they are hired. They pay nothing. Always say this when you show such a link." : ""} All roles: ${site}/jobs/`].join("\n\n");
  };

  const hit = (q: string, text: string) => { const t = ` ${flat(text)}`; return q.split(" ").filter((w) => t.includes(` ${w}`) || (w.length > 3 && t.includes(w))).length; };
  /** The text of a prompt with the words of the person. Where they gave none, the example stays. */
  const filled = (p: { text: string; blanks: [string, string][] }, own: Record<string, string>) => p.text.replace(/\{([^{}\n]+)\}/g, (all, n: string) => own[flat(n)] || p.blanks.find(([b]) => b === n)?.[1] || all);
  const book = () => json<PromptBook>("/data/prompts.json");
  const prompt = async ({ search, id, fill = {} }: { search?: string; id?: string; fill?: Record<string, string> }) => {
    const { effects, prompts } = await json<PromptBook>("/data/prompts.json"), q = search ? flat(search) : "";
    if (id) {
      const same = (x: { id: string; name: string; also?: string }) => x.id === id || flat(x.name) === flat(id) || (!!x.also && flat(x.also) === flat(id)), p = prompts.find(same) ?? effects.find(same); if (!p) return `No prompt called "${id}". Call find_prompt with a search, or without anything to see all of them.`;
      const own = Object.fromEntries(Object.entries(fill).map(([k, v]) => [flat(k), v.trim()])), wrong = Object.keys(fill).filter((k) => !p.blanks.some(([n]) => flat(n) === flat(k)));
      const left = p.blanks.filter(([n]) => !own[flat(n)]);
      return `# ${p.name}\n\n${filled(p, own)}\n\n---\n${left.length ? `Still an example, so ask the person: ${left.map(([n, e]) => `${n} (now "${e}")`).join("; ")}.` : "Every blank is filled."}${wrong.length ? ` These blanks do not exist: ${wrong.join(", ")}.` : ""}\nSee it move: ${p.url}`;
    }
    const rank = <T extends { name: string }>(l: T[], text: (x: T) => string) => (q ? l.map((x) => ({ x, n: hit(q, x.name) * 2 + hit(q, text(x)) })).filter((r) => r.n > 0).sort((a, b) => b.n - a.n).map((r) => r.x) : l);
    const ps = rank(prompts, (p) => `${p.line} ${p.kind} ${p.uses.join(" ")}`).slice(0, q ? 5 : 40), es = rank(effects, (e) => `${e.also ?? ""} ${e.means} ${e.use} ${e.kind}`).slice(0, q ? 8 : 60);
    if (!ps.length && !es.length) return `Nothing in the prompt library matches "${search}". Use build_prompt with FreeSkills keywords instead.`;
    return [ps.length && `## Finished prompts\n${ps.map((p) => `- ${p.name} (id: ${p.id}, ${p.kind}): ${p.line} ${p.url}`).join("\n")}`, es.length && `## Effects. Each is a whole prompt too, or a word for build_prompt\n${es.map((e) => `- ${e.name} (id: ${e.id}, ${e.kind}): ${e.means} ${q ? `Good for: ${e.use}. ` : ""}${e.url}`).join("\n")}`].filter(Boolean).join("\n\n");
  };
  const kinds = { ux: "UX", motion: "Motion", idea: "Prompt only" };
  const parts = async ({ search, id, give, kind, fill = {} }: { search?: string; id?: string; give: "code" | "prompt"; kind?: PartRow["kind"]; fill?: Record<string, string> }) => {
    const every = await json<PartRow[]>("/data/parts.json"), rows = every.filter((p) => !kind || p.kind === kind);
    if (id) {
      const q = flat(id), also = (x: PartRow) => (x.also ?? "").split(", ").some((n) => flat(n) === q), p = rows.find((x) => x.id === id) ?? rows.find((x) => flat(x.name) === q) ?? rows.find((x) => also(x) && (give === "prompt" || x.code)) ?? rows.find(also); if (!p) return `No part called "${id}". Call find_part with a search, or without anything to see the groups.`;
      if (give === "code" && p.code) return `# ${p.name}\n\nA whole page that runs alone. For a project, move the styles and the part into its own framework and keep the names for screen readers.\n\n\`\`\`html\n${p.code}\`\`\`\n\nTry it, or copy it for Figma: ${p.url}`;
      return `# ${p.name}\n\n${give === "code" ? "FreeSkills has no code for this one. Build it from this prompt:\n\n" : ""}${filled(p, Object.fromEntries(Object.entries(fill).map(([k, v]) => [flat(k), v.trim()])))}\n\n---\nBlanks: ${p.blanks.map(([n]) => n).join("; ")}.\nTry it: ${p.url}`;
    }
    const q = search ? flat(search).split(" ").filter((w) => w.length > 2 || flat(search).length < 4).join(" ") : "";
    if (!q) return [...new Set(rows.map((p) => `${kinds[p.kind]}: ${p.group}`))].map((g) => `## ${g}\n${rows.filter((p) => `${kinds[p.kind]}: ${p.group}` === g).map((p) => `${p.name} (${p.id})`).join(", ")}`).join("\n\n");
    const found = rows.map((p) => ({ p, n: hit(q, `${p.name} ${p.id} ${p.also ?? ""}`) * 3 + hit(q, `${p.line} ${p.use}`) * 2 + hit(q, `${p.group} ${p.does}`) })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 10);
    return found.length ? `${found.map(({ p }) => `- ${p.name} (id: ${p.id}, ${p.kind}): ${p.line} Good for: ${p.use}. ${p.url}`).join("\n")}\n\nCall find_part again with an id for the code or the prompt.` : `Nothing matches "${search}". Call find_part without a search to see all groups.`;
  };
  const compose = async ({ job, does, words, about, skill, limits = [], check = [] }: { job: string; does: JobId; words: string[]; about?: string; skill?: string; limits?: string[]; check?: string[] }) => {
    const [{ effects }, rows, s] = await Promise.all([json<PromptBook>("/data/prompts.json"), json<WordRow[]>("/data/words.json"), skill ? pick(skill) : null]), missing: string[] = [];
    const found = [...new Set(words.map((w) => w.trim()).filter(Boolean))].flatMap((w) => { const q = flat(w), e = effects.find((x) => x.id === w || flat(x.name) === q || (!!x.also && flat(x.also) === q)); const r = !s && e ? undefined : rows.find((x) => flat(x[1]) === q && (!s || x[0] === s.id)) ?? rows.find((x) => flat(x[1]) === q); if (e && !(s && r)) return [{ name: e.name, line: e.line }]; if (r) return [{ name: r[1], line: r[2] }]; missing.push(w); return []; });
    return `${buildPrompt(does, { role: s?.name, job, about, words: found, limits, check })}${missing.length ? `\n\n---\nFreeSkills has no meaning for: ${missing.join(", ")}. They are not in the prompt. Try find_prompt or explain_word.` : ""}`;
  };

  /** Skills that do a job. The whole text comes from the site, so a new one needs no update. */
  const use = async ({ name: n, file }: { name?: string; file?: string }) => {
    const every = await json<DoRow[]>("/data/do.json"), menu = every.map((k) => `- ${k.title} (name: ${k.name}): ${k.line} Say, for example: "${k.ask}"`).join("\n");
    if (!n) return `Skills that do a job:\n${menu}\n\nCall use_skill with a name, then follow the text it gives you.`;
    const q = flat(n), k = every.find((x) => x.name === n || flat(x.name) === q || flat(x.title) === q) ?? every.find((x) => flat(`${x.name} ${x.title}`).includes(q)); if (!k) return `No skill called "${n}".\n\n${menu}`;
    const more = Object.keys(k.files).filter((f) => f !== "SKILL.md");
    if (file) { const f = more.find((x) => x === file || x.replace(/^references\/|\.md$/g, "") === file.replace(/^references\/|\.md$/g, "")); return f ? k.files[f] : `${k.title} has no file "${file}". It has: ${more.join(", ")}.`; }
    return `${k.files["SKILL.md"].replace(/^---[\s\S]*?---\n+/, "")}\n---\nFollow this text now, for what the person asked. If they only asked what it is about, explain its six words first. To open one of its files, call use_skill with name "${k.name}" and the file: ${more.join(", ")}. On the web, with pictures: ${k.page}`;
  };

  return () => {
    const server = new McpServer({ name: "freeskills", title: "FreeSkills", version, websiteUrl: `${site}/` }, { instructions: "FreeSkills has free learning paths for tech, engineering and the humanities: keywords in plain words, trusted free sources in order, short lessons, projects and open roles. When somebody wants to learn a skill, or asks what a skill is about, call get_skill first. Its keywords come first: show its six words in bold and explain them before anything else. Then follow its 'How to help' part: ask what they know, go one idea at a time, and let them do the work. Give the links it returns, and never invent one. When somebody wants a job done, such as checking a screen, getting an app ready for users, testing an AI or practising for an interview, call use_skill and follow what it returns. When somebody wants to make a video or a web page, or describes a movement without knowing its name, use find_prompt: it returns a whole prompt for one effect or one piece. When they build a screen or a page, look in find_part first: it has tested parts with code. When they want the finished video itself, call plan_video and then make_video." });
    server.registerTool("list_skills", { title: "List skills", description: "All skills and subjects on FreeSkills, with ids. Use it when somebody asks what they can learn, or to find the right id.", inputSchema: z.object({ search: z.string().max(80).optional().describe("A word to filter by, such as robot or language") }), annotations: hints }, safe(list));
    server.registerTool("get_skill", { title: "Open a skill", description: "The learning path of one skill. It opens with six key words to explain first, then how to teach it, free sources in order with days, and daily practice. Other parts: its keywords, or its project steps. Use it when somebody wants to learn a skill or plan their study.", inputSchema: z.object({ skill: skillArg, part: z.enum(["path", "keywords", "build", "all"]).default("path").describe("path is the best start. all is long.") }), annotations: hints }, safe(get));
    server.registerTool("use_skill", { title: "Use a skill", description: "Skills that do a job, and not only teach: check or design a screen with UX laws, make an app production ready, put titles and effects on a talking video, practise interview basics, test an AI, read a GitHub repo, pick a colour theme, find ideas for posts. Call it when the person asks for one of these jobs. It returns instructions for you to follow. Without a name it lists them all. With a file it opens one reference of that skill.", inputSchema: z.object({ name: z.string().max(60).optional().describe(`One of: ${ownSkills.join(", ")}`), file: z.string().max(80).optional().describe("A reference file that the skill names") }), annotations: hints }, safe(use));
    server.registerTool("explain_word", { title: "Explain a word", description: "The plain meaning of a technical or academic word, from over 3,000 FreeSkills keywords, and the skills that use it.", inputSchema: z.object({ word: z.string().max(80), skill: skillArg.optional() }), annotations: hints }, safe(explain));
    server.registerTool("practise_words", { title: "Practise keywords", description: "Picks random keywords of a skill, with meanings, to quiz the person or prepare for an interview.", inputSchema: z.object({ skill: skillArg, count: z.number().int().min(1).max(20).default(5), interview: z.boolean().default(false).describe("Only words often asked in interviews") }), annotations: { ...hints, idempotentHint: false } }, safe(practise));
    server.registerTool("get_lesson", { title: "Open a lesson", description: "One short lesson of a skill, with a common mistake, something to try and the source. Without a lesson it lists all of them in order.", inputSchema: z.object({ skill: skillArg, lesson: z.string().max(120).optional().describe("Lesson id, title or number") }), annotations: hints }, safe(lesson));
    server.registerTool("find_jobs", { title: "Find roles", description: "Open roles listed on FreeSkills: paid AI training contracts, full-time jobs and internships, with links. Some contract links are referral links and are marked.", inputSchema: z.object({ skill: skillArg.optional(), search: z.string().max(80).optional().describe("Words in the title, company or place"), type: z.enum(["contract", "full-time", "internship"]).optional(), india: z.boolean().optional().describe("Only roles that name India"), remote: z.boolean().optional(), count: z.number().int().min(1).max(25).default(8) }), annotations: hints }, safe(work));
    server.registerTool("find_prompt", { title: "Find a prompt", description: "The FreeSkills prompt library for videos and websites made with code: finished prompts for whole pieces, and effects such as dolly zoom or split-flap text, each with a film on the web. With an id it returns the whole prompt for that piece or that one effect, with the blanks filled. The prompt works alone.", inputSchema: z.object({ search: z.string().max(80).optional().describe("What it should show or do, such as chart, zoom or product teaser"), id: z.string().max(60).optional().describe("Id of a finished prompt or an effect, to get its text"), fill: z.record(z.string().max(60), z.string().max(400)).optional().describe("Values for its blanks, by name") }), annotations: hints }, safe(prompt));
    server.registerTool("find_part", { title: "Find a design part", description: "The FreeSkills UX library and motion library: over 340 parts for apps and websites, such as buttons, forms, cards, tables, charts, chat boxes, checkouts, moving words and backgrounds. Each has a whole prompt, and many have code that runs alone. Without an id it searches. With an id it gives the code or the prompt.", inputSchema: z.object({ search: z.string().max(80).optional().describe("What it is or does, such as date picker, empty page or loading"), id: z.string().max(60).optional().describe("Id of a part"), give: z.enum(["code", "prompt"]).default("code"), kind: z.enum(["ux", "motion", "idea"]).optional(), fill: z.record(z.string().max(60), z.string().max(400)).optional().describe("Values for the blanks of the prompt, by name") }), annotations: hints }, safe(parts));
    server.registerTool("build_prompt", { title: "Build a prompt", description: `Builds one clear prompt from what the person needs and up to ${MOST} words. Words can be FreeSkills keywords of any skill or effects from find_prompt. Each word goes in with its exact meaning.`, inputSchema: z.object({ job: z.string().min(3).max(600).describe("What the person needs, in one sentence"), does: z.enum(doing.map((d) => d.id) as [JobId, ...JobId[]]).default("make"), words: z.array(z.string().max(80)).max(MOST).default([]), about: z.string().max(3000).optional().describe("Facts the AI should know"), skill: skillArg.optional(), limits: z.array(z.string().max(200)).max(6).optional(), check: z.array(z.string().max(200)).max(6).optional() }), annotations: hints }, safe(compose));
    server.registerPrompt("learn", { title: "Learn a skill", description: "Start a skill with a patient teacher", argsSchema: z.object({ skill: z.string().describe("Such as agentic engineer or psychology") }) }, ({ skill }) => ({ messages: [{ role: "user", content: { type: "text", text: `Teach me ${skill} with FreeSkills. Open the skill first and follow its "How to help" part. Begin by asking me one question about what I can already do.` } }] }));
    server.registerPrompt("interview", { title: "Practise for an interview", description: "Keywords asked in interviews, one at a time", argsSchema: z.object({ skill: z.string().describe("Such as backend or data engineer") }) }, ({ skill }) => ({ messages: [{ role: "user", content: { type: "text", text: `Practise ${skill} interview words with me, using practise_words from FreeSkills with interview set to true. Ask one, wait for my answer, then tell me honestly what was right and what was missing.` } }] }));
    for (const n of ownSkills) server.registerPrompt(`do_${n.replace(/-/g, "_")}`, { title: `${n[0].toUpperCase()}${n.slice(1).replace(/-/g, " ")}`.replace("Ux", "UX").replace(" ai", " AI"), description: "A skill that does this job with you", argsSchema: z.object({ about: z.string().max(1500).optional().describe("What you want it for, in your own words") }) }, ({ about }) => ({ messages: [{ role: "user" as const, content: { type: "text" as const, text: `Use the FreeSkills skill "${n}". Open it with use_skill and follow it.${about?.trim() ? `\n\n${about.trim()}` : " Begin with your first question."}` } }] }));
    // The library as prompts, which people choose from a menu. One for each finished prompt, and one for each kind of effect.
    const user = (text: string) => ({ messages: [{ role: "user" as const, content: { type: "text" as const, text } }] }), key = (n: string) => n.replace(/[^a-z0-9]+/gi, "_").toLowerCase();
    for (const p of ready) server.registerPrompt(`make_${key(p.id)}`, { title: p.name, description: p.line, argsSchema: z.object(Object.fromEntries(p.blanks.map(([n, e]) => [key(n), z.string().max(400).optional().describe(`${n[0].toUpperCase()}${n.slice(1)}, such as: ${e}`)]))) }, async (own) => { const now = (await book()).prompts.find((x) => x.id === p.id); if (!now) throw new Error(`"${p.name}" is not on the site any more.`); return user(filled(now, Object.fromEntries(Object.entries(own as Record<string, string | undefined>).filter(([, v]) => v?.trim()).map(([k, v]) => [flat(k.replace(/_/g, " ")), v!.trim()])))); });
    for (const kind of ["video", "website"] as const) { const mine = words.filter((e) => e.kind === kind), ids = mine.map((e) => e.id);
      server.registerPrompt(`${kind}_effect`, { title: kind === "video" ? "One video effect" : "One website effect", description: `A whole prompt for one of ${ids.length} effects, such as ${mine.slice(0, 3).map((e) => e.name.toLowerCase()).join(", ")}`, argsSchema: z.object({ effect: completable(z.string().max(60).describe(`Id of the effect: ${ids.join(", ")}`), (v) => ids.filter((x) => x.includes(flat(v ?? "").replace(/ /g, "-")))), idea: z.string().max(600).optional().describe(kind === "video" ? "What to film, in your own words" : "What the page is for, in your own words") }) }, async ({ effect, idea }) => {
        const e = (await book()).effects.find((x) => x.kind === kind && (x.id === effect || flat(x.name) === flat(effect) || (!!x.also && flat(x.also) === flat(effect)))); if (!e) throw new Error(`There is no ${kind} effect called "${effect}". There are: ${ids.join(", ")}.`);
        return user(`${filled(e, {})}${idea?.trim() ? `\n\nMy idea, which goes before the examples above: ${idea.trim()}\nKeep the effect and all numbers. Change the ${kind === "video" ? "subject and the place" : "page and its words"} to fit my idea.` : ""}`);
      }); }

    // The same library as things to read. They hold still, so an app can attach them to a chat.
    const md = "text/markdown", doc = (uri: string, text: string) => ({ contents: [{ uri, mimeType: md, text }] }), one = (v: string | string[]) => (Array.isArray(v) ? v[0] : v);
    const near = (list: string[]) => (v: string) => list.filter((x) => x.includes(v.toLowerCase())).slice(0, 60);
    for (const kind of ["video", "website"] as const) server.registerResource(`${kind}-effects`, `freeskills://effects/${kind}`, { title: kind === "video" ? "All video effects" : "All website effects", description: "Name, meaning, when to use it, when not, and the exact line for a prompt", mimeType: md }, async (uri) => doc(uri.href, `# ${kind === "video" ? "Video" : "Website"} effects\n\n${(await book()).effects.filter((e) => e.kind === kind).map((e) => `## ${e.name} (${e.id})\n${e.also ? `Also called: ${e.also}. ` : ""}${e.means}\n- Good for: ${e.use}\n- Not for: ${e.not}\n- Line: ${e.line}\n- Film: ${e.url}`).join("\n\n")}`));
    server.registerResource("finished-prompts", "freeskills://prompts", { title: "All finished prompts", description: "What each one makes, and its blanks", mimeType: md }, async (uri) => doc(uri.href, `# Finished prompts\n\n${(await book()).prompts.map((p) => `## ${p.name} (${p.id})\n${p.line}\n- Blanks: ${p.blanks.map(([n, e]) => `${n} ("${e}")`).join("; ")}\n- Full text: freeskills://prompt/${p.id}\n- See it: ${p.url}`).join("\n\n")}`));
    server.registerResource("effect", new ResourceTemplate("freeskills://effect/{id}", { list: async () => ({ resources: (await book()).effects.map((e) => ({ uri: `freeskills://effect/${e.id}`, name: e.id, title: e.name, description: e.means, mimeType: md })) }), complete: { id: near(words.map((e) => e.id)) } }), { title: "One effect", description: "The whole prompt for one effect", mimeType: md }, async (uri, { id }) => { const e = (await book()).effects.find((x) => x.id === one(id)); if (!e) throw new Error(`There is no effect "${one(id)}".`); return doc(uri.href, `# ${e.name}\n\n${e.means}\n\nSee it: ${e.url}\n\n## Prompt\n\n${e.text}\n\n## Blanks\n\n${e.blanks.map(([n, x]) => `- {${n}}: such as "${x}"`).join("\n")}`); });
    server.registerResource("prompt", new ResourceTemplate("freeskills://prompt/{id}", { list: async () => ({ resources: (await book()).prompts.map((p) => ({ uri: `freeskills://prompt/${p.id}`, name: p.id, title: p.name, description: p.line, mimeType: md })) }), complete: { id: near(ready.map((p) => p.id)) } }), { title: "One finished prompt", description: "The whole text, with its blanks", mimeType: md }, async (uri, { id }) => { const p = (await book()).prompts.find((x) => x.id === one(id)); if (!p) throw new Error(`There is no prompt "${one(id)}".`); return doc(uri.href, `# ${p.name}\n\n${p.line}\n\nSee it: ${p.url}\n\n## Prompt\n\n${p.text}\n\n## Blanks\n\n${p.blanks.map(([n, x]) => `- {${n}}: such as "${x}"`).join("\n")}`); });
    server.registerResource("skill", new ResourceTemplate("freeskills://skill/{id}", { list: async () => ({ resources: (await all()).map((k) => ({ uri: `freeskills://skill/${k.id}`, name: k.id, title: k.name, description: k.line, mimeType: md })) }), complete: { id: async (v) => near((await all()).map((k) => k.id))(v) } }), { title: "One skill", description: "The whole learning path, keywords and projects of one skill", mimeType: md }, async (uri, { id }) => { const k = (await all()).find((x) => x.id === one(id)); if (!k) throw new Error(`There is no skill "${one(id)}".`); return doc(uri.href, await get({ skill: k.id, part: "all" })); });
    films(server, site, read);
    return server;
  };
}
