import { names } from "@/content/ux/names";
import { sketchCss } from "@/content/ideas/draw";
import { base, calm, rules, tokens, type Piece } from "@/content/ux/kit";

/** The kit as one style sheet, for our own pages. */
export const kitCss = `.ux{${tokens.map(([k, v]) => `--${k}:${v}`).join(";")}}${base}${rules.map(([c, r]) => r.replace(/&/g, `:where(.ux) .${c}`)).join("")}${sketchCss}`;
/** The rules that one piece needs, and nothing else. */
const used = (p: Piece) => { const all = `${p.html} ${p.js ?? ""}`, names = new Set([...all.matchAll(/class(?:Name)?\s*=\s*\\?["']([^"'\\]+)/g)].flatMap((m) => m[1].split(/\s+/)).concat([...all.matchAll(/(?:toggle|add)\("([\w-]+)"/g)].map((m) => m[1]))); return rules.filter(([c]) => names.has(c)).map(([c, r]) => r.replace(/&/g, `.${c}`)); };
/** One rule in each line, so that people can read and change it. */
const neat = (css: string) => { let deep = 0, out = ""; for (const ch of css) { if (ch === "{") { deep++; out += " { "; } else if (ch === "}") { deep--; out += deep ? " } " : " }\n"; } else if (ch === ";") out += "; "; else out += ch; } return out.replace(/ +/g, " ").trim(); };
export const cssOf = (p: Piece) => { const body = [...used(p), p.css ?? ""].join(""), all = body + p.html, t = tokens.filter(([k]) => all.includes(`var(--${k})`) || base.includes(`var(--${k})`)); return `.ux { ${t.map(([k, v]) => `--${k}: ${v}`).join("; ")} }\n${neat(base)}\n${neat(body)}\n${neat(calm)}`; };
/** A whole page that runs alone. */
export const codeOf = (p: Piece, moves = false) => `<!doctype html>\n<html lang="en">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${p.name}</title>\n<style>\nbody { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 16px; box-sizing: border-box }\n#piece { width: 100%; display: grid; grid-template-columns: minmax(0, max-content); justify-content: center }\n${cssOf(p)}\n</style>\n\n${moves ? "<!-- The class \"on\" starts the movement. It repeats so that you can study it. To see it once, change \"infinite\" to \"1\" in the styles. -->\n" : ""}<div class="ux${moves ? " on" : ""}" id="piece">\n${p.html.replace(/></g, ">\n<").replace(/\n(<\/(?:b|span|a|button|i|p|h\d|label|li|path|circle|rect|svg|summary|legend|option|td|th|kbd|sup|text)>)/g, "$1")}\n</div>\n${p.js ? `\n<script>\nconst root = document.getElementById("piece");\n${p.js}\n</script>\n` : ""}</html>\n`;
/** The whole prompt. It needs neither the code nor this page. */
export const promptOf = (p: Piece) => `Build ${p.group === "Whole screens" ? "one whole screen" : p.group === "Parts of a page" ? "one part of a web page" : "one interface part"}: ${p.name.toLowerCase()}${names[p.id] ? ` (also called ${names[p.id]})` : ""}. ${p.line}

Where I use it: {where you use it}
What it is about: {what it is about}

How it works, exactly:
${p.does}

Look:
- Quiet and clear. White, almost black text, and one accent colour: {your main colour}.
- One typeface. Text at least 15 pixels. Normal letters, never whole words in capitals.
- Corners of 12 to 18 pixels, thin borders, and a shadow only on things that float.
- Do not put a box inside a box. No emoji as icons, no gradients, no small labels above titles.

It must have:
- All states: normal, pointed at, focused, pressed, switched off, and with a mistake if it can have one.
- Targets of at least 44 pixels, and use with the keyboard alone.
- Names for screen readers, and contrast that people can read in the sun.
- Movement only where it explains something, under 0.3 seconds, and none when people ask for less.
- Real words. If you miss a fact, leave a clear gap. Do not invent numbers, names or reviews.

Use the framework and the style that my project already has. Without a project, give me one HTML file without libraries.
Then try it at 360 pixels, with the keyboard, and with very long words. Fix what breaks, and tell me in two lines what I can change.`;
export const blanks: [string, string][] = [["where you use it", "a page of my website"], ["what it is about", "use the words from your idea"], ["your main colour", "soft violet #6558AD"]];

export const motionPrompt = (p: Piece) => `Build one movement for a web page: ${p.name.toLowerCase()}. ${p.line}

What moves: {what moves}
Where: {where it is}

How it moves, exactly:
${p.does}

Look:
- Quiet and clear. White, almost black text, and one accent colour: {your main colour}.
- No gradients that only decorate, no glow, no blur except where the movement above asks for it.

Rules for the movement:
- Move only position, size, turn and transparency, so that slow phones keep up.
- ${p.group === "Backgrounds" ? "It repeats without a visible beginning or end, slowly, and never fights with the text on it." : p.group === "Waiting" ? "It repeats only while people really wait, and stops at once when the thing is ready." : "It plays once, when it comes on the screen or when somebody uses it. It does not repeat."}
- Without the movement, the page shows the finished picture. Nothing is hidden for people who ask for less motion.
- Use CSS alone if it is enough. Add a library only if my project already has one.

Without a project, give me one HTML file that I can open.
Then play it at quarter speed, look at the first and the last moment, and fix every jump. Tell me in two lines which numbers I can change.`;
export const motionBlanks: [string, string][] = [["what moves", "use the example above"], ["where it is", "a page of my website"], ["your main colour", "soft violet #6558AD"]];
