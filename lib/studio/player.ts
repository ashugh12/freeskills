import { drawFilm, filmOf, type Film } from "./film";
import { trackOf } from "./sound";
import type { FilmPlan } from "./types";

export type Player = { film: Film; play(): void; pause(): void; seek(sec: number): void; load(plan: FilmPlan, at?: number): void; sound(on: boolean): void; now(): number; playing(): boolean; close(): void };
/** Plays a film on a canvas. The sound is the clock, so pictures and beats can never drift apart. */
export function createPlayer(canvas: HTMLCanvasElement, plan: FilmPlan, tell: (sec: number, playing: boolean) => void): Player {
  let film = filmOf(plan), at = 0, on = false, raf = 0, ear: AudioContext | null = null, node: AudioBufferSourceNode | null = null, track: Promise<AudioBuffer> | null = null, from = 0, clock: "sound" | "time" = "time", loud = true, turn = 0, gain: GainNode | null = null;
  const c = canvas.getContext("2d")!, draw = () => { const w = Math.min(1920, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio))) || 960, h = Math.round((w * film.h) / film.w); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } drawFilm(c, film, at); };
  const quiet = () => { try { node?.stop(); } catch { /* it has ended */ } node = null; };
  const step = () => { if (!on) return; at = clock === "sound" ? ear!.currentTime - from : performance.now() / 1000 - from; if (at >= film.seconds) { at = film.seconds; on = false; quiet(); draw(); tell(at, false); return; } if (at >= 0) draw(); tell(Math.max(0, at), true); raf = requestAnimationFrame(step); };
  const start = () => {
    if (on) return; if (at >= film.seconds - 0.05) at = 0; on = true; const mine = ++turn; clock = "time"; from = performance.now() / 1000 - at; raf = requestAnimationFrame(step); tell(at, true);
    try { ear ??= new AudioContext(); void ear.resume(); track ??= trackOf(film); void track.then((b) => { if (mine !== turn || !on || ear!.state !== "running") return; node = ear!.createBufferSource(); node.buffer = b; gain = ear!.createGain(); gain.gain.value = loud ? 1 : 0; node.connect(gain); gain.connect(ear!.destination); node.start(0, Math.max(0, at)); from = ear!.currentTime - at; clock = "sound"; }).catch(() => {}); } catch { /* A film without sound is still a film. */ }
  };
  const stop = () => { on = false; turn++; cancelAnimationFrame(raf); quiet(); tell(at, false); };
  const size = new ResizeObserver(() => { if (!on) draw(); }); size.observe(canvas);
  return { get film() { return film; }, play: start, pause: stop, seek: (sec) => { const was = on; if (on) stop(); at = Math.max(0, Math.min(film.seconds, sec)); draw(); tell(at, false); if (was) start(); }, load: (p, x) => { const was = on; if (on) stop(); film = filmOf(p); track = null; at = Math.min(x ?? at, film.seconds); draw(); tell(at, false); if (was) start(); }, sound: (x) => { loud = x; if (gain) gain.gain.value = x ? 1 : 0; }, now: () => at, playing: () => on, close: () => { on = false; turn++; cancelAnimationFrame(raf); quiet(); size.disconnect(); void ear?.close(); } };
}
