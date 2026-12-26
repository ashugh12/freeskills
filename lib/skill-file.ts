import { blanks as frontBlanks, steps as frontSteps } from "@/content/frontend/build";
import { blanks as backBlanks, steps as backSteps } from "@/content/backend/build";
import { deeps } from "@/content/deep";
import { blanksOf, stepsOf } from "@/content/deep/tools";
import { notes } from "@/content/foundation-notes";
import { docs, give } from "@/content/guide";
import { skill } from "@/content/skills";
import { fill, type Blank, type Step } from "@/lib/full-prompt";
import { site } from "@/lib/site";
import { wordsOf } from "@/lib/words";

function making(slug: string): { blanks: Blank[]; steps: Step[]; stack?: string } {
  const d = deeps[slug];
  return slug === "frontend" ? { blanks: frontBlanks, steps: frontSteps } : slug === "backend" ? { blanks: backBlanks, steps: backSteps } : { blanks: blanksOf(d.make.blanks), steps: stepsOf(d.make), stack: d.make.stack };
}

/** One skill as a single text, for any AI chat. It also works as a SKILL.md file. */
export function skillFile(slug: string): string {
  const k = skill(slug)!, words = wordsOf(slug), take = notes[slug], m = making(slug), names = ["Need to know", "Technical", "For building"];
  const word = (id: string) => (id === "stack" ? m.stack ?? "the tools we agreed on" : `[${m.blanks.find((b) => b.id === id)?.label.replace(/\?$/, "").toLowerCase() ?? id}]`);
  return `---
name: ${slug}
description: Teaches the skills of the job "${k.name.toLowerCase()}". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# ${k.name}

${k.line} A normal day: ${k.day}

From FreeSkills, free and open source: ${site.url}/tech/${slug}/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

${k.foundations.map((f, i) => `${i + 1}. ${f.title}, ${f.by}: ${f.url}\n   About ${take[i].days} ${take[i].days === 1 ? "day" : "days"}, two hours a day. Must take: ${take[i].must.join("; ")}.${take[i].skip ? ` Leave for later: ${take[i].skip}.` : ""}`).join("\n")}

## What to read in the documentation

${docs[slug].map((d) => `### ${d.tool}\n${d.read.map(([t, u, why]) => `- ${t}${u !== null ? ` (${u || d.home})` : ""}: ${why}`).join("\n")}\n- Skip for now: ${d.skip}`).join("\n\n")}

## Keywords

A star marks a word that is often asked in interviews.

${names.map((n, l) => `### ${n}\n${words.filter((x) => x.level === l).map((x) => `- ${x.w}${x.ask ? " *" : ""}: ${x.m}`).join("\n")}`).join("\n\n")}

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

${m.steps.map((s, i) => `### ${i + 1}. ${s.title}\n${fill(s.prompt, word)}\n\nCheck: ${s.check}`).join("\n\n")}

## Open source to add to

${give[slug].map((g) => `- ${g.name} (https://github.com/${g.repo}): ${g.what}. ${g.first}.`).join("\n")}

## Practice, 15 minutes a day

${k.daily.map((d) => `- ${d}`).join("\n")}
`;
}
