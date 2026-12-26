"use client";
import { useEffect, useRef } from "react";
import { Soft, World, type Look } from "@/lib/jelly";

type Cast = { look: Look; at: number; size: number; tone: keyof typeof tones };
const tones = { peach: ["#ffb8a5", "#ee9580"], lilac: ["#c9bcf7", "#a392e6"], mint: ["#b4e3d1", "#86c9b1"], butter: ["#ffe09a", "#eec263"], blue: ["#b5c6fb", "#8aa2ee"] } as const;
const INK = "#2a2c40";

/** Soft vector bodies with real weight. Pick one up, throw it, or tap a mascot and it jumps. */
export function Jelly({ cast, solid, cheer = 0, className = "" }: { cast: Cast[]; solid?: string; cheer?: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null), glad = useRef<() => void>(undefined), who = JSON.stringify(cast);
  useEffect(() => { if (cheer) glad.current?.(); }, [cheer]);
  useEffect(() => {
    const c = canvas.current!, home = c.parentElement!, g = c.getContext("2d")!, world = new World(), still = matchMedia("(prefers-reduced-motion: reduce)").matches, list: Cast[] = JSON.parse(who);
    let raf = 0, last = 0, seen = false, look = { x: 0, y: 0 }, down = 0, big = 1;
    const measure = () => {
      const b = c.getBoundingClientRect(), k = Math.min(2, devicePixelRatio); if (!b.width) return;
      const from = world.w; world.w = b.width; world.h = b.height - 10; c.width = b.width * k; c.height = b.height * k; g.setTransform(k, 0, 0, k, 0, 0);
      world.solids = solid ? [...home.querySelectorAll(solid)].map((e) => { const r = e.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top + r.height * 0.1, w: r.width, h: r.height * 0.8 }; }) : [];
      if (!world.bodies.length) { big = b.width < 620 ? 0.62 : 1; list.forEach((x, i) => { const [f, d] = tones[x.tone], r = x.size * big; world.bodies.push(new Soft(x.look, r, Math.max(r, Math.min(b.width - r, x.at * b.width)), still ? world.h - r * 1.4 : -r - i * 46, f, d)); }); }
      else if (Math.abs(from - b.width) > 2) for (const s of world.bodies) for (const p of s.pts) { const d = (s.x / from) * b.width - s.x; p.x += d; p.px += d; }
    };
    const paint = () => {
      g.clearRect(0, 0, world.w, world.h + 10); g.lineCap = "round"; g.lineJoin = "round";
      for (const b of world.bodies) { const up = Math.max(0, world.h - b.y - b.r), k = 1 - Math.min(0.75, up / 260); g.fillStyle = `rgb(74 88 150 / ${0.13 * k})`; g.beginPath(); g.ellipse(b.x, world.h + 3, b.r * 1.05 * k, 5 * k, 0, 0, 7); if (!world.solids.some((s) => b.x > s.x && b.x < s.x + s.w && b.y < s.y)) g.fill(); }
      for (const b of world.bodies) {
        const cos = Math.cos(b.a), sin = Math.sin(b.a), at = (x: number, y: number) => [b.x + x * cos - y * sin, b.y + x * sin + y * cos] as const;
        if (b.person) {
          g.strokeStyle = b.deep; g.lineWidth = b.r * 0.2;
          for (const q of [-1, 1]) { const [x, y] = at(q * b.r * 0.4 * b.sx, b.r * 0.8 * b.sy), base = Math.max(y, ...b.pts.map((p) => p.y)), len = b.leg + b.r * 0.12, fy = b.ground && !b.held ? base + b.leg - b.r * 0.1 : y + len, fx = b.ground ? x : x - sin * len + Math.sin(performance.now() / 160 + q) * b.r * 0.08; g.beginPath(); g.moveTo(x, y); g.lineTo(fx, fy); g.stroke(); }
          for (const arm of b.arms) { g.beginPath(); g.moveTo(arm[0].x, arm[0].y); g.quadraticCurveTo(arm[1].x, arm[1].y, arm[2].x, arm[2].y); g.stroke(); }
        }
        g.fillStyle = b.fill; g.beginPath(); const n = b.pts.length, mid = (i: number) => { const p = b.pts[i % n], q = b.pts[(i + 1) % n]; return [(p.x + q.x) / 2, (p.y + q.y) / 2] as const; };
        g.moveTo(...mid(n - 1)); for (let i = 0; i < n; i++) { const p = b.pts[i]; g.quadraticCurveTo(p.x, p.y, ...mid(i)); } g.fill();
        g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.scale(b.sx, b.sy); const r = b.r;
        if (b.person) {
          const dx = look.x - b.x, dy = look.y - b.y, far = Math.hypot(dx, dy) || 1, m = Math.min(1, far / 120) * r * 0.075, ex = (dx / far) * m, ey = (dy / far) * m, shut = b.blink > 0 && !b.held;
          g.fillStyle = b.deep; g.globalAlpha = 0.55; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(q * r * 0.6, r * 0.2, r * 0.13, r * 0.085, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
          for (const q of [-1, 1]) { if (shut) { g.strokeStyle = INK; g.lineWidth = r * 0.075; g.beginPath(); g.arc(q * r * 0.33, -r * 0.1, r * 0.13, 0.15, Math.PI - 0.15); g.stroke(); continue; } g.fillStyle = "#fff"; g.beginPath(); g.ellipse(q * r * 0.33, -r * 0.1, r * 0.19, r * 0.235, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(q * r * 0.33 + ex, -r * 0.07 + ey, r * 0.115, 0, 7); g.fill(); }
          g.strokeStyle = g.fillStyle = INK; g.lineWidth = r * 0.08; g.beginPath();
          if (b.held || b.speed() > 620) { g.ellipse(0, r * 0.36, r * 0.12, r * 0.15, 0, 0, 7); g.fill(); } else if (b.joy > 0) { g.arc(0, r * 0.24, r * 0.23, 0, Math.PI); g.closePath(); g.fill(); } else { g.arc(0, r * 0.2, r * 0.19, 0.35, Math.PI - 0.35); g.stroke(); }
        } else { g.strokeStyle = "#fff"; g.globalAlpha = 0.75; g.lineWidth = r * 0.16; g.beginPath(); g.arc(0, 0, r * 0.62, Math.PI * 1.08, Math.PI * 1.42); g.stroke(); }
        g.restore();
      }
    };
    const over = (b: Soft) => b.y - b.r * 1.15 - 6;
    const live = (dt: number) => {
      for (const b of world.bodies) {
        if (!b.person) continue; b.blink -= dt; b.joy -= dt; b.wait -= dt; if (b.blink < -3.4 - b.r / 40) b.blink = 0.13;
        // Now and then it hops: sometimes to the nearest toy, mostly back to its own side.
        if (b.wait < 0 && b.ground && !b.held) { const t = world.bodies.filter((x) => !x.person).sort((p, q) => Math.abs(p.x - b.x) - Math.abs(q.x - b.x))[0], way = t && Math.random() < 0.4 && Math.abs(t.x - b.x) < world.w * 0.3 ? Math.sign(t.x - b.x) : Math.sign(world.w * list[world.bodies.indexOf(b)].at - b.x); b.wait = 2.6 + Math.random() * 3.6; b.hop(way * (60 + Math.random() * 90), 0.55 + Math.random() * 0.3, over(b)); }
      }
    };
    const frame = (now: number) => { raf = 0; const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; live(dt); world.run(dt); paint(); if (seen) raf = requestAnimationFrame(frame); };
    const spot = (e: PointerEvent) => { const b = c.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const move = (e: PointerEvent) => { look = spot(e); if (world.hand) { world.hand.x = look.x; world.hand.y = look.y; } else if (e.target === c) c.style.cursor = world.hit(look.x, look.y) ? "grab" : ""; };
    const press = (e: PointerEvent) => { const p = spot(e), b = world.hit(p.x, p.y); if (!b || still) return; down = performance.now(); b.held = true; world.hand = { b, ...p }; c.style.cursor = "grabbing"; try { c.setPointerCapture(e.pointerId); } catch {} };
    const drop = () => { const h = world.hand; if (!h) return; world.hand = null; h.b.held = false; c.style.cursor = ""; if (performance.now() - down < 220) { h.b.joy = 1.2; h.b.hop(0, h.b.person ? 1 : 1.5, over(h.b)); } };
    const touch = (e: TouchEvent) => { const t = e.touches[0], b = c.getBoundingClientRect(); if (world.hit(t.clientX - b.left, t.clientY - b.top)) e.preventDefault(); }; // the page still scrolls everywhere else
    glad.current = () => world.bodies.forEach((b) => { if (b.person) { b.joy = 1.8; b.hop(0, 1.15, over(b)); } else b.push((Math.random() - 0.5) * 300, -500 - Math.random() * 300); });
    measure(); if (still) { for (let i = 0; i < 90; i++) world.run(STILL); paint(); }
    const size = new ResizeObserver(() => { measure(); if (still) paint(); }); size.observe(home);
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting && !still; if (seen && !raf) { last = 0; raf = requestAnimationFrame(frame); } }); eye.observe(c);
    addEventListener("pointermove", move, { passive: true }); c.addEventListener("pointerdown", press); c.addEventListener("touchstart", touch, { passive: false }); addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
    return () => { cancelAnimationFrame(raf); size.disconnect(); eye.disconnect(); removeEventListener("pointermove", move); c.removeEventListener("pointerdown", press); c.removeEventListener("touchstart", touch); removeEventListener("pointerup", drop); removeEventListener("pointercancel", drop); };
  }, [who, solid]);
  return <canvas ref={canvas} className={`jelly ${className}`} aria-hidden="true" />;
}
const STILL = 1 / 60;
