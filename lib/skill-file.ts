import { blanks as frontBlanks, steps as frontSteps } from "@/content/frontend/build";
import { blanks as backBlanks, steps as backSteps } from "@/content/backend/build";
import { interview, ladder } from "@/content/backend/practice";
import { pickOf } from "@/content/picks";
import type { Pick } from "@/content/picks/types";
import { deeps } from "@/content/deep";
import { blanksOf, stepsOf } from "@/content/deep/tools";
import { notes } from "@/content/foundation-notes";
import { docs, give } from "@/content/guide";
import { branches, stepNames } from "@/content/branches";
import { branchVideos } from "@/content/branch-videos";
import { subject } from "@/content/people/subjects";
import { studyWords } from "@/lib/study-words";
import { packs as humanities } from "@/content/people/humanities";
import { skill } from "@/content/skills";
import { fill, type Blank, type Step } from "@/lib/full-prompt";
import { site } from "@/lib/site";
import { firstPart } from "@/lib/first-words";
import { wordsOf } from "@/lib/words";

function making(slug: string): { blanks: Blank[]; steps: Step[]; stack?: string } {
  const d = deeps[slug];
  return slug === "frontend" ? { blanks: frontBlanks, steps: frontSteps } : slug === "backend" ? { blanks: backBlanks, steps: backSteps } : { blanks: blanksOf(d.make.blanks), steps: stepsOf(d.make), stack: d.make.stack };
}

/** Small letters inside a sentence, but AI, RL and DevOps stay as they are. */
const small = (name: string) => name.replace(/\b[A-Z][a-z]+\b/g, (w) => w.toLowerCase());
const levels = ["Need to know", "Technical", "For building"];
const wordList = (slug: string) => levels.map((n, l) => `### ${n}\n${wordsOf(slug).filter((x) => x.level === l).map((x) => `- ${x.w}${x.ask ? " *" : ""}: ${x.m}`).join("\n")}`).join("\n\n");
const help = `1. Begin with the six words above. Then ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place. Write a new one in bold and explain it the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the sources listed below first.
7. If you are not sure about a fact, a number or a name, say so. Never invent. Never ask for passwords or keys.`;
/** The shorter pages: keywords, five sources in order, and videos. */
function branchFile(slug: string): string {
  const b = branches.find((x) => x.slug === slug)!;
  return `---
name: ${slug}
description: Teaches ${small(b.name)}. Use it when somebody wants to learn this field, prepare for an exam or interview, understand a term, or plan a first project.
---

# ${b.name}

${b.line}

From FreeSkills, free and open source: ${site.url}/tech/${slug}/

${firstPart(slug)}

## How to help

${help}
${b.group === "Engineering" ? "8. For anything people will build, plug in, eat, breathe or stand on, say that a qualified engineer and the local rules must check it.\n" : ""}
## The path

${b.steps.map((s, i) => `${i + 1}. ${stepNames[s.kind]}: ${s.title}, ${s.by} (${s.url}). ${s.line}`).join("\n")}

## Free videos

${branchVideos[slug].flatMap((g) => g.list).map((v) => `- ${v.title}, ${v.by} (${v.url}). ${v.why}`).join("\n")}

## Keywords

A star marks a word that is often asked in interviews.

${wordList(slug)}
`;
}

const lessons = (p: (typeof humanities)[number]) => `## ${p.name}\n\n${p.reads.map((r) => `### ${r.title}\n${r.what}\n${r.points.map((x) => `- ${x}`).join("\n")}${r.copy ? `\n\nPrompt, with the parts in braces to fill in:\n\n${r.copy.text.split("\n").map((l) => `> ${l}`).join("\n")}` : ""}${r.links ? `\n\nSources: ${r.links.map(([t, u]) => `${t} (${u})`).join("; ")}` : ""}`).join("\n\n")}`;
const rules = "8. Do not write the essay. Ask, give hints, and be a strict editor.\n9. Quote the person's own material. Never make up a quote, a reference, an interview or a person's opinion.";
/** One subject of the humanities. */
function subjectFile(id: string) {
  const s = subject(id)!, words = studyWords(id);
  return `---
name: ${id}
description: Helps somebody study ${s.name.toLowerCase()} with AI, and stay the one who thinks. Use it for a text, a source, a term, a first project or daily practice in this subject.
---

# ${s.name}

${s.lead} A normal day: ${s.day}

From FreeSkills, free and open source: ${site.url}/fields/humanities/${id}/

${firstPart(`hu-${id}`)}

## How to help

${help}
${rules}

## Six ideas

${s.ideas.map(([a, b]) => `- ${a}: ${b}`).join("\n")}

## Where to start

${s.base.map(([t, by, line, u, days, must], i) => `${i + 1}. ${t}, ${by}: ${u}\n   ${line} About ${days} ${days === 1 ? "day" : "days"}. Must take: ${must}.`).join("\n")}

${lessons(humanities.find((p) => p.id === id)!)}

## Tools

${s.tools.map(([n, use, ai, u]) => `- ${n} (${u}): ${use} With AI: ${ai}`).join("\n")}

## First project: ${s.make.title}

${s.make.text}

${s.make.steps.map((x, i) => `${i + 1}. ${x}`).join("\n")}

## Keywords

A star marks a word that is often asked in exams and interviews.

${words.map((x) => `- ${x.w}${x.ask ? " *" : ""}: ${x.m}`).join("\n")}

## Practice, 15 minutes a day

${s.daily.map((d) => `- ${d}`).join("\n")}
`;
}
/** Eleven subjects: what to learn in each, the prompts and the sources. */
const peopleFile = () => `---
name: humanities
description: Helps somebody study psychology, sociology, philosophy, history, languages, literature, politics, anthropology, media, art or teaching with AI, and stay the one who thinks. Use it for a text, a source, an argument, an interview, a translation or a lesson.
---

# Humanities with AI

From FreeSkills, free and open source: ${site.url}/fields/humanities/

${firstPart("humanities")}

## How to help

${help}
${rules}

${humanities.map(lessons).join("\n\n")}

## Keywords

${wordList("humanities")}
`;

/** One of the picks: the whole map as a text. */
const pickFile = (p: Pick) => `---
name: ${p.id}
description: Teaches ${/engineer$/.test(p.name) ? `the skills of the job "${small(p.name)}"` : small(p.name)}. Use it when somebody wants to learn this work, practise a task from it, understand a term, or plan a first project.
---

# ${p.name}

${p.lead}

From FreeSkills, free and open source: ${site.url}/picks/${p.id}/

${firstPart(p.id)}

## How to help

${help}
8. Follow the map in order. After each stop, let the person do its task before you go on, and look at what they really made.

## Tell them the truth

${p.honest.map(([x, by, u]) => `- ${x}${u ? ` (${by}: ${u})` : ""}`).join("\n")}

## The map

${p.stages.map((s, i) => `### ${i + 1}. ${s.name}: ${s.line}\n\n${s.reads.map((r) => `- ${r.title}. ${r.what} ${r.points.join(" ")}\n  Do it: ${r.tryIt} ${r.mistake ? `Common mistake: ${r.mistake} ` : ""}\n  Sources: ${(r.links ?? []).map(([t, u]) => `${t} (${u})`).join("; ")}`).join("\n")}`).join("\n\n")}

${p.practice ? `## Where to practise\n\n${p.practice.title}. ${p.practice.text} ${p.practice.url}\n\n${p.practice.skill ? `${p.practice.skill.text} \`${p.practice.skill.command}\`\n\n` : ""}` : ""}${p.videos ? `## Videos\n\n${p.videos.map((g) => g.list.map((v) => `- ${v.title}, ${v.by}, ${v.long}. ${v.why} ${v.url}`).join("\n")).join("\n")}\n\n` : ""}## First project: ${p.make.title}

${p.make.text}

${p.make.steps.map((x, i) => `${i + 1}. ${x}`).join("\n")}

What to show: ${p.make.show}

## Keywords

A star marks a word that is often asked in interviews.

${wordList(p.id)}
`;

/** One skill as a single text, for any AI chat. It also works as a SKILL.md file. */
export function skillFile(slug: string): string {
  const pick = pickOf(slug); if (pick) return pickFile(pick);
  if (slug === "humanities") return peopleFile();
  if (slug.startsWith("hu-")) return subjectFile(slug.slice(3));
  if (!skill(slug)) return branchFile(slug);
  const k = skill(slug)!, words = wordsOf(slug), take = notes[slug], m = making(slug);
  const word = (id: string) => (id === "stack" ? m.stack ?? "the tools we agreed on" : `[${m.blanks.find((b) => b.id === id)?.label.replace(/\?$/, "").toLowerCase() ?? id}]`);
  return `---
name: ${slug}
description: Teaches the skills of the job "${small(k.name)}". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# ${k.name}

${k.line} A normal day: ${k.day}

From FreeSkills, free and open source: ${site.url}/tech/${slug}/

${firstPart(slug)}

## How to help

1. Begin with the six words above. Then ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place. Write a new one in bold and explain it the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

${k.foundations.map((f, i) => `${i + 1}. ${f.title}, ${f.by}: ${f.url}\n   About ${take[i].days} ${take[i].days === 1 ? "day" : "days"}, two hours a day. Must take: ${take[i].must.join("; ")}.${take[i].skip ? ` Leave for later: ${take[i].skip}.` : ""}`).join("\n")}

## What to read in the documentation

${docs[slug].map((d) => `### ${d.tool}\n${d.read.map(([t, u, why]) => `- ${t}${u !== null ? ` (${u || d.home})` : ""}: ${why}`).join("\n")}\n- Skip for now: ${d.skip}`).join("\n\n")}

## Keywords

A star marks a word that is often asked in interviews.

${wordList(slug)}

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

${m.steps.map((s, i) => `### ${i + 1}. ${s.title}\n${fill(s.prompt, word)}\n\nCheck: ${s.check}`).join("\n\n")}

${slug === "backend" ? `## Small projects first\n\n${ladder.map((x, i) => `${i + 1}. ${x.title} (${x.url}), about ${x.days}. Learn: ${x.learn.join("; ")}. Done when: ${x.done}.`).join("\n")}\n\n## Interview questions\n\nAsk one at a time. Wait for the answer, then compare it with the points.\n\n${interview.map((x) => `- ${x.q}\n  A good answer has: ${x.good.join("; ")}. Then ask: ${x.more}`).join("\n")}\n\nPractise SQL in the browser: ${site.url}/tech/backend/#ideas\n\n` : ""}## Open source to add to

${give[slug].map((g) => `- ${g.name} (https://github.com/${g.repo}): ${g.what}. ${g.first}.`).join("\n")}

## Practice, 15 minutes a day

${k.daily.map((d) => `- ${d}`).join("\n")}
`;
}
