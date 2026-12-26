/** Lists the English sentences that are still on the pages of a language. Usage: npm run left -- hi */
import { readFileSync } from "node:fs";
import { shared } from "../lib/lang";
const id = process.argv[2] ?? "hi", seen = new Set<string>(), read = (p: string) => readFileSync(p, "utf8").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<pre[\s\S]*?<\/pre>|<svg[\s\S]*?<\/svg>/g, " "), texts = (h: string) => [...h.matchAll(/>([^<>]+)</g)].map((m) => m[1].replace(/&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim());
for (const p of shared) { const english = new Set(texts(read(`out${p}index.html`))); for (const t of texts(read(`out/${id}${p}index.html`))) if (/[a-z]{3}/i.test(t) && english.has(t)) seen.add(t); }
console.log([...seen].join("\n"));
