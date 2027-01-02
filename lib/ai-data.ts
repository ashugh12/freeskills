import { branches } from "@/content/branches";
import { jobs, jobSources } from "@/content/jobs";
import { openings, openingsRead } from "@/content/openings";
import { packs } from "@/content/people/humanities";
import { subjects } from "@/content/people/subjects";
import { doSkills } from "@/lib/do-skills";
import { pickOf, pickReads, picks } from "@/content/picks";
import { platforms, roleLink } from "@/content/platforms";
import { skills } from "@/content/skills";
import type { Read } from "@/content/frontend/types";
import { homeOf } from "@/lib/home-of";
import { libraries } from "@/lib/reads";
import { site } from "@/lib/site";
import { studyWords } from "@/lib/study-words";
import { wordsOf } from "@/lib/words";
import { effects } from "@/content/effects";
import { prompts } from "@/content/prompts";
import { scenes, shotPrompt } from "@/content/scenes";
import { ideas } from "@/content/ideas";
import { pieces } from "@/content/ux";
import type { Piece } from "@/content/ux/kit";
import { names } from "@/content/ux/names";
import { motions } from "@/content/ux/motion";
import { blanks, codeOf, motionBlanks, motionPrompt, promptOf } from "@/lib/ux";
import type { Index, JobRow, LessonRow, PartRow, PromptBook, WordRow } from "@/mcp/types";

/** What AI apps read from FreeSkills. Plain files, made while the site is built, so they always match the pages. */
const human = "/fields/humanities/";
const all = [
  ...picks.map((p) => ({ id: p.id, name: p.name, line: p.card, group: p.kind === "hot" ? "Hot pick" : "Underdog skill", url: `${site.url}/picks/${p.id}/` })),
  ...skills.map((k) => ({ id: k.slug, name: k.name, line: k.line, group: "Tech jobs", url: `${site.url}/tech/${k.slug}/` })),
  ...branches.map((b) => ({ id: b.slug, name: b.name, line: b.line, group: b.group, url: `${site.url}/tech/${b.slug}/` })),
  ...subjects.map((s) => ({ id: `hu-${s.id}`, name: s.name, line: s.lead, group: "Humanities, with AI", url: `${site.url}${human}${s.id}/` })),
];
const text = (r: Read) => [r.what, r.points.map((p, i) => `${i + 1}. ${p}`).join("\n"), r.words?.map(([w, m]) => `- ${w}: ${m}`).join("\n"), r.copy && `${r.copy.label}:\n${r.copy.text}`, r.mistake && `Common mistake: ${r.mistake}`, r.tryIt && `Try it now: ${r.tryIt}`, r.links && `Go to the source: ${r.links.map(([t, u]) => `${t} (${u})`).join("; ")}`].filter(Boolean).join("\n\n");
const readsOf = (id: string): Read[] => (pickOf(id) ? pickReads(pickOf(id)!) : id.startsWith("hu-") ? packs.find((p) => p.id === id.slice(3))!.reads : libraries[id]?.reads ?? []);
const row = (skill: string, r: Read): LessonRow => ({ skill, id: r.slug, title: r.title, hook: r.hook, url: `${site.url}${skill.startsWith("hu-") ? human : homeOf(skill)}${r.slug}/`, text: text(r) });

const part = (p: Piece, moves: boolean): PartRow => ({ id: p.id, kind: moves ? "motion" : "ux", group: p.group, name: p.name, also: moves ? undefined : names[p.id], line: p.line, use: p.use, does: p.does, url: `${site.url}/${moves ? "motion" : "ux"}/${p.id}/`, code: codeOf(p, moves), text: moves ? motionPrompt(p) : promptOf(p), blanks: moves ? motionBlanks : blanks });
export const files: Record<string, () => unknown> = {
  "do.json": () => doSkills().map((k) => ({ ...k, page: `${site.url}${k.page}` })),
  "parts.json": (): PartRow[] => [...pieces.map((p) => part(p, false)), ...motions.map((p) => part(p, true)), ...ideas.map((p) => ({ ...part(p, false), kind: "idea" as const, code: "", url: `${site.url}/prompts/app/${p.id}/` }))],
  "prompts.json": (): PromptBook => ({ effects: effects.map((e) => ({ ...e, text: shotPrompt(e), blanks: scenes[e.id].blanks, url: `${site.url}/prompts/${e.id}/`, film: `${site.url}/films/${e.id}.mp4` })), prompts: prompts.map((p) => ({ id: p.id, kind: p.kind, name: p.name, line: p.line, uses: p.uses, blanks: p.blanks, text: p.text, url: `${site.url}/prompts/${p.id}/` })) }),
  "index.json": (): Index => ({ skills: all.map((s) => ({ ...s, words: (s.id.startsWith("hu-") ? studyWords(s.id.slice(3)) : wordsOf(s.id)).length, lessons: readsOf(s.id).length })) }),
  "words.json": (): WordRow[] => all.flatMap((s) => (s.id.startsWith("hu-") ? studyWords(s.id.slice(3)) : wordsOf(s.id)).map((w): WordRow => [s.id, w.w, w.m, w.level, w.ask ? 1 : 0])),
  "lessons.json": (): LessonRow[] => all.flatMap((s) => readsOf(s.id).map((r) => row(s.id, r))),
  "jobs.json": (): JobRow[] => [
    ...jobs.map((j): JobRow => { const p = platforms.find((x) => x.id === j.platform)!; return { title: j.title, at: p.name, type: "contract", field: j.field, skills: (j.skills ?? []).map((s) => (subjects.some((x) => x.id === s) ? `hu-${s}` : s)), pay: `${j.pay} an hour, as advertised`, needs: j.needs, india: !!j.india, url: roleLink(j.platform, j.list), referral: !!p.referral, seen: jobSources[j.platform].seen }; }),
    ...openings.map((o): JobRow => ({ title: o.title, at: o.company, type: o.type === "full" ? "full-time" : "internship", field: o.field, skills: o.skills, place: o.place, remote: o.remote, india: o.india, pay: o.pay, url: o.url, referral: false, seen: openingsRead ?? o.posted })),
  ],
};
