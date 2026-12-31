/** The toolbox of all previews. Everything is drawn on a sheet of 480 by 300, from the time alone, so any moment can be shown. */
export type C = CanvasRenderingContext2D;
export const W = 480, H = 300;
export const ink = "#17171b", paper = "#fff", mist = "#f3f1fb", v1 = "#dfdaf4", v2 = "#b9afe6", v3 = "#8f83cc", v4 = "#6558ad", grey = "#c9c8d3", soft = "#8a8b96";
export const FONT = `"Instrument Sans Variable", "Anek Devanagari Variable", system-ui, sans-serif`;

export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** How far a movement is, from 0 to 1, when it starts at `from` and takes `take` seconds. */
export const at = (t: number, from: number, take: number) => cl((t - from) / take);
export const out = (x: number) => 1 - (1 - x) ** 3;
export const io = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
export const back = (x: number) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
export const mix = (a: number, b: number, x: number) => a + (b - a) * x;
/** The same "random" number for the same seed, so a frame always looks the same. */
export const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

export const bg = (c: C, color: string) => { c.fillStyle = color; c.fillRect(-W, -H, W * 3, H * 3); };
export const box = (c: C, x: number, y: number, w: number, h: number, r: number, color?: string, line?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.min(r, Math.max(0, Math.min(w, h) / 2))); if (color) { c.fillStyle = color; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw; c.stroke(); } };
export const dot = (c: C, x: number, y: number, r: number, color: string) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fillStyle = color; c.fill(); };
type T = { size?: number; color?: string; align?: CanvasTextAlign; weight?: number; most?: number; mono?: boolean };
const face = (size: number, weight: number, mono?: boolean) => `${weight} ${size}px ${mono ? "ui-monospace, Menlo, Consolas, monospace" : FONT}`;
/** Writes one line. With `most`, a longer text gets smaller, so that it always fits. */
export const say = (c: C, s: string, x: number, y: number, { size = 20, color = ink, align = "left", weight = 600, most, mono }: T = {}) => {
  c.font = face(size, weight, mono); const w = c.measureText(s).width; if (most && w > most) c.font = face((size * most) / w, weight, mono);
  c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y);
};
export const wide = (c: C, s: string, size: number, weight = 600, mono?: boolean) => { c.font = face(size, weight, mono); return c.measureText(s).width; };
/** Breaks a text into lines that fit. */
export const wrap = (c: C, s: string, size: number, most: number, weight = 600) => { c.font = face(size, weight); const lines: string[] = []; let l = ""; for (const w of s.split(" ")) { const n = l ? `${l} ${w}` : w; if (l && c.measureText(n).width > most) { lines.push(l); l = w; } else l = n; } if (l) lines.push(l); return lines; };
/** Draws something moved, turned and scaled around a point. */
export const put = (c: C, x: number, y: number, scale: number, turn: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(turn); c.scale(scale, scale); f(); c.restore(); };
export const fade = (c: C, a: number, f: () => void) => { if (a <= 0) return; c.save(); c.globalAlpha *= cl(a); f(); c.restore(); };
export const clip = (c: C, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };

/** A person without a face, from the shoulders up. The feet of the picture are at `y`. */
export const person = (c: C, x: number, y: number, s = 1, shirt = v4, skin = ink) => put(c, x, y, s, 0, () => { c.beginPath(); c.moveTo(-62, 0); c.bezierCurveTo(-62, -52, -34, -62, 0, -62); c.bezierCurveTo(34, -62, 62, -52, 62, 0); c.closePath(); c.fillStyle = shirt; c.fill(); box(c, -11, -80, 22, 28, 9, skin); c.beginPath(); c.ellipse(0, -104, 27, 32, 0, 0, 7); c.fillStyle = skin; c.fill(); });
/** Our little cube. */
export const cube = (c: C, x: number, y: number, s = 1, turn = 0, color = v2) => put(c, x, y, s, turn, () => { box(c, -24, -24, 48, 48, 13, color); dot(c, -8, -3, 3.4, ink); dot(c, 8, -3, 3.4, ink); c.beginPath(); c.arc(0, 4, 6, 0.3, Math.PI - 0.3); c.strokeStyle = ink; c.lineWidth = 2.4; c.lineCap = "round"; c.stroke(); });
/** A quiet street: sky, houses, ground. */
export const town = (c: C, shift = 0, dark = false) => { bg(c, dark ? "#34305a" : mist); for (let i = -4; i < 14; i++) { const h = 70 + rnd(i + 5) * 110, x = i * 62 + shift; box(c, x, 236 - h, 54, h + 20, 3, dark ? "#4a4480" : i % 2 ? v1 : "#cfc8ee"); for (let k = 0; k < Math.floor(h / 28); k++) for (const q of [10, 32]) box(c, x + q, 246 - h + k * 28, 11, 14, 2, rnd(i * 9 + k * 3 + q) > 0.5 ? paper : dark ? "#6558ad" : v2); } c.fillStyle = dark ? "#262244" : v2; c.fillRect(-W, 236, W * 3, H); };
export const room = (c: C) => { bg(c, mist); box(c, 300, 40, 120, 110, 6, paper, v2, 5); c.fillStyle = v2; c.fillRect(358, 40, 4, 110); c.fillRect(300, 93, 120, 4); box(c, 50, 70, 80, 56, 5, v1); c.fillStyle = v1; c.fillRect(-W, 232, W * 3, H); };
/** The frame of a browser, as the stage for the website effects. */
export const page = (c: C, f: () => void) => { bg(c, v1); box(c, 40, 26, 400, 300, 14, paper); clip(c, () => c.roundRect(40, 26, 400, 300, 14), f); c.fillStyle = "#f6f5fa"; clip(c, () => c.roundRect(40, 26, 400, 300, 14), () => { c.fillRect(40, 26, 400, 22); }); for (let i = 0; i < 3; i++) dot(c, 56 + i * 12, 37, 3.4, grey); };
/** Grey lines that stand for text. */
export const lines = (c: C, x: number, y: number, w: number, n: number, gap = 14, color = "#e3e2ea") => { for (let i = 0; i < n; i++) box(c, x, y + i * gap, w * (i === n - 1 ? 0.6 : 0.9 + rnd(i + w) * 0.1), 6, 3, color); };
export const tick = (c: C, x: number, y: number, s: number, p: number, color = paper) => { if (p <= 0) return; const a: [number, number][] = [[-5, 0], [-1.5, 4], [6, -5]]; c.beginPath(); c.moveTo(x + a[0][0] * s, y + a[0][1] * s); const p1 = cl(p / 0.35), p2 = cl((p - 0.35) / 0.65); c.lineTo(x + mix(a[0][0], a[1][0], p1) * s, y + mix(a[0][1], a[1][1], p1) * s); if (p2) c.lineTo(x + mix(a[1][0], a[2][0], p2) * s, y + mix(a[1][1], a[2][1], p2) * s); c.strokeStyle = color; c.lineWidth = 2.6 * s; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); };
/** One tile of a departure board. `p` from 0 to 1 is the way to the right letter. */
export const flap = (c: C, ch: string, x: number, y: number, w: number, p: number, seed: number) => {
  const h = w * 1.4, set = "ABCDEFGHIKLMNOPRSTUVW", steps = 6, k = Math.min(steps, Math.floor(p * steps)), q = p >= 1 ? 0 : p * steps - k, L = (i: number) => (i >= steps ? ch : set[Math.floor(rnd(seed * 7 + i) * set.length)]);
  const half = (s: string, top: boolean, squeeze: number, color: string) => { c.save(); c.translate(x, y + h / 2); c.scale(1, squeeze); c.beginPath(); c.rect(0, top ? -h / 2 : 0, w, h / 2); c.clip(); box(c, 0, -h / 2, w, h, w * 0.14, color); say(c, s, w / 2, h * 0.24, { size: h * 0.66, color: paper, align: "center" }); c.restore(); };
  half(L(k + 1), true, 1, ink); half(L(k), false, 1, ink); if (q < 0.5) half(L(k), true, Math.cos(q * Math.PI), "#2b2b33"); else half(L(k + 1), false, Math.abs(Math.cos(q * Math.PI)), "#2b2b33");
  c.fillStyle = "#000"; c.fillRect(x, y + h / 2 - 0.8, w, 1.6);
};
/** A shape made of paper: a rough edge, and a small shadow. */
export const torn = (c: C, x: number, y: number, w: number, h: number, color: string, seed: number, turn = 0, inside?: () => void) => put(c, x, y, 1, turn, () => { const edge = (g: number) => { c.beginPath(); const n = 11; for (let s = 0; s < 4; s++) for (let i = 0; i < n; i++) { const f = i / n, j = (rnd(seed * 31 + s * 17 + i) - 0.5) * 6 + g; const [px, py] = s === 0 ? [mix(-w / 2, w / 2, f), -h / 2 - j] : s === 1 ? [w / 2 + j, mix(-h / 2, h / 2, f)] : s === 2 ? [mix(w / 2, -w / 2, f), h / 2 + j] : [-w / 2 - j, mix(h / 2, -h / 2, f)]; if (s + i) c.lineTo(px, py); else c.moveTo(px, py); } c.closePath(); }; c.save(); c.shadowColor = "rgba(40,30,80,.28)"; c.shadowBlur = 8; c.shadowOffsetY = 4; edge(5); c.fillStyle = paper; c.fill(); c.restore(); edge(0); c.fillStyle = color; c.fill(); inside?.(); });
/** Draws the first part of a line, as a pen would. */
export const pen = (c: C, pts: [number, number][], p: number, w = 3, color = ink, wob = 0) => { if (p <= 0) return; const j = pts.map(([x, y], i): [number, number] => [x + (rnd(wob * 53 + i * 3.1) - 0.5) * (wob ? 2.6 : 0), y + (rnd(wob * 71 + i * 5.3) - 0.5) * (wob ? 2.6 : 0)]); let all = 0; const d = j.slice(1).map((q, i) => { const l = Math.hypot(q[0] - j[i][0], q[1] - j[i][1]); all += l; return l; }); let left = all * cl(p); c.beginPath(); c.moveTo(...j[0]); for (let i = 0; i < d.length && left > 0; i++) { const f = Math.min(1, left / (d[i] || 1)); c.lineTo(mix(j[i][0], j[i + 1][0], f), mix(j[i][1], j[i + 1][1], f)); left -= d[i]; } c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); };
export const ring = (x: number, y: number, rx: number, ry = rx, n = 26, from = 0): [number, number][] => Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(from + (i / n) * 6.2832) * rx, y + Math.sin(from + (i / n) * 6.2832) * ry]);
export const rect = (x: number, y: number, w: number, h: number): [number, number][] => [[x, y], [x + w / 2, y], [x + w, y], [x + w, y + h / 2], [x + w, y + h], [x + w / 2, y + h], [x, y + h], [x, y + h / 2], [x, y]];

/** Small 3D: boxes, turned around the middle and sorted from far to near. */
export type Block = { at: [number, number, number]; size: [number, number, number]; color?: [number, number, number]; round?: number };
export const blocks = (c: C, list: Block[], spin: number, cx: number, cy: number, zoom = 1, tilt = 0.42) => {
  const see = ([x, y, z]: number[]) => { const a = x * Math.cos(spin) - z * Math.sin(spin), b = x * Math.sin(spin) + z * Math.cos(spin); return [cx + a * zoom, cy - (y * Math.cos(tilt) - b * Math.sin(tilt)) * zoom, b * Math.cos(tilt) + y * Math.sin(tilt)]; };
  const faces: { p: number[][]; z: number; k: string }[] = [];
  for (const b of list) { const [x, y, z] = b.at, [w, h, d] = b.size.map((s) => s / 2), col = b.color ?? [185, 175, 230]; const P = [[-w, -h, -d], [w, -h, -d], [w, h, -d], [-w, h, -d], [-w, -h, d], [w, -h, d], [w, h, d], [-w, h, d]].map(([a, e, f]) => see([x + a, y + e, z + f]));
    for (const [ids, n] of [[[3, 2, 6, 7], [0, 1, 0]], [[0, 1, 2, 3], [0, 0, -1]], [[4, 5, 6, 7], [0, 0, 1]], [[0, 3, 7, 4], [-1, 0, 0]], [[1, 2, 6, 5], [1, 0, 0]]] as [number[], number[]][]) { const nz = (n[0] * Math.sin(spin) + n[2] * Math.cos(spin)) * Math.cos(tilt) + n[1] * Math.sin(tilt); if (nz <= 0) continue; const nx = n[0] * Math.cos(spin) - n[2] * Math.sin(spin), l = 0.62 + 0.34 * n[1] + 0.16 * nz - 0.14 * nx; faces.push({ p: ids.map((i) => P[i]), z: ids.reduce((s, i) => s + P[i][2], 0) / 4, k: `rgb(${col.map((v) => Math.round(cl(v * l * 1.08, 0, 255))).join()})` }); } }
  for (const f of faces.sort((a, b) => a.z - b.z)) { c.beginPath(); f.p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fillStyle = f.k; c.fill(); c.strokeStyle = f.k; c.lineWidth = 1; c.stroke(); }
};
export const shade = (c: C, x: number, y: number, w: number, a = 0.18) => { c.save(); c.translate(x, y); c.scale(1, 0.26); const g = c.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(40,30,80,${a})`); g.addColorStop(1, "rgba(40,30,80,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w, 0, 7); c.fill(); c.restore(); };
