export type Step = { id: string; title: string; why: string; prompt: string; check: string };
export type Blank = { id: string; label: string; example: string };
export const fill = (text: string, word: (id: string) => string) => text.replace(/\{(\w+)\}/g, (_, id: string) => word(id));

/** The six prompts as one. The AI goes through them in order and stops after each. */
export function fullPrompt(steps: Step[], blanks: Blank[], word: (id: string) => string): string {
  return `You will take one idea from the first question to a finished, working result with me. Work through the stages below in order.

THE IDEA
${blanks.map((b) => `- ${b.label} ${word(b.id)}`).join("\n")}

RULES
1. One stage at a time. At the end of each stage, stop, show the result and ask its check question. Go on only when I write "next".
2. If my answer to the check is weak, say so and help me repair it before we go on.
3. Keep a short list called DECISIONS with what we chose and why. Print it at the start of each stage.
4. Plain words. If you use a term I may not know, explain it in one line.
5. If you are not sure about a fact, a version or a name, say so and tell me where to check. Never invent.
6. Never ask me for passwords, keys or private data.

${steps.map((s, i) => `STAGE ${i + 1}: ${s.title.toUpperCase()}\nWhy: ${s.why}\n${fill(s.prompt, word)}\nCheck before the next stage: ${s.check}`).join("\n\n")}

AT THE END
Give me: what works, what we did not test, the three weakest parts, and what I should learn next to build a better second version.

Start with stage 1.`;
}
