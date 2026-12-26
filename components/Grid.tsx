"use client";
import { useEffect, useRef } from "react";

type V = { x: number; y: number; dx: number; dy: number; vx: number; vy: number };
/** One faint grid behind every page. Each crossing is a weight on a spring: the pointer pushes it, a landing sends a wave through it, and scrolling drags it. It rests when nothing moves. */
export function Grid() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current!, g = c.getContext("2d")!, still = matchMedia("(prefers-reduced-motion: reduce)").matches, waves: { x: number; y: number; r: number; p: number }[] = [];
    let W = 0, H = 0, cols = 0, rows = 0, v: V[] = [], raf = 0, last = 0, px = -999, py = -999, qx = -999, qy = -999, calm = 0, sy = scrollY, pull = 0;
    const fit = () => {
      const k = Math.min(2, devicePixelRatio); W = innerWidth; H = innerHeight; c.width = W * k; c.height = H * k; g.setTransform(k, 0, 0, k, 0, 0);
      const s = Math.max(40, W / 34); cols = Math.ceil(W / s) + 3; rows = Math.ceil(H / s) + 3; const x0 = (W - (cols - 1) * s) / 2, y0 = (H - (rows - 1) * s) / 2;
      v = Array.from({ length: cols * rows }, (_, i) => ({ x: x0 + (i % cols) * s, y: y0 + Math.floor(i / cols) * s, dx: 0, dy: 0, vx: 0, vy: 0 })); paint();
    };
    const line = (n: number, at: (i: number) => V) => { for (let i = 0; i < n; i++) { const a = at(i), x = a.x + a.dx, y = a.y + a.dy; if (!i) { g.moveTo(x, y); continue; } const b = at(i - 1); g.quadraticCurveTo(b.x + b.dx, b.y + b.dy, (b.x + b.dx + x) / 2, (b.y + b.dy + y) / 2); if (i === n - 1) g.lineTo(x, y); } };
    const paint = () => {
      g.clearRect(0, 0, W, H); g.strokeStyle = "rgb(38 28 84 / .085)"; g.lineWidth = 1; g.beginPath();
      for (let r = 0; r < rows; r++) line(cols, (i) => v[r * cols + i]); for (let q = 0; q < cols; q++) line(rows, (i) => v[i * cols + q]); g.stroke();
    };
    const frame = (now: number) => {
      raf = 0; const dt = Math.min(0.033, (now - (last || now - 16)) / 1000); last = now; let busy = 0;
      px += (qx - px) * Math.min(1, dt * 14); py += (qy - py) * Math.min(1, dt * 14);
      for (let i = waves.length - 1; i >= 0; i--) { waves[i].r += dt * 620; waves[i].p *= 1 - dt * 1.9; if (waves[i].r > 900 || waves[i].p < 0.04) waves.splice(i, 1); }
      for (const a of v) {
        let fx = -a.dx * 95, fy = -a.dy * 95 - pull * 26; const x = a.x + a.dx - px, y = a.y + a.dy - py, d = Math.hypot(x, y);
        if (d < 170) { const f = (1 - d / 170) ** 2 * 2300; fx += (x / (d || 1)) * f; fy += (y / (d || 1)) * f; }
        for (const w of waves) { const ex = a.x - w.x, ey = a.y - w.y, e = Math.hypot(ex, ey) || 1, near = 1 - Math.abs(e - w.r) / 70; if (near > 0) { fx += (ex / e) * near * w.p * 2600; fy += (ey / e) * near * w.p * 2600; } }
        a.vx = (a.vx + fx * dt) * (1 - 7.5 * dt); a.vy = (a.vy + fy * dt) * (1 - 7.5 * dt); a.dx += a.vx * dt; a.dy += a.vy * dt; busy = Math.max(busy, Math.abs(a.vx) + Math.abs(a.vy));
      }
      pull *= 1 - Math.min(1, dt * 9); paint(); calm = busy < 1.2 && !waves.length ? calm + 1 : 0;
      if (calm < 12 && !document.hidden) raf = requestAnimationFrame(frame); else last = 0;
    };
    const wake = () => { if (still) return; calm = 0; if (!raf) raf = requestAnimationFrame(frame); };
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse" && !e.pressure) return; if (qx < -900) { px = e.clientX; py = e.clientY; } qx = e.clientX; qy = e.clientY; wake(); };
    const leave = () => { qx = qy = px = py = -999; wake(); };
    const up = (e: PointerEvent) => { if (e.pointerType !== "mouse") leave(); };
    const ripple = (e: Event) => { const d = (e as CustomEvent<{ x: number; y: number; power: number }>).detail; if (waves.length < 5) waves.push({ x: d.x, y: d.y, r: 0, p: d.power }); wake(); };
    const tap = (e: PointerEvent) => ripple(new CustomEvent("ripple", { detail: { x: e.clientX, y: e.clientY, power: 0.55 } }));
    const scroll = () => { pull = Math.max(-40, Math.min(40, pull + (scrollY - sy) * 0.5)); sy = scrollY; wake(); };
    fit(); addEventListener("resize", fit); addEventListener("ripple", ripple); addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", tap, { passive: true }); addEventListener("pointerup", up); addEventListener("pointercancel", up); document.documentElement.addEventListener("pointerleave", leave); addEventListener("scroll", scroll, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); removeEventListener("ripple", ripple); removeEventListener("pointermove", move); removeEventListener("pointerdown", tap); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); document.documentElement.removeEventListener("pointerleave", leave); removeEventListener("scroll", scroll); };
  }, []);
  return <canvas ref={canvas} className="grid-bg" aria-hidden="true" />;
}
