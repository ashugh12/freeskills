"use client";
import "@/app/styles/skill.css";
import { Mini } from "@/components/Mini";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Qube, type Mood } from "@/components/Qube";
import { openRead } from "@/components/Reader";
import { FULL, simulate, type Setup } from "@/lib/server-model";

type Node = "people" | "door" | "server" | "cache" | "queue" | "db";
type Dot = { path: Node[]; at: number; x: number; y: number; vx: number; vy: number; hold: number; end: "ok" | "lost" | "no"; stuck?: Node; ink: number; spin: number; job?: boolean };
type Fix = { say: string; name?: string; key?: string; to?: Partial<Setup> };

const START: Setup = { servers: 1, shards: 1, index: false, cache: false, queue: false, limit: false };
const words = (n: number) => Math.round(n).toLocaleString("en-US");
const time = (ms: number) => (ms >= 1000 ? `${(ms / 1000).toFixed(ms >= 9950 ? 0 : 1)} s` : `${Math.max(1, Math.round(ms))} ms`);
/** The line goes from 10 to 1,000,000 requests a second. */
const rate = (v: number) => { const n = 10 ** (1 + v / 20), step = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1); return Math.min(FULL, Math.round(n / step) * step); };

/** What a careful engineer would do next. Only one idea at a time. */
function advice(want: number, s: Setup, m: ReturnType<typeof simulate>, killed: boolean): Fix {
  if (killed) return { say: s.servers > 1 ? "Some machines are gone. The others carry their work." : "The only machine is gone. So is everything." };
  if (m.dbLoad >= 0.9) {
    if (!s.index) return { say: "The database reads every row for each question.", name: "Add an index", key: "index", to: { index: true } };
    if (!s.cache) return { say: "The same questions come again and again.", name: "Remember answers", key: "cache", to: { cache: true } };
    if (!s.queue) return { say: "Everybody waits while we save.", name: "Save it later", key: "queue", to: { queue: true } };
    if (s.shards < 16) return { say: "One database cannot hold this.", name: "Split the data", key: "shards", to: { shards: s.shards * 4 } };
  }
  if (m.serverLoad >= 0.9) return s.servers < 1024 ? { say: "They fight at the door. I have two hands.", name: s.servers === 1 ? "Add servers" : "Add more servers", key: "servers", to: { servers: s.servers * 4 } } : { say: "This is my limit." };
  if (want >= FULL) return { say: `A million a second, on ${words(s.servers + s.shards + +s.cache + +s.queue)} machines. Somebody pays for them.` };
  if (m.serverLoad < 0.12 && s.servers > 1) return { say: "Most machines sleep, and still cost money.", name: "Remove some", key: "servers", to: { servers: s.servers / 4 } };
  return { say: want < 200 ? "Quiet morning. Pull the line to the right." : "I can do this all day. Give me more." };
}

/** A small server that lives. Every dot is a request, and the numbers come from a simple model. */
export function ServerRoom() {
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [v, setV] = useState(12), [setup, setSetup] = useState<Setup>(START), [rush, setRush] = useState(false), [killed, setKilled] = useState(false), [backlog, setBacklog] = useState(0), [all, setAll] = useState(false), [glad, setGlad] = useState(false);
  const want = rush ? Math.min(FULL, rate(v) * 10) : rate(v), alive = Math.max(0, setup.servers - (killed ? Math.max(1, setup.servers / 4) : 0));
  const m = simulate(want, { ...setup, servers: alive }), live = useRef({ want, setup, m, alive, backlog: 0 });
  useEffect(() => { live.current = { ...live.current, want, setup, m, alive }; });
  const tip = advice(want, setup, m, killed);
  const change = (to: Partial<Setup>) => { setSetup((s) => ({ ...s, ...to })); setGlad(true); setTimeout(() => setGlad(false), 1300); };
  const forAWhile = (set: (on: boolean) => void, ms: number) => { set(true); setTimeout(() => set(false), ms); };

  useEffect(() => {
    // The waiting line behind the counter grows and shrinks in real time.
    const t = setInterval(() => { const l = live.current; l.backlog = l.setup.queue ? Math.max(0, l.backlog + l.m.pile * 0.25) : 0; setBacklog(l.backlog); }, 250);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = stage.current!, c = canvas.current!, g = c.getContext("2d")!, at = {} as Record<Node, { x: number; y: number; r: number; top: number }>;
    let W = 0, H = 0, raf = 0, last = 0, due = 0, jobs = 0, seen = false, tall = false;
    const dots: Dot[] = [], css = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#17171b";
    const measure = () => {
      const b = box.getBoundingClientRect(), k = Math.min(2, devicePixelRatio); if (!b.width) return;
      W = b.width; H = b.height; c.width = W * k; c.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); tall = W < 700;
      box.querySelectorAll<HTMLElement>("[data-node]").forEach((el) => { const r = el.getBoundingClientRect(); at[el.dataset.node as Node] = { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, r: tall ? r.height / 2 : r.width / 2, top: r.top - b.top }; });
    };
    const spawn = () => {
      const { m, setup } = live.current, p = Math.random(), base = { at: 0, vx: 0, vy: 0, hold: 0, ink: 0, spin: 0 }, from = at.people, start = { x: from.x + (Math.random() - 0.5) * 40, y: from.y + (Math.random() - 0.5) * 40 };
      if (p < m.refused) return dots.push({ ...base, ...start, path: ["people", "door", "people"], end: "no" });
      if (p < m.refused + m.lostDoor) return dots.push({ ...base, ...start, path: ["people", "door"], end: "lost", stuck: "door" });
      if (p < m.refused + m.lostDoor + m.lostDb) return dots.push({ ...base, ...start, path: ["people", "door", "server", "db"], end: "lost", stuck: "db" });
      const q = Math.random();
      const mid: Node[] = q < 0.1 ? (setup.queue ? ["queue"] : ["db"]) : setup.cache && q < 0.955 ? ["cache"] : ["db"];
      dots.push({ ...base, ...start, path: ["people", "door", "server", ...mid, "server", "people"], end: "ok" });
    };
    const step = (dt: number) => {
      const { want, m, setup, backlog } = live.current, s = dt / 1000, lines = dots.filter((d) => d.hold > 0 && !d.ink);
      due += s * (3 + (Math.log10(want) - 1) * (tall ? 6 : 10));
      while (due > 1) { due--; if (dots.length < (tall ? 110 : 190)) spawn(); }
      // Saved work leaves the counter slowly and goes to the database.
      if (setup.queue && backlog + want > 0) { jobs += s * 2.4; if (jobs > 1) { jobs = 0; dots.push({ path: ["queue", "db"], at: 0, x: at.queue.x, y: at.queue.y, vx: 0, vy: 0, hold: 0, end: "ok", ink: 0, spin: 0, job: true }); } }
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        if (d.ink) { d.vy += 1500 * s; d.x += d.vx * s; d.y += d.vy * s; d.spin += s * 7; if (d.y > H + 20) dots.splice(i, 1); continue; }
        if (d.hold > 0) {
          // Waiting: everybody wants the same place, and nobody wants to be touched.
          const n = at[d.stuck!], tx = tall ? n.x : n.x - n.r - 16, ty = tall ? n.y - n.r - 14 : n.y;
          let ax = (tx - d.x) * 26, ay = (ty - d.y) * 26;
          for (const o of lines) { if (o === d || o.stuck !== d.stuck) continue; const dx = d.x - o.x, dy = d.y - o.y, q = Math.hypot(dx, dy) || 1; if (q < 15) { ax += (dx / q) * (15 - q) * 190; ay += (dy / q) * (15 - q) * 190; } }
          d.vx = (d.vx + ax * s) * 0.86 + (Math.random() - 0.5) * 26; d.vy = (d.vy + ay * s) * 0.86 + (Math.random() - 0.5) * 26;
          d.x += d.vx * s; d.y += d.vy * s; d.hold -= s;
          if (d.hold <= 0) { d.ink = 1; d.vx = -50 - Math.random() * 130; d.vy = -220 - Math.random() * 160; }
          continue;
        }
        const next = d.path[d.at + 1]; if (!next) { dots.splice(i, 1); continue; }
        const n = at[next]; if (!n) { dots.splice(i, 1); continue; }
        const last = d.at + 2 >= d.path.length, slow = d.job ? 0.5 : next === "db" && !d.stuck ? Math.max(0.35, 1 - m.dbLoad * 0.6) : 1, speed = (tall ? 330 : 430) * slow, dx = n.x - d.x, dy = n.y - d.y, q = Math.hypot(dx, dy) || 1, near = d.stuck === next && last ? n.r + 46 : 13;
        if (q < near) {
          if (d.stuck === next) { d.hold = 0.9 + Math.random() * 2.2; d.vx = (dx / q) * 160; d.vy = (dy / q) * 160; continue; }
          d.at++; continue;
        }
        d.vx += ((dx / q) * speed - d.vx) * Math.min(1, s * 9); d.vy += ((dy / q) * speed - d.vy) * Math.min(1, s * 9);
        d.x += d.vx * s; d.y += d.vy * s;
      }
    };
    const paint = () => {
      g.clearRect(0, 0, W, H);
      g.strokeStyle = "#c9cbd4"; g.lineWidth = 3; g.lineCap = "round"; g.setLineDash([0.1, 9]);
      const { setup } = live.current, line = (a: Node, b: Node) => { if (!at[a] || !at[b]) return; g.beginPath(); g.moveTo(at[a].x, at[a].y); g.lineTo(at[b].x, at[b].y); g.stroke(); };
      line("people", "door"); line("door", "server"); line("server", "db"); if (setup.cache) line("server", "cache"); if (setup.queue) { line("server", "queue"); line("queue", "db"); } g.setLineDash([]);
      for (const d of dots) {
        const home = d.end === "ok" && !d.job && d.at > 2, r = 4.6;
        g.save(); g.translate(d.x, d.y); if (d.ink) g.rotate(d.spin);
        g.fillStyle = d.ink ? css : d.end === "no" && d.at > 0 ? "#8b8c96" : home ? "#6f62b5" : "#c8c0ec";
        g.beginPath(); g.roundRect(-r, -r, r * 2, r * 2, 2.6); g.fill(); g.restore();
      }
    };
    const frame = (now: number) => { raf = 0; const dt = Math.min(40, now - (last || now)); last = now; step(dt / 2); step(dt / 2); paint(); if (seen) raf = requestAnimationFrame(frame); };
    measure();
    const size = new ResizeObserver(measure); size.observe(box);
    const kids = new MutationObserver(measure); kids.observe(box, { childList: true, subtree: true });
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = 0; measure(); raf = requestAnimationFrame(frame); } }); eye.observe(box);
    return () => { cancelAnimationFrame(raf); size.disconnect(); kids.disconnect(); eye.disconnect(); };
  }, []);

  const mood: Mood = !alive ? "down" : glad ? "happy" : m.serverLoad >= 1 || m.dbLoad >= 1 ? "down" : Math.max(m.serverLoad, m.dbLoad) > 0.6 ? "busy" : want >= FULL ? "happy" : "calm";
  const pct = m.ok >= 0.9995 ? "100%" : `${(m.ok * 100).toFixed(m.ok < 0.1 ? 1 : 0)}%`, load = (x: number) => ({ "--load": Math.min(1, x), "--beat": `${Math.max(0.12, 1.4 - x * 1.2)}s` }) as CSSProperties;
  const level = (x: number) => (x >= 0.95 ? "full" : x > 0.6 ? "high" : "fine"), stacks = Math.min(3, Math.log(setup.servers) / Math.log(4)), copies = Math.log(setup.shards) / Math.log(4);
  const switches: [keyof Setup, string][] = [["index", "Index"], ["cache", "Cache"], ["queue", "Queue"], ["limit", "Limit at the door"]];
  const list = ["share-load", "no-memory", "server-cache", "job-queue", "db-index", "say-no"];
  return (
    <section className="room3" aria-labelledby="room3-title">
      <div className="room3-head"><h2 id="room3-title">This is a server. Try to break it.</h2><p className="room3-key"><i data-c="ask" />Request <i data-c="ok" />Answer <i data-c="lost" />Lost</p></div>
      <div className="room3-stage" ref={stage} data-cache={setup.cache} data-queue={setup.queue}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="n-people" data-node="people"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="22" r="8" /><circle cx="44" cy="22" r="8" /><circle cx="32" cy="30" r="9" /><path d="M8 50c0-10 5-15 12-15M56 50c0-10-5-15-12-15M18 56c0-10 6-15 14-15s14 5 14 15z" /></svg><b>People</b></div>
        <button type="button" className="n-door" data-node="door" data-limit={setup.limit} onClick={() => openRead("share-load", list)}><svg viewBox="0 0 48 64" aria-hidden="true"><path d="M6 60V6h36v54M2 60h44" />{setup.limit ? <path d="M12 34h24M12 34a3 3 0 1 0-.1 0" /> : <path d="M34 34h.1" />}</svg><b>Door</b></button>
        <button type="button" className="n-server" data-node="server" data-level={level(m.serverLoad)} data-dead={!alive} style={load(m.serverLoad)} onClick={() => openRead("process-and-port", ["process-and-port", ...list])}>
          {Array.from({ length: stacks }, (_, i) => <span key={i} className="n-more" style={{ "--i": i + 1 } as CSSProperties} data-gone={killed && i === stacks - 1} />)}
          <span className="n-face"><Qube mood={mood} size={74} /><span className="n-lights" aria-hidden="true"><i /><i /><i /></span><span className="n-bar" aria-hidden="true" /></span><b>{setup.servers === 1 ? "Server" : `${words(alive)} servers`}</b>
        </button>
        {setup.cache && <button type="button" className="n-cache" data-node="cache" onClick={() => openRead("server-cache", list)}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M27 4L10 27h12l-3 17 19-25H25z" /></svg><b>Cache</b></button>}
        {setup.queue && <button type="button" className="n-queue" data-node="queue" onClick={() => openRead("job-queue", list)}><span className="n-line" aria-hidden="true">{Array.from({ length: Math.min(6, Math.ceil(Math.log10(backlog + 1))) }, (_, i) => <i key={i} />)}</span><b>{backlog > 1 ? `${words(backlog)} wait` : "Queue"}</b></button>}
        <button type="button" className="n-db" data-node="db" data-level={level(m.dbLoad)} style={load(m.dbLoad)} onClick={() => openRead("db-index", list)}>
          <span className="n-disks">{Array.from({ length: copies + 1 }, (_, i) => <svg key={i} viewBox="0 0 72 84" aria-hidden="true"><path d="M4 14v56c0 6 14 11 32 11s32-5 32-11V14" /><path className="n-fill" d="M4 14v56c0 6 14 11 32 11s32-5 32-11V14z" /><ellipse cx="36" cy="14" rx="32" ry="11" />{setup.index && <path className="n-index" d="M24 42h24M24 52h24M24 62h15" />}</svg>)}</span><b>{setup.shards === 1 ? "Database" : `${setup.shards} databases`}</b>
        </button>
      </div>
      <div className="room3-desk">
        <label className="room3-pull"><span><b>{words(want)}</b> {want === 1 ? "request" : "requests"} every second</span><input type="range" min="0" max="100" step="1" value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={`${words(rate(v))} requests every second`} style={{ "--v": `${v}%` } as CSSProperties} /></label>
        <dl><div data-bad={m.ok < 0.99}><dt>Answered</dt><dd>{pct}</dd></div><div data-bad={m.slow > 1000}><dt>Slow answers take</dt><dd>{m.slow >= 10000 ? "too long" : time(m.slow)}</dd></div><div><dt>Machines</dt><dd>{words(setup.servers + setup.shards + +setup.cache + +setup.queue)}</dd></div></dl>
      </div>
      <div className="room3-talk">
        <p role="status">{tip.say}</p>
        {tip.to && <button type="button" className="button small" onClick={() => change(tip.to!)}>{tip.name}</button>}
        <span className="room3-break"><button type="button" disabled={rush} onClick={() => forAWhile(setRush, 6000)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18l6-7 4 3 6-9M20 5v5M20 5h-5" /></svg>Sudden crowd</button><button type="button" disabled={killed} onClick={() => forAWhile(setKilled, 6000)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v5M16 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v4" /></svg>Pull a plug</button><button type="button" aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Fewer controls" : "All controls"}</button></span>
      </div>
      {all && <div className="room3-all">
        {switches.map(([k, name]) => <button key={k} type="button" className="pill" aria-pressed={!!setup[k]} onClick={() => change({ [k]: !setup[k] })}>{name}</button>)}
        {([["servers", 1024, "server"], ["shards", 16, "database"]] as const).map(([k, most, name]) => <span key={k} className="room3-step"><button type="button" disabled={setup[k] <= 1} aria-label={`Fewer ${name}s`} onClick={() => change({ [k]: setup[k] / 4 })}>−</button>{words(setup[k])} {setup[k] === 1 ? name : `${name}s`}<button type="button" disabled={setup[k] >= most} aria-label={`More ${name}s`} onClick={() => change({ [k]: setup[k] * 4 })}>+</button></span>)}
        <Mini icon="again" onClick={() => { setSetup(START); setV(12); }}>Start again</Mini>
      </div>}
      <p className="fine">A simple model, not a measurement. One server answers 2,000 requests a second, and one database 10,000 quick questions, or 400 without an index. Nine of ten requests only read. Tap a machine to read about it.</p>
    </section>
  );
}
