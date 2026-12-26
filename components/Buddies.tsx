"use client";
import { useEffect, useRef, useState } from "react";
import { Soft, World, type Look } from "@/lib/jelly";

export type Cast = { look: Look; at: number; size: number; color: number };
/** The 3D cube from the first page, on every page. Pick it up, throw it, or tap it. The 3D part loads only when it comes into view. */
export function Buddies({ cast, solid, cheer = 0 }: { cast: Cast[]; solid?: string; cheer?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null), glad = useRef<() => void>(undefined), who = JSON.stringify(cast), [ready, setReady] = useState(false);
  useEffect(() => { if (cheer) glad.current?.(); }, [cheer]);
  useEffect(() => {
    const c = canvas.current!, home = c.parentElement!, world = new World(), still = matchMedia("(prefers-reduced-motion: reduce)").matches, list: Cast[] = JSON.parse(who);
    let raf = 0, last = 0, seen = false, gone = false, asked = false, look = { x: 0, y: 0 }, down = 0, show: Awaited<ReturnType<typeof load>> | undefined;
    const load = async () => (await import("@/lib/buddies")).createBuddies(c, world);
    const measure = () => {
      const w = home.clientWidth, h = home.clientHeight, from = world.w; if (!w) return; world.w = w; world.h = h - 16;
      world.solids = solid ? [...home.querySelectorAll<HTMLElement>(solid)].map((e) => { let x = 0, y = 0; for (let n: HTMLElement | null = e; n && n !== home; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop; } return { x, y: y + e.offsetHeight * 0.13, w: e.offsetWidth, h: e.offsetHeight * 0.76 }; }) : [];
      if (!world.bodies.length) list.forEach((x, i) => { const r = x.size * (w < 620 ? 0.52 : 1), b = new Soft(x.look, r, Math.max(r, Math.min(w - r, x.at * w)), still ? world.h - r : -r - i * 62, x.color); b.home = x.at; world.bodies.push(b); });
      else if (Math.abs(from - w) > 2) for (const s of world.bodies) { const d = (s.x / from) * w - s.x; for (const p of s.pts) { p.x += d; p.px += d; } }
      show?.resize(w, h);
    };
    const over = (b: Soft) => b.y - b.r * 1.3 - 6;
    const live = (dt: number) => { for (const b of world.bodies) { if (!b.person) continue; b.blink -= dt; b.joy -= dt; b.wait -= dt; if (b.blink < -3.4 - b.r / 40) b.blink = 0.12; if (b.wait < 0 && b.ground && !b.held) { b.wait = 3 + Math.random() * 4; b.hop(Math.sign(world.w * b.home - b.x) * (50 + Math.random() * 90), 0.5 + Math.random() * 0.3, over(b)); } } };
    const frame = (now: number) => { raf = 0; const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; live(dt); world.run(dt); show!.draw(look); if (seen) raf = requestAnimationFrame(frame); };
    const go = async () => {
      if (!asked) { asked = true; try { const s = await load(); if (gone) { s.dispose(); return; } show = s; measure(); if (still) { for (let i = 0; i < 90; i++) world.run(1 / 60); s.draw({ x: world.w / 2, y: 0 }); } setReady(true); } catch { return; } }
      if (show && seen && !raf && !still) { last = 0; raf = requestAnimationFrame(frame); }
    };
    world.land = (x, y, power) => { const o = c.getBoundingClientRect(); dispatchEvent(new CustomEvent("ripple", { detail: { x: x + o.left, y: y + o.top, power } })); };
    const spot = (e: PointerEvent) => { const b = c.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const move = (e: PointerEvent) => { look = spot(e); if (world.hand) { world.hand.x = look.x; world.hand.y = look.y; } else if (e.target === c) c.style.cursor = world.hit(look.x, look.y) ? "grab" : ""; };
    const press = (e: PointerEvent) => { const p = spot(e), b = world.hit(p.x, p.y); if (!b || still) return; down = performance.now(); b.held = true; world.hand = { b, ...p }; c.style.cursor = "grabbing"; try { c.setPointerCapture(e.pointerId); } catch {} };
    const drop = () => { const h = world.hand; if (!h) return; world.hand = null; h.b.held = false; c.style.cursor = ""; if (performance.now() - down < 220) { h.b.joy = 1.2; h.b.hop(0, h.b.person ? 1 : 1.5, over(h.b)); } };
    const touch = (e: TouchEvent) => { const t = e.touches[0], b = c.getBoundingClientRect(); if (world.hit(t.clientX - b.left, t.clientY - b.top)) e.preventDefault(); }; // the page still scrolls everywhere else
    glad.current = () => world.bodies.forEach((b) => { if (b.person) { b.joy = 1.8; b.hop(0, 1.15, over(b)); } else b.push((Math.random() - 0.5) * 300, -500 - Math.random() * 300); });
    const size = new ResizeObserver(() => { if (!show) return; measure(); if (still) show.draw(look); }); size.observe(home);
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) void go(); }, { rootMargin: "80px" }); eye.observe(c);
    addEventListener("pointermove", move, { passive: true }); c.addEventListener("pointerdown", press); c.addEventListener("touchstart", touch, { passive: false }); addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
    return () => { gone = true; cancelAnimationFrame(raf); size.disconnect(); eye.disconnect(); show?.dispose(); removeEventListener("pointermove", move); c.removeEventListener("pointerdown", press); c.removeEventListener("touchstart", touch); removeEventListener("pointerup", drop); removeEventListener("pointercancel", drop); };
  }, [who, solid]);
  return <canvas ref={canvas} className="jelly" data-ready={ready} aria-hidden="true" />;
}
