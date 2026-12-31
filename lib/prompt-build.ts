/** Puts a prompt together from clear parts. Used on the page and by the AI apps, so both give the same text. */
export type Picked = { name: string; line: string };
export type Parts = { role?: string; job: string; about?: string; words: Picked[]; limits: string[]; check: string[] };
export const MOST = 6;

/** What the AI should do. Each one says what a good answer has. */
export const jobs = [
  { id: "make", name: "Make it", text: "Make this for me:", more: "Give me a finished first version, not a plan." },
  { id: "explain", name: "Explain it", text: "Explain this to me:", more: "Start with one everyday example. Then give the exact version." },
  { id: "review", name: "Review it", text: "Review this:", more: "Name the three biggest problems first, each with where it is and how to fix it." },
  { id: "compare", name: "Compare", text: "Compare these for me:", more: "Use a table with the same points for each. Then say which one you would choose, and when you would choose the other." },
  { id: "fix", name: "Find the fault", text: "Help me to find the fault:", more: "Give me the most likely cause, one quick test that proves it, and only then the fix." },
  { id: "teach", name: "Test me", text: "Test me on this:", more: "Ask one question at a time and wait for my answer. After five questions, tell me what to study next." },
] as const;
export type JobId = (typeof jobs)[number]["id"];

const end = (s: string) => (/[.!?:"]$/.test(s) ? s : `${s}.`);
export function buildPrompt(id: JobId, p: Parts): string {
  const j = jobs.find((x) => x.id === id) ?? jobs[0];
  return [
    p.role && `You are helping me with ${p.role}.`,
    `${j.text} ${end(p.job.trim() || "{what you need, in one sentence}")}`,
    p.about?.trim() && `What you should know:\n${p.about.trim()}`,
    p.words.length > 0 && `Use these exactly as I describe them:\n${p.words.map((w) => `- ${w.line.toLowerCase().startsWith(w.name.toLowerCase()) ? w.line : `${w.name}: ${w.line}`}`).join("\n")}`,
    p.limits.length > 0 && `Limits:\n${p.limits.map((x) => `- ${end(x)}`).join("\n")}`,
    j.more,
    p.check.length > 0 && `Before you answer, check:\n${p.check.map((x) => `- ${end(x)}`).join("\n")}`,
  ].filter(Boolean).join("\n\n");
}
