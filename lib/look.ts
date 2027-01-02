import palette from "@/lib/palette.json";
import { own, rolesOf, tint, toLch, type Look } from "@/lib/tint";

/** Which colours the visitor chose. It stays in this browser. A small script in app/layout.tsx puts the saved styles in place before the page is painted. */
const KEY = "freeskills-look", CSS = "freeskills-look-css", home = JSON.stringify(own);
let now = home, read = false;
const load = () => { if (!read && typeof window !== "undefined") { read = true; try { const x = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (x && Number.isFinite(x.hue) && Number.isFinite(x.strength)) now = JSON.stringify({ hue: x.hue, strength: x.strength }); } catch {} } return now; };
export const lookKey = () => load();
export const lookNow = (): Look => JSON.parse(load()) as Look;
export const isOwn = () => load() === home;
export const onLook = (f: () => void) => { addEventListener("look", f); return () => removeEventListener("look", f); };

const turn = (hex: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), x = Math.max(r, g, b), d = x - Math.min(r, g, b); return d ? 60 * (x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4) : 0; };
export function cssOf(look: Look): string {
  const r = rolesOf(look), main = tint("#6558ad", look), angle = Math.round(look.strength ? turn(main) - turn("#6558ad") : 0);
  return [`:root{${palette.all.map((h) => `--p-${h.slice(1)}:${h === "#17171b" ? r.ink : tint(h, look)}`).join(";")}}:root{--page:${r.page}}html{background:${r.page}}`,
    ...palette.svg.flatMap((h) => { const to = h === "#17171b" ? r.ink : tint(h, look); return [`[fill="${h}" i]{fill:${to}}`, `[stroke="${h}" i]{stroke:${to}}`, `[stop-color="${h}" i]{stop-color:${to}}`]; }),
    // Films and 3D pictures are ready-made, so they are turned as a whole.
    `canvas:not(.grid-bg):not([data-own]),.fx video,.fx img{filter:hue-rotate(${angle}deg) saturate(${Math.min(1.25, look.strength)})}`].join("\n");
}
function put(css: string) {
  let s = document.getElementById("look"); if (!css) { s?.remove(); return; }
  if (!s) { s = document.createElement("style"); s.id = "look"; document.head.append(s); } s.textContent = css;
}
export function setLook(look: Look) {
  read = true; now = JSON.stringify({ hue: look.hue, strength: look.strength }); const css = now === home ? "" : cssOf(look); put(css);
  try { if (css) { localStorage.setItem(KEY, now); localStorage.setItem(CSS, css); } else { localStorage.removeItem(KEY); localStorage.removeItem(CSS); } } catch {}
  dispatchEvent(new Event("look"));
}
/** The site may have new tones since the last visit, so the saved styles are written again. */
export const freshen = () => { if (!isOwn()) setLook(lookNow()); };
/** Any colour that somebody likes, as a theme. */
export const lookOf = (hex: string): Look => { const x = toLch(hex); return { hue: Math.round(x.h), strength: Math.round(Math.min(1.4, x.c / 0.131) * 100) / 100 }; };

/** Lets a drawing use the chosen colours. It changes the lavenders on their way into the picture, and nothing else. */
export function paintWith(g: CanvasRenderingContext2D) {
  const kept = new Map<string, string>(); let key = "";
  const to = (v: unknown): unknown => { if (typeof v !== "string" || isOwn()) return v; const see = /^rgba\((\d+), ?(\d+), ?(\d+), ?([\d.]+)\)$/.exec(v); if (see) return `${to(`#${see.slice(1, 4).map((n) => (+n).toString(16).padStart(2, "0")).join("")}`)}${Math.round(+see[4] * 255).toString(16).padStart(2, "0")}`; if (v[0] !== "#") return v; if (key !== now) { kept.clear(); key = now; } let x = kept.get(v); if (!x) kept.set(v, (x = v.toLowerCase() === "#17171b" ? rolesOf(lookNow()).ink : tint(v, lookNow()))); return x; };
  for (const name of ["fillStyle", "strokeStyle"] as const) { const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, name)!; Object.defineProperty(g, name, { configurable: true, get: () => d.get!.call(g), set: (v) => d.set!.call(g, to(v)) }); }
  for (const name of ["createLinearGradient", "createRadialGradient"] as const) { const make = CanvasRenderingContext2D.prototype[name] as (...a: number[]) => CanvasGradient; (g as unknown as Record<string, unknown>)[name] = (...a: number[]) => { const q = make.apply(g, a), add = q.addColorStop; q.addColorStop = (at, c) => add.call(q, at, to(c) as string); return q; }; }
}
