import type { Colour, Palette, Shot, Tone, Value } from "./types";

export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const at = (t: number, from: number, take: number) => cl((t - from) / take);
export const out = (x: number) => 1 - (1 - x) ** 4;
export const io = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
/** Goes a little too far and comes back. */
export const back = (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
export const mix = (a: number, b: number, x: number) => a + (b - a) * x;
/** The same "random" number for the same seed, so a frame always looks the same. */
export const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const TAU = Math.PI * 2;

const shades: Record<Colour, [string, string, string, string, string, string]> = {
  violet: ["#f3f1fb", "#dfdaf4", "#b9afe6", "#8f83cc", "#6558ad", "#17171b"],
  coral: ["#fbf3f0", "#fadcd3", "#f5b09d", "#ea7d62", "#c94a2e", "#1c1716"],
  blue: ["#f0f4fc", "#d6e2fa", "#a3bff2", "#6a93e6", "#2f5cc0", "#14181f"],
  green: ["#f0f7f3", "#d3ebde", "#98d0b4", "#57ab84", "#1f7a53", "#141a17"],
  ink: ["#f5f5f6", "#e2e2e6", "#bcbcc4", "#85858f", "#3a3a42", "#17171b"],
};
export function paletteOf(colour: Colour, tone: Tone): Palette {
  const [pale, a1, a2, a3, a4, ink] = shades[colour];
  if (tone === "dark") return { bg: ink, card: "#3d3c49", ink: "#ffffff", soft: "#b9b8c4", line: "#3b3a45", a1: a4, a2: a3, a3: a2, a4: a2, on: ink, dark: true };
  if (tone === "colour") return { bg: a4, card: "#ffffff", ink: "#ffffff", soft: a1, line: a3, a1: a3, a2, a3: a1, a4: "#ffffff", on: a4, dark: true };
  return { bg: pale, card: "#ffffff", ink, soft: "#5c5d68", line: a1, a1, a2, a3, a4, on: "#ffffff", dark: false };
}

export const SANS = `"Studio Sans", "Instrument Sans Variable", "Anek Devanagari Variable", system-ui, sans-serif`;
export const SERIF = `"Studio Serif", "Instrument Serif", Georgia, serif`;
type C = CanvasRenderingContext2D;
export const text = (f: Record<string, Value>, k: string) => String(f[k] ?? "");
export const list = (f: Record<string, Value>, k: string) => (Array.isArray(f[k]) ? (f[k] as string[]) : []);
export const plain = (s: string) => s.replace(/\*/g, "");

export const box = (c: C, x: number, y: number, w: number, h: number, r: number, fill?: string, line?: string, lw = 1) => { if (w <= 0 || h <= 0) return; c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw; c.stroke(); } };
export const dot = (c: C, x: number, y: number, r: number, fill: string) => { if (r <= 0) return; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill(); };
export const path = (c: C, pts: [number, number][], line: string, lw: number, part = 1) => { if (part <= 0) return; const l = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let left = l.reduce((a, b) => a + b, 0) * part; c.beginPath(); c.moveTo(...pts[0]); for (let i = 0; i < l.length && left > 0; i++) { const k = Math.min(1, left / (l[i] || 1)); c.lineTo(mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)); left -= l[i]; } c.strokeStyle = line; c.lineWidth = lw; c.lineCap = c.lineJoin = "round"; c.stroke(); };
export const lift = (c: C, u: number, dark: boolean, f: () => void, k = 1) => { c.save(); c.shadowColor = dark ? "rgba(0,0,0,.45)" : "rgba(45,38,95,.2)"; const m = c.getTransform(), z = Math.hypot(m.a, m.b); /* Shadows ignore the scale of the canvas, so it is added here. */ c.shadowBlur = u * 5 * k * z; c.shadowOffsetY = u * 1.8 * k * z; f(); c.restore(); };
export const put = (c: C, x: number, y: number, scale: number, turn: number, f: () => void, alpha = 1) => { if (scale <= 0 || alpha <= 0) return; c.save(); c.translate(x, y); c.rotate(turn); c.scale(scale, scale); c.globalAlpha *= cl(alpha); f(); c.restore(); };
export const inside = (c: C, shape: () => void, f: () => void) => { c.save(); c.beginPath(); shape(); c.clip(); f(); c.restore(); };

export type Word = { s: string; star: boolean };
/** *Words between stars* are set in the slanted letters. */
export const words = (s: string): Word[] => { let star = false; return s.split(/\s+/).filter(Boolean).map((w) => { const opens = w.startsWith("*"), closes = w.length > 1 && /\*[.,!?;:]*$/.test(w); if (opens) star = true; const r = { s: w.replace(/\*/g, ""), star }; if (closes) star = false; return r; }).filter((w) => w.s); };
export const font = (z: number, star = false, weight = 700) => (star ? `italic 400 ${z * 1.1}px ${SERIF}` : `${weight} ${z}px ${SANS}`);
export const wide = (c: C, s: string, z: number, star = false, weight = 700) => { c.font = font(z, star, weight); return c.measureText(s).width; };
export type Line = { words: (Word & { x: number; w: number })[]; w: number };
const lay = (c: C, ws: Word[], z: number, most: number, weight: number): Line[] => { const lines: Line[] = []; let l: Line = { words: [], w: 0 }; const gap = z * 0.25; for (const w of ws) { const n = wide(c, w.s, z, w.star, weight); if (l.words.length && l.w + gap + n > most) { lines.push(l); l = { words: [], w: 0 }; } const x = l.words.length ? l.w + gap : 0; l.words.push({ ...w, x, w: n }); l.w = x + n; } if (l.words.length) lines.push(l); return lines; };
/** Finds the largest size at which the words fit, so nothing is ever cut off. The last line never holds one lonely short word if that can be avoided. */
export function fit(c: C, s: string | Word[], z: number, most: number, rows: number, weight = 700): { lines: Line[]; z: number } {
  const ws = typeof s === "string" ? words(s) : s; let k = z;
  for (;;) { const lines = lay(c, ws, k, most, weight); if ((lines.length <= rows && lines.every((l) => l.w <= most)) || k < 8) { if (lines.length > 1 && lines.at(-1)!.words.length === 1 && lines.at(-1)!.w < most * 0.35) { for (let m = most * 0.95; m > most * 0.5; m -= most * 0.05) { const t = lay(c, ws, k, m, weight); if (t.length === lines.length && (t.at(-1)!.words.length > 1 || t.at(-1)!.w > m * 0.35)) return { lines: t, z: k }; if (t.length > lines.length) break; } } return { lines, z: k }; } k *= 0.95; }
}
type Say = { x: number; y: number; z: number; most: number; rows?: number; color: string; star?: string; align?: "center" | "left"; weight?: number; /** Seconds since the first word starts. Without it, the words stand still. */ t?: number; gap?: number; lead?: number; /** "middle": y is the centre of all lines. "top": y is the top. */ from?: "middle" | "top" };
/** Writes a sentence. Each word rises into its place after the one before it. Returns the height it takes. */
export function say(c: C, s: string, o: Say): number {
  const { lines, z } = fit(c, s, o.z, o.most, o.rows ?? 2, o.weight), lead = z * (o.lead ?? 1.12), all = lead * lines.length, y0 = (o.from === "top" ? o.y : o.y - all / 2) + lead * 0.5; let n = 0;
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  lines.forEach((l, i) => { const x0 = o.align === "left" ? o.x : o.x - l.w / 2; for (const w of l.words) { const p = o.t === undefined ? 1 : at(o.t, n * (o.gap ?? 0.07), 0.42), q = out(p); n++; if (p <= 0) continue; c.save(); c.globalAlpha *= cl(p * 2.2); c.font = font(z, w.star, o.weight ?? 700); c.fillStyle = w.star ? o.star ?? o.color : o.color; c.fillText(w.s, x0 + w.x, y0 + i * lead + z * 0.34 + (1 - q) * z * 0.55); c.restore(); } });
  return all;
}
/** One line in the middle of a point. */
export const mid = (c: C, s: string, x: number, y: number, z: number, color: string, weight = 700, most?: number, align: CanvasTextAlign = "center") => { let k = z; const w = wide(c, s, k, false, weight); if (most && w > most) k *= most / w; c.font = font(k, false, weight); c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y + k * 0.35); };

/** Our small mark: two cards and a corner. Without a letter it is the FreeSkills logo: four small squares. People can put their own letter in it. */
export const mark = (c: C, x: number, y: number, z: number, letter: string, P: Palette, turn = 0, scale = 1) => put(c, x, y, scale, turn, () => { lift(c, z / 14, P.dark, () => box(c, -z / 2, -z / 2, z, z, z * 0.26, P.dark ? "#ffffff" : P.ink)); if (letter) return mid(c, letter.slice(0, 2), 0, z * 0.02, z * 0.52, P.dark ? P.on : "#ffffff"); const q = z / 4, s = z / 32; for (const [i, j, a] of [[0, 0, 1], [1, 0, 0.75], [0, 1, 0.75], [1, 1, 0.45]]) { c.save(); c.globalAlpha *= a; box(c, -9 * s + i * 10 * s, -9 * s + j * 10 * s, q, q, q * 0.31, P.dark ? P.on : "#ffffff"); c.restore(); } });
const u8 = (c: C) => 5 * Math.hypot(c.getTransform().a, c.getTransform().b);
export const pointer = (c: C, x: number, y: number, z: number, press = 0) => put(c, x, y, z / 20 * (1 - press * 0.12), 0, () => { c.beginPath(); ([[0, 0], [0, 17], [4, 13.4], [6.8, 19.6], [9.6, 18.4], [6.9, 12.4], [12.2, 12.2]] as const).forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.lineJoin = "round"; c.lineWidth = 3.4; c.strokeStyle = "#fff"; c.shadowColor = "rgba(0,0,0,.3)"; c.shadowBlur = u8(c); c.stroke(); c.shadowColor = "transparent"; c.fillStyle = "#17171b"; c.fill(); });
export const ripple = (c: C, x: number, y: number, z: number, p: number, color: string) => { if (p <= 0 || p >= 1) return; c.save(); c.globalAlpha *= 1 - p; c.beginPath(); c.arc(x, y, z * (0.3 + out(p)), 0, TAU); c.lineWidth = z * 0.12 * (1 - p); c.strokeStyle = color; c.stroke(); c.restore(); };
export const tick = (c: C, x: number, y: number, z: number, p: number, color: string) => path(c, [[x - z * 0.42, y + z * 0.02], [x - z * 0.1, y + z * 0.32], [x + z * 0.46, y - z * 0.34]], color, z * 0.17, p);

/** Drawn pictures, for films without photos. Each has one clear shape. */
export const pictures = ["hills", "sea", "town", "cup", "plant", "road", "moon", "fruit"] as const;
export const picture = (c: C, n: number, x: number, y: number, w: number, h: number, r: number, P: Palette, colours: [string, string, string, string]) => inside(c, () => c.roundRect(x, y, w, h, r), () => {
  const [a, b, d, e] = colours, white = "#ffffff", ink = P.dark ? "#17171b" : P.ink, k = ((n % 8) + 8) % 8, m = Math.min(w, h), X = x + w / 2, Y = y + h / 2, wave = (yy: number, amp: number, f: number, col: string) => { c.beginPath(); c.moveTo(x, y + h); for (let i = 0; i <= 40; i++) c.lineTo(x + (w * i) / 40, yy + Math.sin((i / 40) * f + n) * amp); c.lineTo(x + w, y + h); c.closePath(); c.fillStyle = col; c.fill(); };
  c.fillStyle = [a, b, a, b, a, b, e, a][k]; c.fillRect(x, y, w, h);
  if (k === 0) { dot(c, x + w * 0.68, y + h * 0.32, m * 0.13, white); wave(y + h * 0.55, m * 0.08, 5, b); wave(y + h * 0.68, m * 0.07, 7, d); wave(y + h * 0.82, m * 0.05, 5, e); }
  else if (k === 1) { dot(c, X, y + h * 0.5, m * 0.2, white); wave(y + h * 0.56, m * 0.02, 18, d); wave(y + h * 0.7, m * 0.025, 15, e); wave(y + h * 0.86, m * 0.02, 12, ink); }
  else if (k === 2) { for (let i = 0; i < 6; i++) { const bw = w / 6, bh = h * (0.32 + rnd(i + 3) * 0.4), bx = x + i * bw; c.fillStyle = [b, d, e][i % 3]; c.fillRect(bx, y + h - bh, bw + 1, bh); for (let q = 0; q < 6; q++) for (const z of [0.25, 0.6]) if (rnd(i * 9 + q * 3 + z) > 0.4) { c.fillStyle = white; c.fillRect(bx + bw * z, y + h - bh + bh * 0.12 + q * bw * 0.42, bw * 0.16, bw * 0.2); } } }
  else if (k === 3) { dot(c, X, Y, m * 0.38, a); dot(c, X, Y, m * 0.29, white); dot(c, X, Y, m * 0.23, e); c.beginPath(); c.ellipse(X - m * 0.05, Y - m * 0.05, m * 0.12, m * 0.07, -0.6, 0, TAU); c.fillStyle = d; c.fill(); box(c, X + m * 0.26, Y - m * 0.05, m * 0.16, m * 0.1, m * 0.05, white); }
  else if (k === 4) { for (let i = 0; i < 7; i++) { const t = -1.25 + i * 0.42; c.save(); c.translate(X, y + h * 0.72); c.rotate(t); c.beginPath(); c.ellipse(0, -m * 0.28, m * 0.075, m * 0.26, 0, 0, TAU); c.fillStyle = [d, e, d][i % 3]; c.fill(); c.restore(); } box(c, X - m * 0.17, y + h * 0.7, m * 0.34, m * 0.3, m * 0.05, white); }
  else if (k === 5) { c.fillStyle = d; c.fillRect(x, y + h * 0.45, w, h); dot(c, X, y + h * 0.45, m * 0.13, white); c.beginPath(); c.moveTo(X - m * 0.03, y + h * 0.45); c.lineTo(X + m * 0.03, y + h * 0.45); c.lineTo(X + w * 0.34, y + h); c.lineTo(X - w * 0.34, y + h); c.fillStyle = ink; c.fill(); for (let i = 0; i < 4; i++) { const p = (i + 0.4) / 4, z = p ** 1.8; c.fillStyle = white; c.fillRect(X - m * 0.018 * (0.3 + z * 2), y + h * (0.47 + z * 0.5), m * 0.036 * (0.3 + z * 2), h * 0.09 * (0.2 + z)); } }
  else if (k === 6) { dot(c, X + m * 0.08, Y - m * 0.08, m * 0.24, white); dot(c, X + m * 0.18, Y - m * 0.14, m * 0.21, e); for (let i = 0; i < 12; i++) dot(c, x + rnd(i) * w, y + rnd(i + 30) * h * 0.7, m * 0.012, white); wave(y + h * 0.82, m * 0.04, 6, ink); }
  else { for (const [px, py, col] of [[-0.17, 0.1, e], [0.17, 0.12, d], [0, -0.14, white]] as const) { dot(c, X + m * px, Y + m * py, m * 0.17, col); c.beginPath(); c.ellipse(X + m * (px + 0.05), Y + m * (py - 0.19), m * 0.07, m * 0.03, -0.6, 0, TAU); c.fillStyle = ink; c.fill(); } }
});
export const tints = (P: Palette): [string, string, string, string] => (P.dark ? [P.a3 === "#ffffff" ? P.a2 : P.a3, P.a2, P.a2, P.a1] : [P.a1, P.a2, P.a3, P.a4]);

/** The ground of a scene. All of them are quiet, because the subject must win. */
export const backs = ["plain", "grid", "dots", "waves", "rays", "lines"] as const;
export function ground(s: Shot, kind: string, time = s.t) {
  const { c, w, h, u, P } = s; c.fillStyle = P.bg; c.fillRect(0, 0, w, h); c.save();
  if (kind === "grid") { c.strokeStyle = P.line; c.lineWidth = u * 0.14; const g = u * 9; c.beginPath(); for (let x = (w / 2) % g; x < w; x += g) { c.moveTo(x, 0); c.lineTo(x, h); } for (let y = (h / 2) % g; y < h; y += g) { c.moveTo(0, y); c.lineTo(w, y); } c.stroke(); }
  if (kind === "dots") { const g = u * 2.6; c.fillStyle = P.a2; for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w; i++) { const n = Math.sin(i * 0.31 + time * 0.7) + Math.sin(j * 0.37 - time * 0.5) + Math.sin((i + j) * 0.19 + time * 0.4) + rnd(i * 57 + j) * 1.2; if (n > 1.55) { c.globalAlpha = cl((n - 1.55) * 1.6) * 0.75; c.fillRect(i * g, j * g, u * 0.55, u * 0.55); } } }
  if (kind === "waves") { const cols = P.dark ? [P.a1, P.a1, P.a1] : [P.a1, P.a2, P.a3]; cols.forEach((col, i) => { c.globalAlpha = P.dark ? 0.35 + i * 0.2 : 0.55; c.beginPath(); const y0 = h * (0.72 + i * 0.1); c.moveTo(0, h); for (let x = 0; x <= 60; x++) c.lineTo((w * x) / 60, y0 + Math.sin(x * 0.13 + i * 2 + time * (0.35 + i * 0.12)) * u * 4 + Math.sin(x * 0.31 + i + time * 0.3) * u * 1.4); c.lineTo(w, h); c.fillStyle = col; c.fill(); }); }
  if (kind === "rays") { c.translate(w / 2, h / 2); c.rotate(time * 0.06); c.fillStyle = P.a1; c.globalAlpha = 0.55; const R = Math.hypot(w, h); for (let i = 0; i < 24; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, (i / 24) * TAU, ((i + 0.5) / 24) * TAU); c.fill(); } }
  if (kind === "lines") { c.strokeStyle = P.a1; c.lineWidth = u * 0.2; c.globalAlpha = 0.9; for (let i = 0; i < 26; i++) { c.beginPath(); const y0 = (h * (i + 0.5)) / 26; for (let x = 0; x <= 60; x++) { const X = (w * x) / 60, d = Math.exp(-(((X - w * 0.7) / (w * 0.22)) ** 2 + ((y0 - h * 0.35) / (h * 0.28)) ** 2)), y = y0 + d * u * 7 * Math.sin(i * 0.6 + time * 0.5) + Math.sin(x * 0.16 + i * 0.4 + time * 0.3) * u * 0.9; if (x) c.lineTo(X, y); else c.moveTo(X, y); } c.stroke(); } }
  c.restore();
}
