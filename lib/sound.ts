/* Soft, wooden notes made in the browser. No sound files. Nothing plays before the visitor presses something. */
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
export type Sound = "land" | "jump" | "join" | "merge" | "step" | "pass" | "hit" | "tick";

let ctx: AudioContext | null = null, out: GainNode, on = true;

const start = () => {
  ctx = new AudioContext();
  out = ctx.createGain(); out.gain.value = 0.5;
  const soft = ctx.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 3200;
  const echo = ctx.createDelay(1), back = ctx.createGain(), wet = ctx.createGain(), dark = ctx.createBiquadFilter();
  echo.delayTime.value = 0.21; back.gain.value = 0.34; wet.gain.value = 0.26; dark.type = "lowpass"; dark.frequency.value = 1400;
  out.connect(soft); soft.connect(ctx.destination);
  soft.connect(echo); echo.connect(dark); dark.connect(back); back.connect(echo); dark.connect(wet); wet.connect(ctx.destination);
};
const note = (step: number, loud: number, wait = 0, long = 0.7) => {
  if (!ctx) return;
  const t = ctx.currentTime + wait, i = Math.max(0, Math.round(step)), hz = 261.6 * 2 ** ((SCALE[i % SCALE.length] + 24 * Math.floor(i / SCALE.length)) / 12);
  for (const [times, level, end] of [[1, 1, long], [4, 0.16, long * 0.25]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = hz * times;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud * level, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + end);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + end + 0.05);
  }
};
const slide = (a: number, b: number, long: number, loud: number) => {
  if (!ctx) return;
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + long);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + long);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + long + 0.05);
};

/** For sounds that need no echo, such as the telephone. Null while the sound is off or the browser does not allow it yet. */
export const dry = () => (on && ctx?.state === "running" ? ctx : null);
/** Browsers allow sound only after a press, so call this from one. */
export const wake = () => { if (!on) return; try { if (!ctx) start(); void ctx!.resume(); } catch { on = false; } };
export const setSound = (value: boolean) => { on = value; if (value) wake(); else void ctx?.suspend(); };
export const rest = () => void ctx?.suspend();
export function play(name: Sound, power = 1, n = 0) {
  if (!on || !ctx || ctx.state !== "running") return;
  if (name === "land") { slide(150, 62, 0.16, 0.34 * power); note(n % 5, 0.07 * power); }
  if (name === "jump") slide(260, 560, 0.15, 0.09);
  if (name === "tick") note(5 + (n % 5), 0.035, 0, 0.18);
  if (name === "join") [0, 2, 4].forEach((k, i) => note(k + n, 0.15, i * 0.05));
  if (name === "merge") [0, 2, 3, 5, 7].forEach((k, i) => note(k, 0.15, i * 0.06, 1.3));
  if (name === "step") note(n * 2, 0.24, 0, 0.9);
  if (name === "pass") note(n % 9, 0.24, 0, 0.8);
  if (name === "hit") slide(130, 70, 0.26, 0.3);
}
