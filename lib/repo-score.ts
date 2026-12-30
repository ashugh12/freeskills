/** Three scores for a repository, from 0 to 10. All of them come from things that a program can count.
 *  The same rules run when we build the phone book, and in the browser for a live search. */
export type Facts = { repo: string; about: string; topics: string[]; licence: string | null; stars: number; paths: string[]; readme: string };
export type Entry = { repo: string; about: string; stars: number; licence: string | null; relevance: number; depth: number; structure: number; ours?: true; guides?: number; start: string; startIs: "folder" | "file" };

const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();
/** The word must stand alone, or have a small ending. So "rag" does not match "storage", and "react" does not match "reactive". */
const rule = (term: string) => new RegExp(`(?<= |^)${words(term).replace(/[+]/g, "\\+")}(s|es|js)?(?= |$)`, "g");
const times = (text: string, term: string) => words(text).match(rule(term))?.length ?? 0;
const has = (text: string, term: string) => times(text, term) > 0;
const up = (n: number, full: number) => Math.min(1, Math.log1p(n) / Math.log1p(full));
const round = (n: number) => Math.round(n * 10) / 10;

const CODE = /\.(py|ipynb|js|jsx|mjs|ts|tsx|go|rs|java|kt|swift|c|h|cc|cpp|hpp|cu|cs|rb|php|scala|sql|sh|sol|zig|r|jl|lua|dart|vue|svelte|tf|v|sv|ino|gd)$/i;
const TEXT = /\.(md|mdx|rst|ipynb|adoc|qmd)$/i;
const TESTS = /(^|\/)(tests?|__tests__|spec)\/|[._-](test|spec)\.\w+$|(^|\/)test_[^/]+$/i;
const SHOW = /(^|\/)(examples?|tutorials?|cookbooks?|notebooks?|demos?|samples?|quickstarts?|lessons?|exercises?|guides?)\//i;

export const relevance = (f: Pick<Facts, "repo" | "about" | "topics" | "readme">, terms: string[]) => {
  const any = (text: string) => terms.some((t) => has(text, t));
  const seen = Math.max(0, ...terms.map((t) => times(f.readme, t)));
  return round((any(f.repo.replace("/", " ")) ? 2.5 : 0) + (f.topics.some(any) ? 2 : 0) + (any(f.about) ? 2.5 : 0) + (any(f.readme.slice(0, 1500)) ? 1 : 0) + 2 * Math.min(1, seen / 30));
};
export const depth = ({ paths, readme }: Pick<Facts, "paths" | "readme">) => {
  const n = (r: RegExp) => paths.filter((p) => r.test(p)).length;
  return round(3 * up(n(CODE), 3000) + 2.5 * up(n(TEXT), 600) + 2 * up(n(SHOW), 300) + 1.5 * Math.min(1, readme.split(/\s+/).length / 3000) + up(n(TESTS), 500));
};
export const structure = ({ paths, readme, licence }: Pick<Facts, "paths" | "readme" | "licence">) => {
  const n = (r: RegExp) => paths.filter((p) => r.test(p)).length, root = new Set(paths.map((p) => p.split("/")[0])).size;
  return round(1.5 * Math.min(1, (readme.match(/^#{1,4} .+/gm)?.length ?? 0) / 12) + (/```/.test(readme) ? 0.5 : 0) + (/\b(install|quick ?start|getting started)/i.test(readme) ? 0.5 : 0) + 2 * up(n(/^(docs?|documentation|website)\//i), 60) + 1.5 * up(n(SHOW), 30) + up(n(TESTS), 30) + (licence ? 1 : 0) + (n(/(^|\/)contributing(\.\w+)?$/i) ? 0.5 : 0) + (n(/^\.github\/workflows\//) ? 0.5 : 0) + (root <= 15 ? 1 : root <= 30 ? 0.5 : 0));
};
/** The place to open first: a folder with examples, then the docs, then the README. */
const first = (paths: string[]): [string, Entry["startIs"]] => {
  for (const r of [/^(quickstarts?|tutorials?|lessons?|examples?|cookbooks?|notebooks?|guides?|samples?|demos?)\//i, /^(docs?)\//i]) { const p = paths.find((x) => r.test(x)); if (p) return [p.split("/")[0], "folder"]; }
  return [paths.find((p) => /^readme(\.\w+)?$/i.test(p)) ?? "", "file"];
};
/** Lists and articles by other people about this very word are worth up to 2 of the 10 points. */
export const recommended = (e: Entry, guides: number): Entry => ({ ...e, relevance: round(e.relevance * 0.8 + 2 * Math.min(1, guides / 5)), ...(guides ? { guides } : {}) });
export const total = (e: Pick<Entry, "relevance" | "depth" | "structure">) => 0.4 * e.relevance + 0.3 * e.depth + 0.3 * e.structure;
export const entry = (f: Facts, terms: string[]): Entry => { const [start, startIs] = first(f.paths); return { repo: f.repo, about: f.about, stars: f.stars, licence: f.licence, relevance: relevance(f, terms), depth: depth(f), structure: structure(f), start, startIs }; };
/** What we picked by hand comes first, in our own order: the best place to begin is on top. */
export const best = (a: Entry, b: Entry) => +!!b.ours - +!!a.ours || (a.ours ? 0 : total(b) - total(a) || b.stars - a.stars);
/** Relevant enough, best first, never more than ten. */
export const topTen = (list: Entry[], least = 4) => { const ours = list.filter((e) => e.ours).slice(0, 10); return [...ours, ...list.filter((e) => !e.ours && e.relevance >= least).sort(best).slice(0, 10 - ours.length)].sort(best); };
