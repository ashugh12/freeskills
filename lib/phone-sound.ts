/* The sounds of an old telephone, made in the browser from noise and a few tones. No sound files. */
export type PhoneSound = "press" | "pull" | "back" | "ring" | "up" | "down" | "paper" | "hop" | "land";
let hiss: AudioBuffer | undefined;
const noise = (c: BaseAudioContext) => { if (hiss?.sampleRate === c.sampleRate) return hiss; const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (hiss = b); };

/** Plays one sound on `c`. `long` is in seconds, `n` is how many clicks the dial makes on its way back. */
export function phoneSound(c: BaseAudioContext, name: PhoneSound, long = 0.4, n = 5) {
  const now = c.currentTime + 0.004, out = c.createGain(); out.gain.value = 0.5; out.connect(c.destination);
  const burst = (at: number, hz: number, q: number, loud: number, end: number, type: BiquadFilterType = "bandpass") => {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); f.type = type; f.frequency.value = hz; f.Q.value = q;
    g.gain.setValueAtTime(loud, now + at); g.gain.exponentialRampToValueAtTime(0.0001, now + at + end); s.connect(f); f.connect(g); g.connect(out); s.start(now + at, Math.random() * 0.8, end + 0.02);
  };
  const tone = (at: number, from: number, to: number, loud: number, end: number, type: OscillatorType = "sine") => {
    const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(from, now + at); o.frequency.exponentialRampToValueAtTime(to, now + at + end);
    g.gain.setValueAtTime(0.0001, now + at); g.gain.linearRampToValueAtTime(loud, now + at + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, now + at + end); o.connect(g); g.connect(out); o.start(now + at); o.stop(now + at + end + 0.02);
  };
  /** The low purr of the spring inside. */
  const purr = (hz: number, loud: number) => {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); s.loop = true; f.type = "bandpass"; f.frequency.value = hz; f.Q.value = 1.6;
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(loud, now + 0.03); g.gain.setValueAtTime(loud, now + long * 0.85); g.gain.linearRampToValueAtTime(0.0001, now + long); s.connect(f); f.connect(g); g.connect(out); s.start(now); s.stop(now + long + 0.02);
  };
  if (name === "press") { burst(0, 2100, 1.2, 0.5, 0.03); tone(0, 210, 90, 0.35, 0.07); }
  if (name === "pull") { purr(620, 0.09); for (let t = 0; t < long; t += 0.026) burst(t, 2600 + t * 900, 3, 0.11, 0.012); burst(long, 900, 1, 0.55, 0.045); tone(long, 170, 80, 0.3, 0.06); }
  if (name === "back") { purr(480, 0.16); for (let i = 0; i < n; i++) { const t = (long * (i + 0.6)) / n; burst(t, 1500, 2.5, 0.5, 0.022); tone(t, 340, 190, 0.12, 0.03, "triangle"); } burst(long, 700, 1, 0.5, 0.05); }
  if (name === "ring") {
    // Two brass bells, and a small hammer that goes to and fro between them
    for (let i = 0; i * 0.045 < long; i++) { const low = i % 2 === 0; for (const [k, loud, end] of [[1, 0.17, 0.5], [2.76, 0.09, 0.3], [5.4, 0.045, 0.14]]) tone(i * 0.045, (low ? 932 : 1175) * k, (low ? 932 : 1175) * k * 0.999, loud * (1 - i * 0.02), end); burst(i * 0.045, 5200, 2, 0.05, 0.012); }
  }
  if (name === "up") { burst(0, 1700, 1.4, 0.5, 0.03); burst(0.055, 2500, 1.6, 0.3, 0.025); tone(0, 300, 420, 0.12, 0.06); }
  if (name === "down") { burst(0, 1100, 1, 0.65, 0.05); tone(0, 190, 70, 0.5, 0.1); burst(0.07, 1500, 1.4, 0.3, 0.03); }
  if (name === "paper") burst(0, 4200, 0.8, 0.13, 0.11, "highpass");
  if (name === "hop") tone(0, 280, 560, 0.13, 0.13);
  if (name === "land") tone(0, 170, 75, 0.28, 0.12);
}
