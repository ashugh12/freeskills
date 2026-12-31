import { backs, plain } from "./kit";
import { colours, intos, musics, sizes } from "./film";
import { moduleOf, modules } from "./scenes";
import type { FilmPlan, Scene, Value } from "./types";

export type Verdict = { /** The film cannot be made until these are fixed. */ errors: string[]; /** It works, but would be better. */ advice: string[]; plan?: FilmPlan };
const near = (s: string, all: readonly string[]) => all.find((x) => x.includes(s) || s.includes(x));
const one = (v: unknown, all: readonly string[], where: string, e: string[]) => { if (v !== undefined && !all.includes(String(v))) e.push(`${where}: "${v}" does not exist. Choose ${all.join(", ")}.`); };
/** Seconds that people need: a moment to look, and a third of a second for each word. */
export const needs = (s: string) => { const n = plain(s).split(/\s+/).filter(Boolean).length; return n ? 0.5 + n * 0.28 : 0; };

/** Checks a storyboard the way a careful editor would. Says exactly what to change, so an AI app can repair it alone. */
export function check(raw: unknown): Verdict {
  const e: string[] = [], a: string[] = [], p = raw as FilmPlan;
  if (!p || typeof p !== "object" || Array.isArray(p)) return { errors: ["The storyboard must be an object with a title and scenes."], advice: a };
  if (typeof p.title !== "string" || !p.title.trim()) e.push("title: missing. Give the film a short name."); else if (p.title.length > 80) e.push("title: at most 80 letters.");
  one(p.shape, Object.keys(sizes), "shape", e); one(p.colour, colours, "colour", e); one(p.music, musics, "music", e);
  if (p.bpm !== undefined && !(typeof p.bpm === "number" && p.bpm >= 80 && p.bpm <= 160)) e.push("bpm: a number from 80 to 160. 120 is a good start.");
  if (!Array.isArray(p.scenes) || !p.scenes.length) { e.push("scenes: at least one is needed."); return { errors: e, advice: a }; }
  if (p.scenes.length > 40) { e.push(`scenes: at most 40. There are ${p.scenes.length}.`); return { errors: e, advice: a }; }
  const beat = 60 / (typeof p.bpm === "number" && p.bpm >= 80 && p.bpm <= 160 ? p.bpm : 120); let beats = 0; const clean: Scene[] = [];
  p.scenes.forEach((s, i) => {
    const w = `scene ${i + 1}`; if (!s || typeof s !== "object") return e.push(`${w}: must be an object.`);
    const m = moduleOf(String(s.use)); if (!m) { const n = near(String(s.use ?? ""), modules.map((x) => x.id)); return e.push(`${w}: there is no scene called "${s.use}".${n ? ` Did you mean ${n}?` : ""} There are: ${modules.map((x) => x.id).join(", ")}.`); }
    const q: Scene = { use: m.id }, b = s.beats ?? Math.min(m.beats[2], Math.max(m.beats[1], Math.ceil(needs(m.read({ ...s } as Record<string, Value>)) / beat))); if (typeof b !== "number" || !(b >= m.beats[0] && b <= m.beats[2])) e.push(`${w} (${m.id}): beats must be from ${m.beats[0]} to ${m.beats[2]}. ${m.beats[1]} is good.`); else { beats += b; q.beats = b; }
    one(s.tone, ["light", "dark", "colour"], `${w}: tone`, e); one(s.back, backs, `${w}: back`, e); one(s.into, intos, `${w}: into`, e);
    for (const k of ["tone", "back", "into"] as const) if (s[k] !== undefined) (q as Record<string, unknown>)[k] = s[k];
    for (const k of Object.keys(s)) if (!["use", "beats", "tone", "back", "into"].includes(k) && !(k in m.fields)) e.push(`${w} (${m.id}): it has no field "${k}". Its fields: ${Object.keys(m.fields).join(", ") || "none"}.`);
    for (const [k, d] of Object.entries(m.fields)) {
      const v = s[k] as Value | undefined, at = `${w} (${m.id}): ${k}`; if (v === undefined || v === "") { if (d.needed) e.push(`${at} is missing. ${d.about}, such as ${JSON.stringify(d.example)}.`); continue; }
      if (d.kind === "text") { if (typeof v !== "string") e.push(`${at} must be a text.`); else if (plain(v).length > d.most!) e.push(`${at} has ${plain(v).length} letters, and only ${d.most} fit.`); else q[k] = v.trim(); }
      else if (d.kind === "number") { const n = typeof v === "string" ? Number(v) : v; if (typeof n !== "number" || !Number.isFinite(n) || n < d.least! || n > d.most!) e.push(`${at} must be a number from ${d.least} to ${d.most}.`); else q[k] = n; }
      else if (d.kind === "list") { if (!Array.isArray(v) || v.some((x) => typeof x !== "string" || !x.trim())) e.push(`${at} must be a list of texts.`); else if (v.length < d.least! || v.length > d.most!) e.push(`${at} takes ${d.least} to ${d.most} items, and has ${v.length}.`); else { const long = v.find((x) => x.length > d.each!); if (long) e.push(`${at}: "${long}" is too long. At most ${d.each} letters each.`); else q[k] = v.map((x) => x.trim()); } }
    }
    if (m.id === "still-mark" && Array.isArray(s.pairs) && s.pairs.some((x) => String(x).trim().split(/\s+/).length !== 2)) e.push(`${w} (still-mark): each of the pairs needs exactly two words.`);
    if (m.id === "still-mark" && s.tone === "colour") e.push(`${w} (still-mark): use the tone light or dark. On a coloured ground, its quick cuts would flash.`);
    if (p.shape && p.shape !== "wide") { if (m.id === "typing" && plain(String(s.typed ?? "")).length > 26) e.push(`${w} (typing): on a ${p.shape} film, only 26 letters of typed can be read. There are ${plain(String(s.typed)).length}.`); if (m.id === "chart" && Array.isArray(s.bars) && s.bars.length > 4) e.push(`${w} (chart): a ${p.shape} film has room for 4 bars.`); }
    if (m.id === "chart" && Array.isArray(s.bars) && s.bars.some((x) => !/\d\s*$/.test(String(x)))) e.push(`${w} (chart): each bar needs a name and a number, such as "Notes 40".`);
    for (const [k, list] of [["chosen", s.options ?? s.cards ?? s.rows ?? s.bars]] as const) if (typeof s[k] === "number" && Array.isArray(list) && (s[k] as number) > list.length) e.push(`${w} (${m.id}): chosen is ${s[k]}, but there are only ${list.length}.`);
    if (typeof b === "number" && Number.isFinite(b)) { const has = b * beat, want = needs(m.read(s as Record<string, Value>)); if (want > has * 1.02) a.push(`${w} (${m.id}): people need about ${want.toFixed(1)} seconds to read it, and get ${has.toFixed(1)}. Use ${Math.min(m.beats[2], Math.ceil(want / beat))} beats or fewer words.`); }
    clean.push(q);
  });
  const sec = beats * beat; if (sec > 90) e.push(`The film takes ${Math.round(sec)} seconds. At most 90 are possible.`); else if (sec > 45) a.push(`The film takes ${Math.round(sec)} seconds. Most people leave before that. 15 to 30 is a good length.`);
  if (e.length) return { errors: e, advice: a };
  const ids = clean.map((s) => s.use); ids.forEach((x, i) => { if (i && x === ids[i - 1]) a.push(`scenes ${i} and ${i + 1} are both ${x}. Put another kind between them.`); }); if (clean.length > 2 && !ids.includes("end")) a.push("There is no last scene with a link. Add one of the kind end."); if (ids.includes("end") && ids.at(-1) !== "end") a.push("The scene end is not the last one.");
  if (clean.length > 4 && new Set(clean.map((s) => s.tone ?? moduleOf(s.use)!.tone ?? "light")).size === 1) a.push("All scenes have the same ground. One dark or coloured scene in the middle keeps people awake.");
  if (clean.length > 4 && clean.filter((s) => s.into && s.into !== "cut").length > clean.length * 0.6) a.push("Too many special changes. Most changes should be a plain cut on the beat.");
  if (new Set(clean.map((s) => s.into).filter((x) => x && x !== "cut")).size > 3) a.push("Use two or three kinds of changes, not more.");
  return { errors: e, advice: a, plan: { title: p.title.trim(), shape: p.shape ?? "wide", colour: p.colour ?? "violet", bpm: p.bpm ?? 120, music: p.music ?? "pulse", scenes: clean } };
}
