/** What a visitor is looking for. It lives in the address, so a link, Back and a refresh all show the same list. */
export type Looking = { q: string; field: string; skill: string; where: string; platform: string };
export const nothing: Looking = { q: "", field: "", skill: "", where: "", platform: "" };
type Named = { id: string; name: string };
/** Everything an address may ask for. Anything else is ignored. */
export type Allowed = { field: Named[]; /** Skills or subjects, each inside one field. */ skill: (Named & { field: string })[]; where?: Named[]; platform?: Named[] };

/** Old and new names of the same city, and accents, should not hide a job. */
const twins: [RegExp, string][] = [[/\bbangalore\b/g, "bengaluru"], [/\bgurgaon\b/g, "gurugram"], [/\bbombay\b/g, "mumbai"], [/\bmadras\b/g, "chennai"], [/\bcalcutta\b/g, "kolkata"], [/\bfront[- ]end\b/g, "frontend"], [/\bback[- ]end\b/g, "backend"], [/\binternships?\b/g, "intern"]];
export const flat = (s: string) => twins.reduce((t, [from, to]) => t.replace(from, to), s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase());
/** Every word must be somewhere: "design bengaluru" finds a design job in Bengaluru. */
export const hits = (text: string, q: string) => { const t = flat(text); return flat(q).split(/[\s,]+/).filter(Boolean).every((w) => t.includes(w)); };

export function readLooking(search: string, ok: Allowed): Looking {
  const p = new URLSearchParams(search), one = (name: keyof Looking, list?: Named[]) => { const v = p.get(name) ?? ""; return list?.some((x) => x.id === v) ? v : ""; };
  const field = one("field", ok.field);
  return { q: (p.get("q") ?? "").replace(/\s+/g, " ").trimStart().slice(0, 60), field, skill: field ? one("skill", ok.skill.filter((s) => s.field === field)) : "", where: one("where", ok.where), platform: one("platform", ok.platform) };
}
export const toSearch = (l: Looking) => { const p = new URLSearchParams(); for (const k of ["q", "field", "skill", "where", "platform"] as const) { const v = k === "q" ? l.q.trim() : l[k]; if (v) p.set(k, v); } const s = p.toString(); return s ? `?${s}` : ""; };
