/** The files under /data/ on the site. The helper reads them, so it needs no update when the content changes. */
export type SkillRow = { id: string; name: string; line: string; group: string; url: string; words: number; lessons: number };
/** A skill that does a job, with all its files. */
export type DoRow = { name: string; title: string; line: string; page: string; ask: string; files: Record<string, string> };
export type Index = { skills: SkillRow[] };
export type WordRow = [skill: string, word: string, meaning: string, level: 0 | 1 | 2, interview: 0 | 1];
export type LessonRow = { skill: string; id: string; title: string; hook: string; url: string; text: string };
export type JobRow = { title: string; at: string; type: "contract" | "full-time" | "internship"; field: string; skills: string[]; place?: string; remote?: boolean; india: boolean; pay?: string; needs?: string; url: string; referral: boolean; seen: string };
export type EffectRow = { id: string; kind: "website" | "video"; group: string; name: string; also?: string; means: string; line: string; use: string; not: string; /** The whole prompt, with {blanks}. */ text: string; blanks: [name: string, example: string][]; url: string; film: string };
export type PromptRow = { id: string; kind: "website" | "video"; name: string; line: string; uses: string[]; blanks: [name: string, example: string][]; text: string; url: string };
export type PromptBook = { effects: EffectRow[]; prompts: PromptRow[] };
/** One part of the UX library or the motion library, with code that runs alone. */
export type PartRow = { id: string; kind: "ux" | "motion" | /** Only a picture and a prompt. */ "idea"; group: string; name: string; /** Other names for it. */ also?: string; line: string; use: string; does: string; url: string; code: string; text: string; blanks: [name: string, example: string][] };
