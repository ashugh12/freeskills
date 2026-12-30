"use client";
import "@/app/styles/skill.css";
import { Mini } from "@/components/Mini";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/FrontendParts";
import { Qube, type Mood } from "@/components/Qube";
import { openRead } from "@/components/Reader";
import type { Scene } from "@/content/deep/types";
import { runScene } from "@/lib/scene";

type Dot = { path: string[]; at: number; x: number; y: number; vx: number; vy: number; hold: number; stuck?: string; bad?: "falls" | "caught"; ink: number; spin: number };
const words = (n: number) => Math.round(n).toLocaleString("en-US");
const time = (ms: number) => (ms >= 86_400_000 ? "days" : ms >= 3_600_000 ? `${Math.round(ms / 3_600_000)} h` : ms >= 120_000 ? `${Math.round(ms / 60_000)} min` : ms >= 1000 ? `${(ms / 1000).toFixed(ms < 9950 ? 1 : 0)} s` : `${Math.max(1, Math.round(ms))} ms`);

/** A small living machine for one skill. Every dot is a piece of work, and the numbers come from a simple model. */
export function Machine({ scene: s }: { scene: Scene }) {
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [v, setV] = useState(s.start), [on, setOn] = useState<string[]>([]), [rush, setRush] = useState(false), [trouble, setTrouble] = useState(false), [all, setAll] = useState(false), [glad, setGlad] = useState(false);
  const top = 10 ** s.to, rate = (x: number) => { const n = 10 ** (s.from + ((s.to - s.from) * x) / 100), step = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1); return Math.min(top, Math.round(n / step) * step); };
  const want = rush ? Math.min(top, rate(v) * 10) : rate(v), m = runScene(s, want, on, trouble), live = useRef({ m, on, want });
  useEffect(() => { live.current = { m, on, want }; });
  const here = s.nodes.filter((n) => !n.needs || on.includes(n.needs)), reads = s.nodes.flatMap((n) => (n.read ? [n.read] : []));
  const flip = (id: string) => { setOn((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id])); setGlad(true); setTimeout(() => setGlad(false), 1300); };
  const forAWhile = (set: (b: boolean) => void) => { set(true); setTimeout(() => set(false), 6000); };
  const next = m.load >= 0.9 ? s.boosts.find((b) => !on.includes(b.id)) : undefined, catchIt = !next && !on.includes(s.bad.fix) && (trouble || v > s.start + 12);
  const say = trouble && on.includes(s.bad.fix) ? s.trouble.say : next ? next.say : catchIt ? s.bad.say : m.load >= 1 ? "This is my limit." : want >= top ? s.win : s.calmly;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = stage.current!, c = canvas.current!, g = c.getContext("2d")!, at: Record<string, { x: number; y: number; r: number }> = {};
    let W = 0, H = 0, raf = 0, last = 0, due = 0, seen = false, tall = false;
    const dots: Dot[] = [], ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#17171b";
    const measure = () => {
      const b = box.getBoundingClientRect(), k = Math.min(2, devicePixelRatio); if (!b.width) return;
      W = b.width; H = b.height; c.width = W * k; c.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); tall = W < 700;
      for (const id of Object.keys(at)) delete at[id];
      box.querySelectorAll<HTMLElement>("[data-node]").forEach((el) => { const r = el.firstElementChild!.getBoundingClientRect(); at[el.dataset.node!] = { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, r: r.width / 2 }; });
    };
    const spawn = () => {
      const { m } = live.current, path = s.way.filter((id) => at[id]), from = at[path[0]]; if (!from) return;
      const d: Dot = { path, at: 0, x: from.x + (Math.random() - 0.5) * 34, y: from.y + (Math.random() - 0.5) * 34, vx: 0, vy: 0, hold: 0, ink: 0, spin: 0 };
      if (Math.random() < m.lost) d.stuck = s.gate; else if (Math.random() < m.share) d.bad = m.caught ? "caught" : "falls";
      dots.push(d);
    };
    const step = (dt: number) => {
      const { m, want } = live.current, sec = dt / 1000, waiting = dots.filter((d) => d.hold > 0 && !d.ink);
      due += sec * (3 + ((Math.log10(want) - s.from) / (s.to - s.from)) * (tall ? 24 : 42));
      while (due > 1) { due--; if (dots.length < (tall ? 100 : 180)) spawn(); }
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        if (d.ink) { d.vy += 1500 * sec; d.x += d.vx * sec; d.y += d.vy * sec; d.spin += sec * 7; if (d.y > H + 20) dots.splice(i, 1); continue; }
        if (d.hold > 0) {
          const n = at[d.stuck!]; if (!n) { dots.splice(i, 1); continue; }
          let ax = ((tall ? n.x : n.x - n.r - 15) - d.x) * 26, ay = ((tall ? n.y - n.r - 13 : n.y) - d.y) * 26;
          for (const o of waiting) { if (o === d) continue; const dx = d.x - o.x, dy = d.y - o.y, q = Math.hypot(dx, dy) || 1; if (q < 15) { ax += (dx / q) * (15 - q) * 190; ay += (dy / q) * (15 - q) * 190; } }
          d.vx = (d.vx + ax * sec) * 0.86 + (Math.random() - 0.5) * 26; d.vy = (d.vy + ay * sec) * 0.86 + (Math.random() - 0.5) * 26; d.x += d.vx * sec; d.y += d.vy * sec; d.hold -= sec;
          if (d.hold <= 0) { d.ink = 1; d.vx = -50 - Math.random() * 130; d.vy = -220 - Math.random() * 160; }
          continue;
        }
        const id = d.path[d.at + 1], n = at[id]; if (!n) { dots.splice(i, 1); continue; }
        const speed = (tall ? 300 : 400) * (s.hot.includes(id) ? Math.max(0.35, 1 - m.load * 0.55) : 1), dx = n.x - d.x, dy = n.y - d.y, q = Math.hypot(dx, dy) || 1;
        if (q < (d.stuck === id ? n.r + 44 : 13)) {
          if (d.stuck === id) { d.hold = 0.9 + Math.random() * 2.2; d.vx = (dx / q) * 160; d.vy = (dy / q) * 160; continue; }
          d.at++;
          // Bad work is thrown out at the check, or it falls at the end, in front of people.
          if ((d.bad === "caught" && id === s.bad.catcher) || (d.bad === "falls" && id === s.bad.at)) { d.ink = 1; d.vx = (Math.random() - 0.5) * 160; d.vy = -260; }
          else if (d.at >= d.path.length - 1) dots.splice(i, 1);
          continue;
        }
        d.vx += ((dx / q) * speed - d.vx) * Math.min(1, sec * 9); d.vy += ((dy / q) * speed - d.vy) * Math.min(1, sec * 9); d.x += d.vx * sec; d.y += d.vy * sec;
      }
    };
    const paint = () => {
      g.clearRect(0, 0, W, H); g.strokeStyle = "#c9cbd4"; g.lineWidth = 3; g.lineCap = "round"; g.setLineDash([0.1, 9]);
      const way = s.way.filter((id) => at[id]); g.beginPath(); way.forEach((id, i) => (i ? g.lineTo(at[id].x, at[id].y) : g.moveTo(at[id].x, at[id].y))); g.stroke(); g.setLineDash([]);
      const half = way.indexOf(s.nodes.find((n) => n.me)!.id);
      for (const d of dots) { g.save(); g.translate(d.x, d.y); if (d.ink) g.rotate(d.spin); g.fillStyle = d.ink ? ink : d.at >= half && !d.stuck ? "#6f62b5" : "#c8c0ec"; g.beginPath(); g.roundRect(-4.6, -4.6, 9.2, 9.2, 2.6); g.fill(); g.restore(); }
    };
    const frame = (now: number) => { raf = 0; const dt = Math.min(40, now - (last || now)); last = now; step(dt / 2); step(dt / 2); paint(); if (seen) raf = requestAnimationFrame(frame); };
    measure();
    const size = new ResizeObserver(measure); size.observe(box);
    const kids = new MutationObserver(measure); kids.observe(box, { childList: true });
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = 0; measure(); raf = requestAnimationFrame(frame); } }); eye.observe(box);
    return () => { cancelAnimationFrame(raf); size.disconnect(); kids.disconnect(); eye.disconnect(); };
  }, [s]);

  const mood: Mood = glad ? "happy" : m.load >= 1 ? "down" : m.load > 0.6 || (trouble && !on.includes(s.bad.fix)) ? "busy" : want >= top ? "happy" : "calm";
  const pct = (x: number) => (x >= 0.9995 ? "100%" : x < 0.0005 ? "0%" : `${(x * 100).toFixed(x < 0.1 ? 1 : 0)}%`);
  return (
    <section className="room3" aria-labelledby="room3-title">
      <div className="room3-head"><h2 id="room3-title">{s.title}</h2><p className="room3-key"><i data-c="ask" />Coming in <i data-c="ok" />Done <i data-c="lost" />Lost or wrong</p></div>
      <div className="mach" ref={stage}>
        <canvas ref={canvas} aria-hidden="true" />
        {here.map((n) => {
          const hot = s.hot.includes(n.id), style = { "--x": `${n.x}%`, "--y": `${n.y}%`, "--load": Math.min(1, m.load), "--beat": `${Math.max(0.12, 1.4 - m.load * 1.2)}s` } as CSSProperties, face = n.me ? <span className="n-face"><Qube mood={mood} size={62} /><span className="n-lights" aria-hidden="true"><i /><i /><i /></span><span className="n-bar" aria-hidden="true" /></span> : <span className="mach-tile" data-hot={hot}><Icon id={n.icon} />{hot && <span className="n-bar" aria-hidden="true" />}</span>;
          const props = { className: "mach-node", "data-node": n.id, "data-me": n.me, "data-level": hot && m.load >= 0.95 ? "full" : "fine", style } as const;
          return n.read ? <button key={n.id} type="button" {...props} onClick={() => openRead(n.read!, reads)}>{face}<b>{n.name}</b></button> : <div key={n.id} {...props}>{face}<b>{n.name}</b></div>;
        })}
      </div>
      <div className="room3-desk">
        <label className="room3-pull"><span><b>{words(want)}</b> {s.unit}</span><input type="range" min="0" max="100" step="1" value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={`${words(rate(v))} ${s.unit}`} style={{ "--v": `${v}%` } as CSSProperties} /></label>
        <dl><div data-bad={m.done < 0.99}><dt>{s.done}</dt><dd>{pct(m.done)}</dd></div><div data-bad={m.wrong > 0.02}><dt>{s.bad.name}</dt><dd>{pct(m.wrong)}</dd></div><div data-bad={m.load >= 1}><dt>{s.wait}</dt><dd>{m.load >= 1 ? "too long" : time(m.slow)}</dd></div></dl>
      </div>
      <div className="room3-talk">
        <p role="status">{say}</p>
        {(next || catchIt) && <button type="button" className="button small" onClick={() => flip(next ? next.id : s.bad.fix)}>{next ? next.name : s.bad.button}</button>}
        <span className="room3-break"><button type="button" disabled={rush} onClick={() => forAWhile(setRush)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18l6-7 4 3 6-9M20 5v5M20 5h-5" /></svg>{s.rush}</button><button type="button" disabled={trouble} onClick={() => forAWhile(setTrouble)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3zM12 10v5M12 17.500h.1" /></svg>{s.trouble.name}</button><button type="button" aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Fewer controls" : "All controls"}</button></span>
      </div>
      {all && <div className="room3-all">{[...s.boosts.map((b) => [b.id, b.name]), [s.bad.fix, s.bad.button]].map(([id, name]) => <button key={id} type="button" className="pill" aria-pressed={on.includes(id)} onClick={() => flip(id)}>{name}</button>)}<Mini icon="again" onClick={() => { setOn([]); setV(s.start); }}>Start again</Mini></div>}
      <p className="fine">A simple model with round numbers, not a measurement. {s.note} Tap a part to read about it.</p>
    </section>
  );
}
