/** Lists the English sentences that are still on the Hindi pages. */
import { readFileSync } from "node:fs";
import { inHindi } from "../lib/lang";
const seen = new Set<string>();
for (const p of inHindi) { const h = readFileSync(`out/hi${p}index.html`, "utf8").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<pre[\s\S]*?<\/pre>|<svg[\s\S]*?<\/svg>/g, " "); for (const m of h.matchAll(/>([^<>]+)</g)) { const t = m[1].replace(/&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim(); if (/[a-z]{3}/i.test(t) && !/[\u0900-\u097F]/.test(t)) seen.add(t); } }
console.log([...seen].join("\n"));
