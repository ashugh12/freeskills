import { at, cl, dot, ground, io, out, paletteOf, rnd, TAU } from "./kit";
import { moduleOf } from "./scenes";
import type { Colour, Cue, FilmPlan, Into, Scene, Shape, Shot, Tone, Value } from "./types";

export const sizes: Record<Shape, [number, number]> = { wide: [1920, 1080], tall: [1080, 1920], square: [1080, 1080] };
export const colours: Colour[] = ["violet", "coral", "blue", "green", "ink"];
export const intos: Into[] = ["cut", "circle", "pixels", "dots", "push", "rise", "zoom"];
export const musics = ["pulse", "soft", "drive", "none"] as const;
export type Slot = { scene: Scene; i: number; /** In beats. */ from: number; beats: number };
export type Film = { plan: FilmPlan; w: number; h: number; bpm: number; beat: number; slots: Slot[]; beats: number; seconds: number };

/** A checked storyboard, with a place in time for each scene. */
export function filmOf(plan: FilmPlan): Film {
  const [w, h] = sizes[plan.shape ?? "wide"], bpm = plan.bpm ?? 120, beat = 60 / bpm; let from = 0;
  const slots = plan.scenes.map((scene, i): Slot => { const beats = scene.beats ?? moduleOf(scene.use)!.beats[1], s = { scene, i, from, beats }; from += beats; return s; });
  return { plan, w, h, bpm, beat, slots, beats: from, seconds: from * beat };
}
export const slotAt = (f: Film, sec: number) => { const b = sec / f.beat; return f.slots.find((s) => b < s.from + s.beats) ?? f.slots.at(-1)!; };
const toneOf = (s: Scene): Tone => s.tone ?? moduleOf(s.use)!.tone ?? "light";

type C = CanvasRenderingContext2D;
/** Draws one scene, `b` beats after its start. Scenes think in seconds at 120 beats a minute, so pictures and sounds stay together at any speed. */
function scene(c: C, f: Film, s: Slot, b: number) {
  const m = moduleOf(s.scene.use)!, P = paletteOf(f.plan.colour ?? "violet", toneOf(s.scene)), shot: Shot = { c, w: f.w, h: f.h, u: Math.min(f.w, f.h) / 100, t: b * 0.5, b, beats: s.beats, beat: 0.5, P, f: s.scene as Record<string, Value>, tall: f.h > f.w * 1.2, slim: f.w < f.h * 1.2 };
  c.save(); c.globalAlpha = 1; ground(shot, s.scene.back ?? "plain"); m.draw(shot); c.restore();
}
/** How long a change between two scenes takes, in beats. */
const LONG: Record<Into, number> = { cut: 0, circle: 1.1, pixels: 1.1, dots: 1.1, push: 0.9, rise: 0.9, zoom: 0.8 };
let spare: HTMLCanvasElement | OffscreenCanvas | null = null;
const sheet = (w: number, h: number) => { if (!spare || spare.width !== w || spare.height !== h) spare = typeof OffscreenCanvas === "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h); return spare; };

/** Draws the film at one moment. The canvas may have any size with the right shape. */
export function drawFilm(c: C, f: Film, sec: number) {
  const s = slotAt(f, cl(sec, 0, f.seconds - 0.0001)), b = cl(sec, 0, f.seconds - 0.0001) / f.beat - s.from, W = c.canvas.width, H = c.canvas.height, k = W / f.w, old = f.slots[s.i - 1], into = old ? s.scene.into ?? "cut" : "cut", p = LONG[into] ? at(b, 0, LONG[into]) : 1;
  c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = 1;
  if (p >= 1) return scene(c, f, s, b);
  // The old scene goes on while it leaves, so nothing freezes.
  scene(c, f, old, old.beats + b); const o = sheet(W, H), g = o.getContext("2d") as unknown as C; g.setTransform(k, 0, 0, k, 0, 0); scene(g, f, s, b); const put = (x = 0, y = 0) => c.drawImage(o as CanvasImageSource, x, y, f.w, f.h), q = io(p), { w, h } = f;
  if (into === "circle") { c.save(); c.beginPath(); c.arc(w / 2, h / 2, q * Math.hypot(w, h) * 0.52, 0, TAU); c.clip(); put(); c.restore(); }
  else if (into === "push") { const e = out(p); c.fillStyle = "#000"; const back = scene; c.save(); c.translate(-w * e, 0); back(c, f, old, old.beats + b); c.restore(); put(w * (1 - e), 0); }
  else if (into === "rise") { c.save(); c.shadowColor = "rgba(20,15,50,.35)"; c.shadowBlur = h * 0.05 * k; put(0, h * (1 - out(p))); c.restore(); }
  else if (into === "zoom") { c.save(); const z = 0.7 + 0.3 * out(p); c.globalAlpha = cl(p * 2.4); c.translate(w / 2, h / 2); c.scale(z, z); c.drawImage(o as CanvasImageSource, -w / 2, -h / 2, w, h); c.restore(); }
  else { // pixels and dots: the new scene comes through a field of squares or points, from the left to the right
    const n = into === "pixels" ? Math.min(w, h) / 9 : Math.min(w, h) / 16; c.save(); c.beginPath();
    for (let y = 0; y * n < h; y++) for (let x = 0; x * n < w; x++) { const d = cl(p * 2 - (x * n) / w * 0.75 - rnd(x * 31 + y * 17) * 0.25); if (d <= 0) continue; if (into === "pixels") { if (d > 0.25) c.rect(x * n, y * n, n + 0.6, n + 0.6); } else { const r = d * n * 0.76; c.moveTo((x + 0.5) * n + r, (y + 0.5) * n); c.arc((x + 0.5) * n, (y + 0.5) * n, r, 0, TAU); } }
    c.clip(); put(); c.restore();
    if (into === "pixels") { const P = paletteOf(f.plan.colour ?? "violet", "light"); for (let y = 0; y * n < h; y++) for (let x = 0; x * n < w; x++) { const d = p * 2 - (x * n) / w * 0.75 - rnd(x * 31 + y * 17) * 0.25; if (d > 0.02 && d < 0.32) { c.fillStyle = [P.a2, P.a4, "#ffffff", P.a3][Math.floor(rnd(x + y * 9) * 4)]; c.fillRect(x * n, y * n, n + 0.6, n + 0.6); } } }
  }
  void dot;
}
const swap: Partial<Record<Into, Cue>> = { circle: { at: 0, play: "whoosh", power: 0.6 }, pixels: { at: 0, play: "whoosh", power: 0.45, pitch: 5 }, dots: { at: 0, play: "whoosh", power: 0.45, pitch: 3 }, push: { at: 0, play: "whoosh", power: 0.7 }, rise: { at: 0, play: "whoosh", power: 0.5 }, zoom: { at: 0, play: "whoosh", power: 0.5, pitch: 7 } };
/** Every sound of the film, in seconds. */
export const cuesOf = (f: Film): Cue[] => f.slots.flatMap((s) => { const m = moduleOf(s.scene.use)!, all = [...(m.sounds?.(s.scene as Record<string, Value>, s.beats) ?? [])]; const w = s.i && swap[s.scene.into ?? "cut"]; if (w) all.push(w); return all.filter((x) => x.at >= 0 && x.at < s.beats).map((x) => ({ ...x, at: (s.from + x.at) * f.beat })); }).sort((a, b) => a.at - b.at);
