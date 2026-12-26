/** Languages of the site. English lives at the root, the others under their own address. */
export type Lang = "en" | "hi";
export const langs: { id: Lang; name: string; ask: string; yes: string; no: string }[] = [
  { id: "en", name: "English", ask: "Read this in English?", yes: "Yes, in English", no: "No, thanks" },
  { id: "hi", name: "हिन्दी", ask: "यह page हिन्दी में भी है। हिन्दी में पढ़ें?", yes: "हाँ, हिन्दी में", no: "नहीं, English ठीक है" },
];
/** Pages that exist in Hindi. Every other link leads to the English page. */
export const inHindi = ["/", "/learn/", "/tech/", "/tech/frontend/", "/tech/frontend/words/"];
export const langOf = (path: string): Lang => (path === "/hi" || path.startsWith("/hi/") ? "hi" : "en");
/** The address without its language. */
export const bare = (path: string) => (langOf(path) === "hi" ? path.slice(3) || "/" : path);
/** The same page in another language, or null when it does not exist yet. */
export const twin = (path: string, to: Lang) => { const p = bare(path); return to === "en" ? p : inHindi.includes(p) ? `/hi${p}` : null; };
/** Keeps somebody in their language when the next page has it. */
export const follow = (lang: Lang, href: string) => { if (lang === "en" || !href.startsWith("/")) return href; const at = href.search(/[?#]/), p = at < 0 ? href : href.slice(0, at); return inHindi.includes(p) ? `/hi${href}` : href; };
/** For the head of a page: where its other languages are. */
export const languages = (root: string, path: string) => ({ canonical: `${root}${path}`, languages: { en: `${root}${bare(path)}`, hi: `${root}/hi${bare(path)}`, "x-default": `${root}${bare(path)}` } });
