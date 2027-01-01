"use client";
import "@/app/styles/home.css";
import { useLangNow, useSay } from "@/lib/say";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { createLetters, type Letters } from "@/lib/letters";
import { CHAPTER, END, INTRO, LEAP } from "@/lib/film-times";
import { play, rest as hush, setSound, wake } from "@/lib/sound";
import type { Places, Stage } from "@/lib/stage";
import Link from "@/components/Go";
import { Resume } from "@/components/Resume";
import { pieces } from "@/lib/pieces";
import { site } from "@/lib/site";

/** Parts of the page, and the moment each one arrives. */
const PARTS: [string, number][] = [["words", 0], ["logo", 0], ["key", 8]];
const rest = "One website, hundreds of resources. All free, all in order. No login.";
const chapters = [
  { line: "Learn a skill.", text: "Add one new skill to the one you already have. That mix is hard to copy." },
  { line: "Build with it.", text: "Say what you want, then shape it until it works. Every lesson ends with something you made." },
  { line: "Share it.", text: "Be the missing piece in an open source project. Google Summer of Code even pays people to do it." },
  { line: "Earn from it.", text: "Get hired, get paid for what you know, or start your own. We show the way in, not a guarantee." },
];
/** The opening plays a little faster than the rest. */
const QUICK = 1.9;
const quiet = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const show = (t: number) => { const now = PARTS.filter(([, at]) => t >= at).map(([name]) => name).join(" "); if (document.documentElement.dataset.shown !== now) document.documentElement.dataset.shown = now; };

export function Film() {
  const say = useSay(), lang = useLangNow(), gap = lang === "ja" || lang === "zh" ? "" : " ";
  const film = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const letters = useRef<Letters | null>(null);
  const clock = useRef({ t: 0, idle: 0, playing: true });
  const [inside, setInside] = useState(-1);
  const [mode, setMode] = useState<"play" | "pause">("play");
  const [look, setLook] = useState<"wait" | "ready" | "still">("wait");
  const [sound, setSoundOn] = useState(true);
  const [down, setDown] = useState(false);

  useEffect(() => {
    let raf = 0, gone = false, before = 0, slow = 0, seen = 0, skip = false;
    const root = film.current!, el = canvas.current!, c = clock.current, off: (() => void)[] = [];
    const still = quiet();
    const setQuiet = setTimeout(() => { try { if (localStorage.getItem("freeskills-sound") === "off") { setSoundOn(false); setSound(false); } } catch {} }, 0);

    const measure = (): Places => {
      const o = el.getBoundingClientRect(), box = (q: string) => root.querySelector(q)!.getBoundingClientRect();
      const lines = [...root.querySelectorAll("h1 button > span")].map((n) => { const r = n.getBoundingClientRect(); return { a: r.left - o.left, b: r.right - o.left, floor: r.bottom - o.top - r.height * 0.17 }; });
      const b = box(".film .button"), key = box(".film-key"), beside = matchMedia("(min-width: 961px), (max-height: 500px) and (min-width: 561px)").matches;
      const left = beside ? Math.max(400, Math.max(...lines.map((l) => l.b))) : 0, top = beside ? 64 : box(".film-ways").bottom - o.top + 4, bottom = key.top - o.top - 4;
      root.style.setProperty("--cut", `${beside ? left - 20 : top}px`); root.dataset.side = String(beside);
      const size = Math.min(48, (lines[1].floor - lines[0].floor) * 0.6), lead = box(".film .lead"), acts = box(".film-actions"), end = box(".film-actions .button").right - o.left;
      const row = (from: number, to: number, floor: number) => ({ from, to, floor });
      return {
        rolls: [
          row(-size, lines[0].a, Math.max(size * 1.2, lines[0].floor - (lines[1].floor - lines[0].floor) * 1.5)),
          ...lines.map((l, i) => (i % 2 ? row(l.b + size * 0.6, l.a, l.floor) : row(l.a, l.b + size * 0.6, l.floor))),
          row(lead.left - o.left, Math.min(lead.right - o.left, lines[1].b + size * 2), lead.top - o.top + 52), row(end, acts.left - o.left + size / 2, acts.bottom - o.top - 2),
        ],
        button: [b.left - o.left + size / 2, b.bottom - o.top - 2], size, region: { x: left, y: top, w: o.width - left, h: Math.max(120, bottom - top) },
      };
    };

    (async () => {
      try {
        // The cube builds the page, so it is the first thing to load. Weak and data-saving devices get the finished page at once.
        const me = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
        if (me.connection?.saveData || (me.deviceMemory ?? 8) <= 2) throw new Error("light version");
        const [{ createStage }] = await Promise.all([import("@/lib/stage"), document.fonts.load('600 40px "Instrument Sans Variable"')]);
        if (gone) return;
        const type = (letters.current = createLetters(root));
        const s = (stage.current = createStage(el, innerWidth < 700, matchMedia("(pointer: coarse)").matches, (name, power = 1, n = 0, x, y) => {
          play(name, power, n);
          if (x !== undefined && !quiet()) { const o = el.getBoundingClientRect(), f = root.getBoundingClientRect(); dispatchEvent(new CustomEvent("ripple", { detail: { x: x + o.left, y: y! + o.top, power: power * 0.7 } })); type.shock(x + o.left - f.left, y! + o.top - f.top, power * (c.t < INTRO ? 0.3 : 0.7)); }
        }, (row, x, right) => trace(row, x + el.getBoundingClientRect().left, right)));
        /** Everything the cube has passed exists. */
        const trace = (row: number, x: number, right: boolean) => {
          if (row >= 1) type.trace(Math.min(row, 5) - 1, x - root.getBoundingClientRect().left, row > 4 || right);
          if (row >= 5) root.querySelectorAll<HTMLElement>(".lead span:not(.on)").forEach((w) => { if (row > 5 || w.getBoundingClientRect().left < x) w.classList.add("on"); });
        };
        const on = <K extends keyof WindowEventMap>(name: K, f: (e: WindowEventMap[K]) => void, passive = true) => { addEventListener(name, f, { passive }); off.push(() => removeEventListener(name, f)); };
        const fit = () => { s.resize(measure()); type.measure(); };
        fit();
        on("resize", () => { fit(); s.draw(c.t, c.idle, 0); });
        let lx = 0, ly = 0;
        on("pointermove", (e) => {
          if (quiet()) return;
          s.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
          const f = root.getBoundingClientRect();
          if (e.pointerType === "mouse") type.push(e.clientX - f.left, e.clientY - f.top, Math.max(-30, Math.min(30, e.clientX - lx)), Math.max(-30, Math.min(30, e.clientY - ly)));
          lx = e.clientX; ly = e.clientY;
        });
        on("keydown", (e) => {
          if (e.code !== "Space" || e.metaKey || e.ctrlKey || e.altKey) return;
          // A focused button or link keeps its own Space.
          if (e.target instanceof Element && e.target.closest("a, button:not(.film-key), input, textarea")) return;
          e.preventDefault(); setDown(true); root.dataset.toy = "";
          if (!e.repeat) { wake(); s.jump(); }
        }, false);
        on("keyup", (e) => { if (e.code === "Space") setDown(false); });
        on("blur", () => setDown(false));

        if (still) { c.t = END; c.idle = 2; c.playing = false; setMode("pause"); type.settle(); } else {
          // The words are there from the first moment, so nobody waits to read. The cube begins with its jump. It writes them only when somebody plays the film again.
          c.t = LEAP - 0.1; type.settle();
        }
        show(c.t);
        let seenNow = true;
        const eye = new IntersectionObserver((l) => { seenNow = l.at(-1)!.isIntersecting; }); eye.observe(root); off.push(() => eye.disconnect());
        const frame = (ms: number) => {
          raf = requestAnimationFrame(frame);
          if (!seenNow) { before = ms; return; } // scrolled away: the film waits
          const dt = Math.min(0.05, (ms - (before || ms)) / 1000); before = ms;
          if (seen < 45 && dt) { seen++; if (dt > 0.036) slow++; if (seen === 45 && slow > 22) s.lighten(); }
          // Nothing is moving after the end except the slow idle, so half the frames are enough.
          if (c.t >= END && !s.holding() && c.idle > 1 && (skip = !skip)) { before = ms - dt * 1000; return; }
          if (c.playing) { if (!s.holding() && c.t < END) c.t = Math.min(END, c.t + dt * (c.t < INTRO ? QUICK : 1)); if (c.t >= END) c.idle += dt; }
          if (c.t < INTRO) show(c.t); else if (c.t < INTRO + 0.5) show(99);
          type.step(dt);
          s.draw(c.t, c.idle, c.playing || s.holding() || quiet() ? dt : 0);
          setInside(c.t < INTRO + 0.15 || c.t >= END ? -1 : Math.min(3, Math.floor((c.t - INTRO) / CHAPTER)));
        };
        raf = requestAnimationFrame(frame);
        setLook("ready");
      } catch { show(99); setLook("still"); root.querySelectorAll<HTMLElement>("[data-l]").forEach((n) => { n.style.color = ""; n.style.transform = ""; }); }
    })();
    return () => { gone = true; clearTimeout(setQuiet); cancelAnimationFrame(raf); off.forEach((f) => f()); hush(); stage.current?.dispose(); stage.current = null; delete document.documentElement.dataset.shown; };
  }, []);

  const jump = (i: number, e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail) e.currentTarget.blur(); // so that Space belongs to the cube again
    const c = clock.current;
    wake(); letters.current?.settle(); show(99); stage.current?.reset();
    if (quiet()) { c.t = INTRO + CHAPTER * (i + 1) - 0.01; return; }
    Object.assign(c, { t: INTRO + CHAPTER * i + 0.16, idle: 0, playing: true }); setMode("play");
  };
  const control = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail) e.currentTarget.blur();
    const c = clock.current;
    if (!c.playing && c.t >= END && !quiet()) { Object.assign(c, { t: 0, idle: 0 }); stage.current?.reset(); letters.current?.hide(); film.current?.querySelectorAll(".lead span").forEach((w) => w.classList.remove("on")); }
    c.playing = !c.playing; setMode(c.playing ? "play" : "pause");
  };
  const toggleSound = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail) e.currentTarget.blur();
    setSoundOn(!sound); setSound(!sound); if (!sound) setTimeout(() => play("join"), 60);
    try { localStorage.setItem("freeskills-sound", sound ? "off" : "on"); } catch {}
  };
  // A new link moves the words, so the cube measures its way again.
  const again = useCallback(() => { dispatchEvent(new Event("resize")); }, []);
  const press = () => { film.current!.dataset.toy = ""; wake(); stage.current?.jump(); };

  return (<>
    <section className="film" ref={film} data-inside={inside >= 0}>
      <div className="film-stage" data-look={look} aria-hidden="true">
        <canvas ref={canvas} />
        {look === "still" && <img src={`${site.basePath}/front.webp`} alt="" />}
      </div>
      <div className="film-touch" onPointerDown={press} onPointerMove={(e) => { if (e.clientY > innerHeight * 0.55 || e.clientX > innerWidth * 0.55) film.current!.dataset.toy = ""; }} aria-hidden="true" />
      <div className="wrap film-words">
        <h1>
          {chapters.map((c, i) => (
            <button key={c.line} type="button" aria-label={say(c.line)} aria-pressed={inside === i} data-dim={inside >= 0 && inside !== i} onClick={(e) => jump(i, e)}>
              <span aria-hidden="true">{(lang !== "en" ? pieces(say(c.line)) : [...c.line]).map((l, n) => (l === " " ? " " : <i key={n} data-l={i}>{l}</i>))}</span>
            </button>
          ))}
        </h1>
        <p className="lead" key={inside} data-new={inside >= 0 || undefined}>
          {pieces(say(inside < 0 ? rest : chapters[inside].text)).filter((x) => x !== " ").map((w, i) => <span key={i} style={{ animationDelay: `${i * 28}ms` }}>{w}{gap}</span>)}
        </p>
        <div className="film-actions">
          <Link className="button" href="/learn/">{say("Start learning")}</Link>
        </div>
        <p className="film-ways"><Link href="/build/">{say("Build a project")}</Link><Link href="/jobs/internships/">{say("Find internships")}</Link><Resume onShow={again} /></p>
      </div>
      <div className="film-controls">
        <button type="button" className="film-control" onClick={control} aria-label={mode === "play" ? say("Pause the animation") : say("Play the animation")}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{mode === "pause" ? <path d="M7 4.5v15l12-7.5z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}</svg>
        </button>
        <button type="button" className="film-control" onClick={toggleSound} aria-pressed={sound} aria-label={say("Sound")}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4.5v-15L8 9z" /><path className="wave" d={sound ? "M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" : "M16.5 9.5l5 5M21.5 9.5l-5 5"} /></svg>
        </button>
      </div>
      <button type="button" className="film-key" data-down={down} onPointerDown={() => { setDown(true); press(); }} onPointerUp={() => setDown(false)} onPointerLeave={() => setDown(false)}
        onClick={(e) => { if (!e.detail) press(); else e.currentTarget.blur(); }} onKeyDown={(e) => { if (e.code === "Space") e.preventDefault(); }}>
        <span className="on-keys">{say("Space")}</span><span className="on-touch">{say("Jump")}</span>
      </button>
    </section>
    {/* On a phone the first screen has one button. The other two ways wait here, right under it. */}
    <nav className="film-also wrap" aria-label={say("More")}><Link href="/build/">{say("Build a project")}</Link><Link href="/jobs/internships/">{say("Find internships")}</Link></nav>
  </>);
}
