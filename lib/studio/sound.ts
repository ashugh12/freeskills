import { cuesOf, type Film } from "./film";
import type { Cue } from "./types";

/** All sounds are made here from waves and noise. There is no recording, so there is nothing to license. */
const note = (n: number) => 220 * 2 ** (n / 12), scale = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24], tone = (i: number) => note(12 + scale[((i % scale.length) + scale.length) % scale.length]);
type X = BaseAudioContext;
const hiss = (x: X) => { const b = x.createBuffer(1, x.sampleRate, x.sampleRate), d = b.getChannelData(0); let s = 7; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = (s / 2147483647) * 2 - 1; } return b; };
function play(x: X, to: AudioNode, noise: AudioBuffer, c: Cue) {
  const t = c.at, v = c.power ?? 0.6, p = c.pitch ?? 0, amp = (peak: number, a: number, d: number, from = t) => { const g = x.createGain(); g.gain.setValueAtTime(0.0001, from); g.gain.linearRampToValueAtTime(Math.max(0.0002, peak * v), from + a); g.gain.exponentialRampToValueAtTime(0.0001, from + a + d); g.connect(to); return g; };
  const osc = (type: OscillatorType, f0: number, f1: number, d: number, g: AudioNode, from = t) => { const o = x.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, from); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, from + d); o.connect(g); o.start(from); o.stop(from + d + 0.05); };
  const air = (type: BiquadFilterType, f0: number, f1: number, q: number, d: number, g: AudioNode) => { const n = x.createBufferSource(), f = x.createBiquadFilter(); n.buffer = noise; n.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); n.connect(f); f.connect(g); n.start(t); n.stop(t + d + 0.05); };
  switch (c.play) {
    case "kick": osc("sine", 150, 44, 0.16, amp(0.9, 0.002, 0.24)); break;
    case "hat": air("highpass", 8000, 9000, 0.7, 0.05, amp(0.16, 0.001, 0.045)); break;
    case "clap": air("bandpass", 1500, 1200, 0.9, 0.14, amp(0.4, 0.002, 0.13)); break;
    case "tick": osc("sine", tone(p) * 2, tone(p) * 1.9, 0.05, amp(0.2, 0.001, 0.07)); air("bandpass", 4200, 3800, 2, 0.02, amp(0.2, 0.001, 0.018)); break;
    case "pop": osc("sine", tone(p) * 0.8, tone(p) * 1.7, 0.07, amp(0.34, 0.003, 0.11)); break;
    case "key": air("bandpass", 2300 + p * 260, 1500, 1.6, 0.03, amp(0.42, 0.001, 0.028)); osc("sine", 190 + p * 9, 120, 0.03, amp(0.22, 0.001, 0.035)); break;
    case "click": air("bandpass", 3000, 1800, 1.3, 0.03, amp(0.5, 0.001, 0.03)); osc("triangle", 420, 180, 0.05, amp(0.4, 0.001, 0.06)); break;
    case "whoosh": { const g = x.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.24 * v, t + 0.16); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55); g.connect(to); air("bandpass", 380 + p * 60, 2600 + p * 200, 0.8, 0.5, g); break; }
    case "rise": { const g = x.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.12 * v, t + 0.9); g.gain.linearRampToValueAtTime(0.0001, t + 1.05); g.connect(to); air("bandpass", 300, 4200, 1.4, 1, g); osc("sine", 180, 520, 1, amp(0.06, 0.8, 0.2)); break; }
    case "boom": osc("sine", 88, 34, 0.7, amp(0.62, 0.004, 0.8)); air("lowpass", 900, 90, 0.7, 0.3, amp(0.24, 0.002, 0.3)); break;
    case "chime": [0, 4, 7].forEach((n, i) => osc("sine", note(24 + n + (p % 8)), note(24 + n + (p % 8)), 0.8, amp(0.11, 0.003, 0.9, t + i * 0.045), t + i * 0.045)); break;
  }
}
/** The music: drums, a low voice and soft chords. It leaves one beat of silence before the last scene, and it ends with it. */
function music(x: X, to: AudioNode, noise: AudioBuffer, f: Film) {
  const kind = f.plan.music ?? "pulse"; if (kind === "none") return; const last = f.slots.at(-1)!, stop = f.slots.length > 2 ? last.from - 1 : f.beats, roots = [0, -4, 3, -2], g = x.createGain(); g.gain.value = 1; g.connect(to);
  const low = (b: number, n: number, d: number, v: number) => { const o = x.createOscillator(), q = x.createBiquadFilter(), e = x.createGain(), t = b * f.beat; o.type = "sawtooth"; o.frequency.value = note(n - 24); q.type = "lowpass"; q.frequency.setValueAtTime(520, t); q.frequency.exponentialRampToValueAtTime(120, t + d); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(v, t + 0.01); e.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(q); q.connect(e); e.connect(g); o.start(t); o.stop(t + d + 0.02); };
  const chord = (b: number, n: number, d: number, v: number) => [0, 3, 7, 10].forEach((k, i) => { const o = x.createOscillator(), e = x.createGain(), t = b * f.beat; o.type = "triangle"; o.frequency.value = note(n + (n === -4 || n === 3 || n === -2 ? [0, 4, 7, 11][i] : k)); o.detune.value = (i - 1.5) * 5; e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(v, t + Math.min(0.5, d * 0.3)); e.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(e); e.connect(g); o.start(t); o.stop(t + d + 0.05); });
  for (let b = 0; b < f.beats; b++) {
    const bar = Math.floor(b / 4), root = roots[bar % 4], rest = b >= stop && b < last.from && f.slots.length > 2, end = b >= last.from && f.slots.length > 2; if (rest) continue;
    if (b % 4 === 0 || b === last.from) chord(b, root, Math.min(4, f.beats - b) * f.beat * 1.02, kind === "soft" ? 0.05 : 0.032); if (kind === "soft") { if (b % 4 === 0) low(b, root, f.beat * 2.4, 0.12); if (b % 2 === 1 && !end) play(x, g, noise, { at: b * f.beat, play: "hat", power: 0.35 }); continue; }
    if (f.beats - b <= 2) continue; play(x, g, noise, { at: b * f.beat, play: "kick", power: end ? 0.45 : 0.62 }); if (bar > 0 || kind === "drive") play(x, g, noise, { at: (b + 0.5) * f.beat, play: "hat", power: 0.7 }); if (b % 2 === 1 && !end && bar > 0) play(x, g, noise, { at: b * f.beat, play: "clap", power: 0.45 });
    for (const [q, n] of kind === "drive" ? [[0, 0], [0.5, 0], [0.75, 12]] : [[0.5, 0], ...(b % 4 === 3 ? [[0.75, 7]] : [])]) low(b + q, root + n, f.beat * 0.45, 0.2);
  }
}
/** Makes the whole sound track at once, for playing and for saving. */
export async function trackOf(f: Film, rate = 48000): Promise<AudioBuffer> {
  const x = new OfflineAudioContext(2, Math.ceil(f.seconds * rate), rate), noise = hiss(x), out = x.createGain(), soft = x.createDynamicsCompressor(), bed = x.createGain(), top = x.createGain(); soft.threshold.value = -14; soft.ratio.value = 5; soft.attack.value = 0.004; soft.release.value = 0.14; bed.gain.value = 1.35; top.gain.value = 1.15; bed.connect(soft); top.connect(soft); soft.connect(out); out.connect(x.destination); out.gain.setValueAtTime(1, 0); out.gain.setValueAtTime(1, Math.max(0, f.seconds - 0.6)); out.gain.linearRampToValueAtTime(0.0001, f.seconds - 0.01);
  music(x, bed, noise, f); for (const c of cuesOf(f)) play(x, top, noise, c); return x.startRendering();
}
