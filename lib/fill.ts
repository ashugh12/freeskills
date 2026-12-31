/** Fills the blanks of a prompt. Without an answer, the example stays. */
export const fill = (p: { text: string; blanks: [name: string, example: string][] }, own: Record<string, string> = {}) => p.text.replace(/\{([^{}\n]+)\}/g, (all, name: string) => { const b = p.blanks.find(([n]) => n === name); return b ? own[name]?.trim() || b[1] : all; });
