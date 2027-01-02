import { firstWords, jobWords } from "@/content/first-words";
import { listOf } from "@/lib/list-of";
import type { Word } from "@/lib/words";

/** The words that come before everything else, on the page and in an AI app. */
export function firstOf(slug: string): Word[] {
  const all = listOf(slug), want = firstWords[slug]; if (!want) throw new Error(`no first words for ${slug}`);
  return want.map((w) => { const x = all.find((y) => y.w === w); if (!x) throw new Error(`${slug}: the first word "${w}" is not in its list`); return x; });
}
const rows = (list: [string, string][]) => list.map(([w, m], i) => `${i + 1}. **${w}**: ${m}`).join("\n");
export const firstTitle = "Six words first";
/** The part of a skill file that an AI reads, and says, before anything else. */
export const firstPart = (slug: string) => `## ${firstTitle}\n\nIf somebody asks what this skill is about, or is new to it, begin here. Write each word in bold and explain it with one example from daily life. Then ask which words are new. Teach those before the path.\n\n${rows(firstOf(slug).map((x) => [x.w, x.m]))}`;
export const jobPart = (name: string) => `## ${firstTitle}\n\nIf somebody asks what this skill is about, begin here. Write each word in bold and explain it. If they come with a job, start the job, and explain each word the first time you use it.\n\n${rows(jobWords[name])}`;
