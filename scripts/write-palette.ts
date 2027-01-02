/** Lists the lavenders that the styles and the drawings use, for the themes. With --check it only compares. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { contrast, ours, rolesOf, tint } from "../lib/tint";
import { themes } from "../content/themes";

const files = ["app", "components"].flatMap((d) => readdirSync(d, { recursive: true, encoding: "utf8" }).map((f) => `${d}/${f}`)).filter((f) => /\.(css|tsx)$/.test(f) && !f.includes("_languages"));
const svg = [...new Set(files.filter((f) => f.endsWith(".tsx")).flatMap((f) => [...readFileSync(f, "utf8").matchAll(/(?:fill|stroke|stopColor|stop-color)="(#[0-9a-f]{6})"/gi)].map((m) => m[1].toLowerCase())))].filter(ours).sort();
const list = [...new Set(files.flatMap((f) => (readFileSync(f, "utf8").match(/#[0-9a-f]{6}\b/gi) ?? []).map((h) => h.toLowerCase())))].filter(ours).sort(), text = `${JSON.stringify({ all: list, svg })}\n`, file = "lib/palette.json";
if (process.argv.includes("--check")) { if (readFileSync(file, "utf8") !== text) { console.error("lib/palette.json is old. Run: npm run colours"); process.exit(1); } } else writeFileSync(file, text);
const bad = themes.flatMap((t) => { const r = rolesOf(t), need: [string, string, string, number][] = [["text on the page", r.ink, r.page, 7], ["white on the button", "#ffffff", r.main, 4.5], ["main colour on soft", r.main, r.soft, 4.5], ["quiet text", tint("#5b5c66", t), r.page, 4.5], ["deep on line", r.deep, r.line, 4.5]]; return need.filter(([, a, b, n]) => contrast(a, b) < n).map(([what, a, b, n]) => `${t.name}: ${what} has ${contrast(a, b).toFixed(2)} and needs ${n}`); });
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`${list.length} tones of the site follow a theme, and the text of all ${themes.length} themes is easy to read`);
