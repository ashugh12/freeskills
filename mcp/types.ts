/** The files under /data/ on the site. The helper reads them, so it needs no update when the content changes. */
export type SkillRow = { id: string; name: string; line: string; group: string; url: string; words: number; lessons: number };
export type Index = { skills: SkillRow[] };
export type WordRow = [skill: string, word: string, meaning: string, level: 0 | 1 | 2, interview: 0 | 1];
export type LessonRow = { skill: string; id: string; title: string; hook: string; url: string; text: string };
export type JobRow = { title: string; at: string; type: "contract" | "full-time" | "internship"; field: string; skills: string[]; place?: string; remote?: boolean; india: boolean; pay?: string; needs?: string; url: string; referral: boolean; seen: string };
