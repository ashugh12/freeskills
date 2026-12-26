import deText from "@/content/i18n/de-text.json";
import deUi from "@/content/i18n/de-ui.json";
import frText from "@/content/i18n/fr-text.json";
import frUi from "@/content/i18n/fr-ui.json";
import jaText from "@/content/i18n/ja-text.json";
import jaUi from "@/content/i18n/ja-ui.json";
import zhText from "@/content/i18n/zh-text.json";
import zhUi from "@/content/i18n/zh-ui.json";
import hiText from "@/content/i18n/hi-text.json";
import hiUi from "@/content/i18n/hi-ui.json";
import type { Lang } from "@/lib/lang";

const dicts: Partial<Record<Lang, Record<string, string>>> = { hi: { ...hiText, ...hiUi }, ja: { ...jaText, ...jaUi }, de: { ...deText, ...deUi }, fr: { ...frText, ...frUi }, zh: { ...zhText, ...zhUi } };
/** Never shown to people, or used as an address or a search. */
const keep = new Set(["url", "href", "slug", "id", "icon", "search", "kind", "platform", "repo", "prompt", "text", "label_", "tone", "ids", "goals", "until", "checked", "first_"]);
/** Goes through any piece of content and swaps every sentence we have in that language. The rest stays English. */
export function translate<X>(lang: Lang, x: X): X {
  if (lang === "en") return x;
  if (typeof x === "string") return (dicts[lang]?.[x] ?? x) as X;
  if (Array.isArray(x)) return x.map((y) => translate(lang, y)) as X;
  if (x && typeof x === "object" && Object.getPrototypeOf(x) === Object.prototype) return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, keep.has(k) ? v : translate(lang, v)])) as X;
  return x;
}
