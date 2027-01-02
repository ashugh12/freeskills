import { slugs as taught } from "../lib/skill-list";
import { repoOf } from "../lib/repo-link";
import { aiJobs } from "../content/ai-jobs";
import { aiSkills } from "../content/ai-skills";
import { subjects } from "../content/people/subjects";
// Fails when a module is incomplete, so mistakes never reach the site.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { totalHours, modules } from "../content/index";
import { quick, skip, topics } from "../content/dial";
import book from "../content/dial.json";
import { repoGuides } from "../content/repo-guides";
import { repoGroups } from "../content/repos";
import { effects } from "../content/effects";
import { makers } from "../content/makers";
import { craft } from "../content/film-craft";
import { prompts } from "../content/prompts";
import { ideas } from "../content/ideas";
import { names as usual } from "../content/ux/names";
import { pieces } from "../content/ux";
import { motions } from "../content/ux/motion";
import { motionCount } from "../lib/prompt-doors";
import { blanks as partBlanks, codeOf, motionBlanks, motionPrompt, promptOf } from "../lib/ux";
import { check as checkFilm } from "../lib/studio/check";
import { recipes } from "../lib/studio/recipes";
import { modules as filmScenes } from "../lib/studio/scenes";
import { scenes, shotPrompt } from "../content/scenes";
import { shows } from "../lib/fx/prompts";
import { listOf } from "../lib/list-of";
import { cards, choices, plan, questionsFor } from "../content/cards";
import { has, langs } from "../lib/lang";
import { pickReads, picks } from "../content/picks";
import { pickIds } from "../lib/home-of";
import { wordsOf } from "../lib/words";
import { branches } from "../content/branches";
import { blanks, steps } from "../content/frontend/build";
import { libs } from "../content/frontend/tools";
import { notes } from "../content/foundation-notes";
import { libraries } from "../lib/reads";
import * as back from "../content/backend/build";
import { cases, libs as backLibs } from "../content/backend/tools";
import { simulate } from "../lib/server-model";
import { runScene } from "../lib/scene";
import * as people from "../content/people/humanities";
import { deeps } from "../content/deep";
import { basics } from "../content/basics";
import { laws } from "../content/laws";
import { lawFilms } from "../lib/fx/laws";
import { checks } from "../content/ready";
import { methods } from "../content/evaluation";
const reads = [...Object.values(libraries).flatMap((l) => l.reads), ...people.reads];
import { areas, skills } from "../content/skills";
import { fields } from "../content/fields";
import { jobs } from "../content/jobs";
import { platforms } from "../content/platforms";
import { tracks } from "../content/tracks/index";

const problems: string[] = [];
if (cards.find((x) => x.id === "subjects")!.big !== String(people.reads.length)) problems.push(`humanities: the card must say ${people.reads.length} lessons`);
if (new Set(wordsOf("humanities").map((x) => x.w.toLowerCase())).size !== wordsOf("humanities").length || wordsOf("humanities").some((x) => !x.m)) problems.push("humanities: a keyword is there twice or empty");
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
for (const m of modules) if (m.keys.length < 4) problems.push(`${m.slug}: needs at least four keywords`);
for (const l of [...modules, ...tracks.flatMap((t) => t.lessons)])
  for (const p of l.lesson) if (p.text.split("**").length !== 3) problems.push(`${l.slug}: "${p.title}" needs exactly one highlight`);
for (const t of tracks) {
  if (t.keys.length !== 12) problems.push(`${t.slug}: needs 12 keywords`);
  for (const b of t.basics) if (!slugs.has(b)) problems.push(`${t.slug}: unknown module ${b}`);
  for (const l of t.lessons) {
    if (l.prompt) {
      const used = [...l.prompt.template.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(), given = l.prompt.fields.map((f) => f.id).sort().join();
      if (used !== given) problems.push(`${l.id}: prompt uses "${used}" but fields are "${given}"`);
    } else if (!existsSync(`content/code/tracks/${t.slug}-${l.slug}.py`)) problems.push(`${l.id}: code sample is missing`);
    if (l.build.done.length < 3 || l.quiz.length !== 2 || !l.read.length) problems.push(`${l.id}: is incomplete`);
    for (const q of l.quiz) if (!q.options[q.answer]) problems.push(`${l.id}: bad answer index`);
  }
}
for (const t of tracks) if (t.lessons.some((l) => !l.prompt) && !repoGroups.some((g) => g.id === t.slug && g.repos.length)) problems.push(`${t.slug}: needs at least one repo`);
for (const t of topics) { const l = (book.topics as Record<string, { repo: string; relevance: number; depth: number; structure: number }[]>)[t.id]; if (!l || l.length < 5) problems.push(`GitHub Magic, ${t.id}: ${l?.length ?? 0} repositories. Run: npm run dial -- ${t.id}`); else if (l.length > 10 || l.some((e) => skip.has(e.repo) || [e.relevance, e.depth, e.structure].some((n) => !(n >= 0 && n <= 10)))) problems.push(`GitHub Magic, ${t.id}: a wrong entry`); }
for (const id of quick) if (!topics.some((t) => t.id === id)) problems.push(`GitHub Magic: ${id} is on the dial but not in the book`);
for (const r of repoGroups.flatMap((g) => g.repos)) {
  const guide = repoGuides[r.repo];
  if (!guide) { problems.push(`${r.repo}: guide is missing`); continue; }
  for (const p of guide.ideas) if (p.text.split("**").length !== 3) problems.push(`${guide.slug}: "${p.title}" needs exactly one highlight`);
}
for (const f of fields) {
  for (const r of f.rounds) if (!r.reply[r.wrong]) problems.push(`${f.id}: a round has a bad answer index`);
  if (!jobs.some((j) => j.field === f.id)) problems.push(`${f.id}: has no roles`);
}
// Every possible set of answers must give a real plan that starts with a map.
for (const f of fields) for (const code of ["yes", "no"] as const) for (const goal of choices.goal) for (const hours of [1, 3, 6] as const) {
  const made = plan(cards.filter((x) => !x.until), { field: f.id, code, goal, hours }), lasting = made.cards;
  if (!made.first || !made.first.goals.includes(goal) || (made.first.hours > hours) !== (made.needs !== undefined)) problems.push(`plan ${f.id}/${code}/${goal}/${hours}: ${made.first?.id} does not fit, and the page would not say so`);
  if (lasting.length < 3) problems.push(`plan ${f.id}/${code}/${goal}/${hours}: only ${lasting.length} cards`);
  else if (lasting[0].kind !== "map") problems.push(`plan ${f.id}/${code}/${goal}/${hours}: has no map to start with`);
}
if (cards.find((x) => x.id === "foundations")!.total !== totalHours) problems.push(`the foundations card must say ${totalHours} hours`);
// The films: every storyboard and every scene passes its own editor, and every rule points to a scene that exists.
for (const r of recipes) { const v = checkFilm(r.plan); for (const x of [...v.errors, ...v.advice]) problems.push(`storyboard ${r.id}: ${x}`); }
for (const m of filmScenes) { const v = checkFilm({ title: m.name, scenes: [{ use: m.id, ...Object.fromEntries(Object.entries(m.fields).map(([k, f]) => [k, f.example])) }] }); for (const x of [...v.errors, ...v.advice]) problems.push(`scene ${m.id}: its own example fails: ${x}`); if (m.how.length < 3) problems.push(`scene ${m.id}: too little about how it is made`); }
for (const c of craft) if (c.scene && !filmScenes.some((m) => m.id === c.scene)) problems.push(`film rule ${c.id}: no scene ${c.scene}`);
// The prompt library: every word has its picture, and no blank stays empty.
for (const e of effects) { for (const f of ["webp", "webm", "mp4"]) if (!existsSync(`public/films/${e.id}.${f}`)) problems.push(`effect ${e.id} has no ${f}`); else if (statSync(`public/films/${e.id}.${f}`).size > (f === "webp" ? 60_000 : 400_000)) problems.push(`effect ${e.id}: the ${f} is too heavy`);
  const x = scenes[e.id]; if (!x) { problems.push(`effect ${e.id} has no scene`); continue; } const t = shotPrompt(e), used = [...t.matchAll(/\{([^{}\n]+)\}/g)].map((m) => m[1]); for (const n of used) if (!x.blanks.some(([b]) => b === n)) problems.push(`effect ${e.id}: {${n}} has no example`); for (const [b] of x.blanks) if (!used.includes(b)) problems.push(`effect ${e.id}: "${b}" is not in the text`); if (/undefined|\n\n\n/.test(t)) problems.push(`effect ${e.id}: the prompt has a hole`); if (e.line.length < 90 || !e.line.toLowerCase().startsWith(e.name.toLowerCase())) problems.push(`effect ${e.id}: the line must begin with its name and be exact`); }
for (const p of prompts) { if (!(p.id in shows)) problems.push(`prompt ${p.id} has no picture`); if (effects.some((e) => e.id === p.id)) problems.push(`${p.id} is used twice`); const used = [...p.text.matchAll(/\{([^{}\n]+)\}/g)].map((m) => m[1]); for (const n of used) if (!p.blanks.some(([b]) => b === n)) problems.push(`prompt ${p.id}: {${n}} has no example`); for (const [b] of p.blanks) if (!used.includes(b)) problems.push(`prompt ${p.id}: "${b}" is not in the text`); for (const u of p.uses) if (!effects.some((e) => e.id === u)) problems.push(`prompt ${p.id}: no effect ${u}`); }
for (const j of aiJobs) { if (j.skills.length < 5 || j.skills.length > 10) problems.push(`job ${j.id}: ${j.skills.length} skills`); for (const x of j.skills) if (!aiSkills.some((s) => s.name === x)) problems.push(`job ${j.id}: no skill ${x}`); for (const x of j.learn) if (!taught.includes(x)) problems.push(`job ${j.id}: we teach no ${x}`); }
// The UX library and the motion library: whole code, whole prompts, and no word that people cannot read.
{ const all = [...ideas.map((p) => ({ p, code: p.html, text: promptOf(p), blanks: partBlanks })), ...pieces.map((p) => ({ p, code: codeOf(p), text: promptOf(p), blanks: partBlanks })), ...motions.map((p) => ({ p, code: codeOf(p, true), text: motionPrompt(p), blanks: motionBlanks }))], seen = new Set<string>();
  const taken = ["app/globals.css", ...readdirSync("app/styles").map((f) => `app/styles/${f}`)].flatMap((f) => [...readFileSync(f, "utf8").matchAll(/@property (--[\w-]+)/g)].map((m) => m[1])); for (const { p } of all) for (const v of taken) if (new RegExp(`${v}(?![\\w-])`).test(`${p.html}${p.css}${p.js}`)) problems.push(`part ${p.id}: ${v} is a name that our own pages use`);
  for (const id of Object.keys(usual)) if (![...pieces, ...ideas].some((p) => p.id === id)) problems.push(`names: there is no part ${id}`); for (const p of ideas) if (!usual[p.id]) problems.push(`part ${p.id} has no usual name`);
  if (pieces.length < 100 || motionCount < 100) problems.push(`libraries: ${pieces.length} parts and ${motionCount} movements`);
  for (const { p, code, text, blanks: b } of all) { if (seen.has(p.id)) problems.push(`part ${p.id} is there twice`); seen.add(p.id); for (const [, n] of text.matchAll(/\{([^{}\n]+)\}/g)) if (!b.some(([x]) => x === n)) problems.push(`part ${p.id}: {${n}} has no example`); for (const [, v] of code.matchAll(/var\(--([a-z]+)\)/g)) if (!new RegExp(`--${v} ?:`).test(code)) ideas.includes(p) || problems.push(`part ${p.id}: --${v} has no value`); if (code.length > 9000) problems.push(`part ${p.id}: its code has ${code.length} letters`); if (/—|undefined|\bNaN\b/.test(code + text)) problems.push(`part ${p.id}: strange text`); if (/linear-gradient\([^)]*background-clip|transition: ?all/.test(code)) problems.push(`part ${p.id}: breaks our own design rules`); } }
for (const m of makers) { const names = m.list ? listOf(m.list).map((w) => w.w) : effects.filter((e) => e.kind === m.slug).map((e) => e.id); for (const x of m.starters) if (!names.includes(x)) problems.push(`prompt builder ${m.slug}: no word ${x}`); }
// Reported once by a visitor: tech, no code, a project, one hour a week gave the map for a first customer.
const small = plan(cards, { field: "tech", code: "no", goal: "build", hours: 1 }).first;
if (small?.href !== "/build/first-ai-helper/" || small.hours > 1 || small.code === "yes") problems.push(`plan: a project without code in one hour a week starts with ${small?.id}`);
if (plan(cards, { goal: "customer", hours: 3 }).first?.href !== "/build/first-customer/") problems.push("plan: a first customer must start with its own path");
if (questionsFor(cards, { goal: "customer" }).asked.join() !== "goal,hours" || !questionsFor(cards, { goal: "build", field: "tech", code: "no" }).asked.includes("hours")) problems.push("plan: a question is asked that changes nothing");
if (new Set(cards.map((x) => x.id)).size !== cards.length) problems.push("two cards share an id");
for (const x of cards.filter((k) => k.kind === "hackathon")) if (!x.until) problems.push(`${x.id}: a hackathon needs a last day`);
const known = new Set([...branches, ...skills].map((x) => x.slug));
const order = "watch,learn,deep,practise,prove";
for (const b of branches) {
  if (b.steps.map((s) => s.kind).join() !== order) problems.push(`${b.slug}: needs the steps ${order}`);
  for (const s of b.steps) if (new URL(s.url).protocol !== "https:") problems.push(`${b.slug}: not https: ${s.url}`);
  if (b.mix.length !== 2 || b.mix.some(([m]) => m === b.slug || !known.has(m))) problems.push(`${b.slug}: needs two others to mix with`);
}
if (known.size !== branches.length + skills.length) problems.push("two skills or branches share a slug");
for (const l of laws) if (!lawFilms[l.id] || !l.source[1].startsWith("https://")) problems.push(`UX law ${l.id}: no film or no source`);
for (const c of checks) if (Object.values(c).some((x) => !x || /\\\\/.test(x))) problems.push(`ready ${c.id}: is incomplete`); if (new Set(checks.map((c) => c.id)).size !== checks.length) problems.push("ready: an id is there twice");
for (const b of basics) { if (b.rows.length !== 20 || new Set(b.rows.map(([n]) => n.toLowerCase())).size !== 20 || b.rows.some((r) => r.some((x) => !x)) || b.sources.length !== 3) problems.push(`basics ${b.id}: is incomplete`); }
for (const m of methods) { const s = m.read[1].split("/").at(-2); if (![...reads, ...picks.flatMap(pickReads)].some((r) => r.slug === s)) problems.push(`evaluation method ${m.id}: no lesson ${s}`); }
if (new Set(reads.map((r) => r.slug)).size !== reads.length) problems.push("two reading cards share a slug");
for (const r of reads) { if (r.points.length < 3 || !r.hook || !r.what) problems.push(`${r.slug}: is incomplete`); for (const [, u] of r.links ?? []) if (!u.startsWith("https://")) problems.push(`${r.slug}: not https ${u}`); }
for (const s of back.steps) for (const m of `${s.prompt} ${s.check}`.matchAll(/\{(\w+)\}/g)) if (m[1] !== "stack" && !back.blanks.some((b) => b.id === m[1])) problems.push(`backend prompt ${s.id}: unknown blank ${m[1]}`);
for (const [slug, d] of Object.entries(deeps)) {
  const s = d.scene, all = [...s.boosts.map((b) => b.id), s.bad.fix], slugs = new Set(d.packs.flatMap((p) => p.reads).map((r) => r.slug)), ids = new Set(s.nodes.map((n) => n.id)), start = 10 ** (s.from + ((s.to - s.from) * s.start) / 100);
  if (runScene(s, start, [], false).load >= 0.9) problems.push(`${slug}: the scene is broken before anybody touches it`);
  if (runScene(s, 10 ** s.to, [], false).done > 0.5) problems.push(`${slug}: the scene cannot be broken`);
  if (runScene(s, 10 ** s.to, all, false).done < 0.999) problems.push(`${slug}: the scene cannot reach its end`);
  for (const id of [...s.way, s.gate, ...s.hot, s.bad.at, s.bad.catcher]) if (!ids.has(id)) problems.push(`${slug}: unknown place ${id}`);
  for (const id of [...s.nodes.flatMap((n) => (n.read ? [n.read] : [])), ...d.cases.map((c) => c.read)]) if (!slugs.has(id)) problems.push(`${slug}: unknown card ${id}`);
  if (s.nodes.filter((n) => n.me).length !== 1 || d.make.blanks.length !== 6 || d.think.length !== 5 || d.roles.length !== 6) problems.push(`${slug}: is incomplete`);
}
for (const x of subjects) {
  const w = wordsOf(`hu-${x.id}`), pack = people.packs.find((p) => p.id === x.id);
  if (pack?.reads.length !== 4 || x.ideas.length !== 6 || x.daily.length < 5 || x.next.length !== 2 || x.next.some(([n]) => n === x.id || !subjects.some((y) => y.id === n))) problems.push(`${x.id}: is incomplete`);
  if (w.length < 50 || new Set(w.map((y) => y.w.toLowerCase())).size !== w.length) problems.push(`${x.id}: ${w.length} keywords, or one is there twice`);
  if (!jobs.some((j) => j.field === "humanities" && j.skills?.includes(x.id))) problems.push(`${x.id}: no role names this subject`);
}
for (const k of skills) if (!jobs.some((j) => j.skills?.includes(k.slug))) problems.push(`${k.slug}: no role names this skill`);
for (const p of picks) {
  const w = wordsOf(p.id), reads = pickReads(p);
  if (!pickIds.includes(p.id)) problems.push(`${p.id}: missing in lib/home-of.ts`);
  if (w.length < 100 || new Set(w.map((y) => y.w.toLowerCase())).size !== w.length) problems.push(`${p.id}: ${w.length} keywords, or one is there twice`);
  for (const r of reads) if (!r.tryIt || r.points.length !== 3 || !r.links?.length) problems.push(`${p.id}/${r.slug}: needs a task, three points and a source`);
  for (const r of reads) for (const [, u] of r.links ?? []) if (!u.startsWith("https://")) problems.push(`${p.id}/${r.slug}: ${u}`);
}
// Read a repo: only a clean owner/name may become a link.
for (const [text, want] of [["https://github.com/a/b?x=<script>", "a/b"], ["github.com/pallets/itsdangerous/tree/main", "pallets/itsdangerous"], ["javascript:alert(1)/x", null], ['a/b" onclick=x', null], ["a/<img src=x>", null], ["//evil.com/x", null], ["a/..", null], ["https://github.com@evil.com/a/b", null], ["https://evil.com/github.com/a/b", null]] as const) if (repoOf(text) !== want) throw new Error(`Read a repo: ${text} became ${repoOf(text)}`);
for (const { id } of langs) if (id !== "en") for (const k of [...skills, ...branches]) if (has(id, `/tech/${k.slug}/words/`)) wordsOf(k.slug).forEach((x, i) => { if (wordsOf(k.slug, id)[i].m === x.m) problems.push(`${id}, ${k.slug}: "${x.w}" has no meaning yet`); });
for (const k of [...skills, ...branches]) { const w = wordsOf(k.slug), seen = new Set<string>(); if (w.length < 90) problems.push(`${k.slug}: only ${w.length} keywords`); for (const x of w) { const key = x.w.toLowerCase(); if (seen.has(key)) problems.push(`${k.slug}: "${x.w}" is there twice`); seen.add(key); } }
for (const j of jobs) if ((j.skills?.length ?? 0) > 4) problems.push(`role ${j.title}: on ${j.skills!.length} skill pages, so it is not specific to any`);
for (const x of cases) if (!reads.some((r) => r.slug === x.read)) problems.push(`case ${x.id}: unknown card ${x.read}`);
for (const j of jobs) for (const k of j.skills ?? []) if (![...skills, ...branches].some((x) => x.slug === k) && !subjects.some((x) => x.id === k)) problems.push(`role ${j.title}: unknown skill ${k}`);
// The server on the backend page must be breakable, and must be able to reach a million.
if (simulate(5000, { servers: 1, shards: 1, index: false, cache: false, queue: false, limit: false }).ok > 0.5) problems.push("server model: a bare server survives too much");
if (simulate(1e6, { servers: 1024, shards: 16, index: true, cache: true, queue: true, limit: false }).ok < 0.999) problems.push("server model: a million is out of reach");
for (const s of steps) for (const m of s.prompt.matchAll(/\{(\w+)\}/g)) if (!blanks.some((b) => b.id === m[1])) problems.push(`prompt ${s.id}: unknown blank ${m[1]}`);
for (const set of [libs, backLibs]) for (const l of set) for (const o of l.on) if ((set.find((x) => x.id === o)?.row ?? 99) >= l.row) problems.push(`${l.id}: must stand on a lower row than ${o}`);
for (const k of skills) if (notes[k.slug]?.length !== 3) problems.push(`${k.slug}: needs study notes for its foundations`);
const listed = areas.flatMap((a) => a.items);
if ([...listed].sort().join() !== [...known].sort().join()) problems.push("every skill and branch must be in exactly one area");
for (const k of skills) {
  if (k.foundations.length !== 3 || k.ideas.length !== 6 || k.tools.length !== 3) problems.push(`${k.slug}: needs 3 foundations, 6 ideas and 3 tools`);
  if (!k.people.length || !k.letters.length || !k.certificates.length || k.next.length !== 2) problems.push(`${k.slug}: is incomplete`);
  for (const [n] of k.next) if (n === k.slug || !known.has(n)) problems.push(`${k.slug}: unknown next skill ${n}`);
  for (const h of k.hackathons ?? []) if (!cards.some((x) => x.id === h && x.kind === "hackathon")) problems.push(`${k.slug}: unknown hackathon ${h}`);
}
const names = platforms.map((p) => p.name);
if (names.join() !== [...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })).join()) problems.push("platforms must be in alphabetical order");
for (const p of platforms) for (const u of [p.url, p.referral, p.source]) if (u && new URL(u).protocol !== "https:") problems.push(`${p.id}: not https`);
const samples = readdirSync("content/code").filter((f) => f.endsWith(".py")).length;
if (samples !== modules.length) problems.push(`${samples} samples for ${modules.length} modules`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${modules.length} modules and ${tracks.length} roles are complete`);
