import { AudioBufferSource, BufferTarget, CanvasSource, getFirstEncodableAudioCodec, getFirstEncodableVideoCodec, Mp4OutputFormat, Output, QUALITY_HIGH, WebMOutputFormat } from "mediabunny";
import { drawFilm, filmOf } from "./film";
import { trackOf } from "./sound";
import type { FilmPlan } from "./types";

/** Makes a video file on the device of the visitor. Nothing is uploaded. MP4 where the browser can write it, WebM elsewhere. */
export async function saveFilm(plan: FilmPlan, tell: (part: number) => void, stop?: AbortSignal): Promise<{ file: Blob; end: "mp4" | "webm" }> {
  if (typeof VideoEncoder === "undefined") throw new Error("This browser cannot write a video. Use a new Chrome, Edge or Safari.");
  const f = filmOf(plan), size = { width: f.w, height: f.h }, v = await getFirstEncodableVideoCodec(["avc"], size), a = v && (await getFirstEncodableAudioCodec(["aac"], { numberOfChannels: 2, sampleRate: 48000 })), mp4 = !!v && !!a;
  const video = mp4 ? v : await getFirstEncodableVideoCodec(["vp9", "vp8", "av1"], size), audio = mp4 ? a : await getFirstEncodableAudioCodec(["opus", "vorbis"], { numberOfChannels: 2, sampleRate: 48000 });
  if (!video) throw new Error("This browser cannot write a video of this size. Use a new Chrome, Edge or Safari.");
  const target = new BufferTarget(), out = new Output({ format: mp4 ? new Mp4OutputFormat({ fastStart: "in-memory" }) : new WebMOutputFormat(), target }), canvas = document.createElement("canvas"); canvas.width = f.w; canvas.height = f.h; const c = canvas.getContext("2d")!, fps = 30, n = Math.round(f.seconds * fps);
  const film = new CanvasSource(canvas, { codec: video, bitrate: QUALITY_HIGH }), sound = audio ? new AudioBufferSource({ codec: audio, bitrate: 192_000 }) : null; out.addVideoTrack(film, { frameRate: fps }); if (sound) out.addAudioTrack(sound); await out.start();
  if (sound) { await sound.add(await trackOf(f)); sound.close(); }
  for (let i = 0; i < n; i++) { if (stop?.aborted) { await out.cancel(); throw new DOMException("Stopped", "AbortError"); } drawFilm(c, f, i / fps); await film.add(i / fps, 1 / fps); tell((i + 1) / n); if (i % 6 === 0) await new Promise((r) => setTimeout(r)); }
  film.close(); await out.finalize(); return { file: new Blob([target.buffer!], { type: mp4 ? "video/mp4" : "video/webm" }), end: mp4 ? "mp4" : "webm" };
}
