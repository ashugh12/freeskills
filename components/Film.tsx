"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Stage } from "@/lib/stage";
import { site } from "@/lib/site";

const INTRO = 2.6, CHAPTER = 6.5, END = INTRO + CHAPTER * 4;
const rest = "Free skills for people who want to make things. No login, no sign-up.";
const chapters = [
  { line: "Learn a skill.", text: "Add one new skill to the one you already have. That mix is hard to copy." },
  { line: "Build with it.", text: "Say what you want, then shape it until it works. Every lesson ends with something you made." },
  { line: "Share it.", text: "Be the missing piece in an open source project. Google Summer of Code even pays people to do it." },
  { line: "Earn from it.", text: "Get hired, get paid for what you know, or start your own. We show the way in, not a guarantee." },
];
const quiet = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Film() {
  const router = useRouter();
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const clock = useRef({ t: 0, idle: 0, playing: true, stopAt: END });
  const [inside, setInside] = useState(-1);
  const [mode, setMode] = useState<"play" | "pause" | "end">("play");
  const [look, setLook] = useState<"wait" | "ready" | "still">("wait");

  useEffect(() => {
    let raf = 0, gone = false, before = 0;
    const el = canvas.current!, c = clock.current, off: (() => void)[] = [];
    (async () => {
      try {
        const [{ createStage }] = await Promise.all([import("@/lib/stage"), document.fonts.load('600 40px "Instrument Sans Variable"')]);
        if (gone) return;
        const s = (stage.current = createStage(el, innerWidth < 700));
        const on = <K extends keyof WindowEventMap>(name: K, f: (e: WindowEventMap[K]) => void) => { addEventListener(name, f, { passive: true }); off.push(() => removeEventListener(name, f)); };
        on("resize", () => { s.resize(); s.draw(c.t, c.idle); });
        on("pointermove", (e) => { if (!quiet()) s.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); });
        if (quiet()) { c.t = END; c.idle = 2; c.playing = false; setMode("end"); }
        let slow = 0, seen = 0;
        const frame = (ms: number) => {
          raf = requestAnimationFrame(frame);
          const dt = Math.min(0.05, (ms - (before || ms)) / 1000); before = ms;
          if (seen < 90 && dt) { seen++; if (dt > 0.036) slow++; if (seen === 90 && slow > 50) s.lighten(); }
          if (c.playing) { if (c.t < c.stopAt) c.t = Math.min(c.stopAt, c.t + dt); if (c.t >= END) c.idle += dt; }
          s.draw(c.t, c.idle);
          const at = c.t < INTRO + 0.15 || c.t >= END ? -1 : Math.min(3, Math.floor((c.t - INTRO) / CHAPTER));
          setInside(at);
          if (c.t >= END) setMode((m) => (m === "play" ? "end" : m));
        };
        raf = requestAnimationFrame(frame);
        setLook("ready");
      } catch { setLook("still"); }
    })();
    return () => { gone = true; cancelAnimationFrame(raf); off.forEach((f) => f()); stage.current?.dispose(); stage.current = null; };
  }, []);

  const jump = (i: number) => {
    const c = clock.current;
    if (quiet()) { c.t = INTRO + CHAPTER * (i + 1) - 0.01; setMode("pause"); return; }
    Object.assign(c, { t: INTRO + CHAPTER * i + 0.16, idle: 0, playing: true }); setMode("play");
  };
  const control = () => {
    const c = clock.current;
    if (mode === "end" && c.playing) { c.playing = false; setMode("pause"); return; }
    if (c.t >= END) Object.assign(c, { t: 0, idle: 0 });
    c.playing = mode !== "play"; setMode(c.playing ? "play" : "pause");
  };
  const enter = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || quiet() || !stage.current) return;
    e.preventDefault(); stage.current.dive();
    setTimeout(() => router.push("/learn/"), 620);
  };

  return (
    <section className="film">
      <div className="film-stage" data-look={look} aria-hidden="true">
        <canvas ref={canvas} onPointerDown={() => stage.current?.poke()} />
        {look === "still" && <img src={`${site.basePath}/front.webp`} alt="" />}
      </div>
      <div className="wrap film-words">
        <h1>
          {chapters.map((c, i) => (
            <button key={c.line} type="button" aria-pressed={inside === i} data-dim={inside >= 0 && inside !== i} onClick={() => jump(i)}><span>{c.line}</span></button>
          ))}
        </h1>
        <p className="lead" key={inside}>{inside < 0 ? rest : chapters[inside].text}</p>
        <div className="film-actions">
          <a className="button" href={`${site.basePath}/learn/`} onClick={enter}>Start free</a>
          <button type="button" className="film-control" onClick={control} aria-label={mode === "play" || (mode === "end") ? "Pause the animation" : "Play the animation"}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{mode === "pause" ? <path d="M7 4.5v15l12-7.5z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}</svg>
          </button>
        </div>
      </div>
    </section>
  );
}
