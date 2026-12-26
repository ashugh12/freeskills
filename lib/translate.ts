import ui from "@/content/i18n/hi-ui.json";
import text from "@/content/i18n/hi-text.json";
import type { Lang } from "@/lib/lang";

const dict: Record<string, string> = { ...(text as Record<string, string>), ...(ui as Record<string, string>) };
/** Never shown to people, or used as an address or a search. */
const keep = new Set(["url", "href", "slug", "id", "icon", "search", "kind", "platform", "repo", "prompt", "text", "label_", "tone", "ids", "goals", "until", "checked", "first_"]);
/** Goes through any piece of content and swaps every sentence we have in Hindi. The rest stays English. */
export function translate<X>(lang: Lang, x: X): X {
  if (lang === "en") return x;
  if (typeof x === "string") return (dict[x] ?? x) as X;
  if (Array.isArray(x)) return x.map((y) => translate(lang, y)) as X;
  if (x && typeof x === "object" && Object.getPrototypeOf(x) === Object.prototype) return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, keep.has(k) ? v : translate(lang, v)])) as X;
  return x;
}
