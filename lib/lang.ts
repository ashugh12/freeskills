/** Languages of the site. English lives at the root, the others under their own address. */
export type Lang = "en" | "hi" | "ja" | "de" | "fr" | "zh";
type Info = { id: Lang; name: string; ask: string; yes: string; no: string; zones: string[] };
/** Languages are off for now: the site is in English only. To switch one on again, take away the // here and follow app/_languages/README.md. */
export const langs: Info[] = [
  { id: "en", name: "English", ask: "Read this in English?", yes: "Yes, in English", no: "No, thanks", zones: [] },
  // { id: "hi", name: "हिन्दी", ask: "यह page हिन्दी में भी है। हिन्दी में पढ़ें?", yes: "हिन्दी में पढ़ें", no: "नहीं, English ठीक है", zones: ["Asia/Kolkata", "Asia/Calcutta"] },
  // { id: "ja", name: "日本語", ask: "このページは日本語でも読めます。日本語で読みますか？", yes: "日本語で読む", no: "英語のままでよい", zones: ["Asia/Tokyo"] },
  // { id: "de", name: "Deutsch", ask: "Diese Seite gibt es auch auf Deutsch. Auf Deutsch lesen?", yes: "Auf Deutsch lesen", no: "Nein, Englisch passt", zones: ["Europe/Berlin", "Europe/Vienna"] },
  // { id: "fr", name: "Français", ask: "Cette page existe aussi en français. La lire en français ?", yes: "Lire en français", no: "Non, l'anglais me va", zones: ["Europe/Paris"] },
  // { id: "zh", name: "中文", ask: "这个页面也有中文版。用中文阅读吗？", yes: "用中文阅读", no: "不用，英文就好", zones: ["Asia/Shanghai"] },
];
/** The pages every language has, and the languages that have the keywords of every skill. */
export const shared = ["/", "/learn/", "/tech/", "/tech/frontend/", "/tech/frontend/words/"];
export const allWords: Lang[] = ["hi"];
const words = /^\/tech\/[\w-]+\/words\/$/, skill = /^\/tech\/[\w-]+\/$/;
export const has = (lang: Lang, path: string) => lang === "en" || shared.includes(path) || (allWords.includes(lang) && words.test(path));
export const langOf = (path: string): Lang => langs.find((l) => l.id !== "en" && (path === `/${l.id}` || path.startsWith(`/${l.id}/`)))?.id ?? "en";
/** The address without its language. */
export const bare = (path: string) => (langOf(path) === "en" ? path : path.slice(3) || "/");
/** The same page in another language. A skill that is not translated yet leads to its keywords. Null when there is nothing. */
export const twin = (path: string, to: Lang) => {
  const p = bare(path);
  if (to === "en") return p;
  if (has(to, p)) return `/${to}${p}`;
  return skill.test(p) && has(to, `${p}words/`) ? `/${to}${p}words/` : null;
};
/** Keeps somebody in their language when the next page has it. */
export const follow = (lang: Lang, href: string) => { if (lang === "en" || !href.startsWith("/")) return href; const at = href.search(/[?#]/), p = at < 0 ? href : href.slice(0, at), to = twin(p, lang); return to ? to + (at < 0 ? "" : href.slice(at)) : href; };
/** For the head of a page: where its other languages are. */
export const languages = (root: string, path: string) => {
  const p = bare(path), there = langs.filter((l) => has(l.id, p));
  return { canonical: `${root}${path}`, ...(there.length > 1 ? { languages: { ...Object.fromEntries(there.map((l) => [l.id, `${root}${twin(p, l.id)}`])), "x-default": `${root}${p}` } } : {}) };
};
/** The language to offer: the first one of the browser that we have, else the one of the clock. English is offered to nobody. */
export const guess = (browser: readonly string[], zone: string): Lang | null => {
  for (const b of browser) { const id = b.slice(0, 2).toLowerCase(); if (id !== "en" && langs.some((l) => l.id === id)) return id as Lang; }
  return langs.find((l) => l.zones.includes(zone))?.id ?? null;
};
