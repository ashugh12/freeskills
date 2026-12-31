"use client";
import { useEffect, useRef, useState } from "react";
import type { Scene } from "@/lib/fx/effects";

/** The drawings load once, when the first of them comes near the screen. */
let all: Promise<Record<string, Scene>> | null = null;
const scenes = () => (all ??= Promise.all([import("@/lib/fx/effects"), import("@/lib/fx/prompts"), document.fonts.load('600 20px "Instrument Sans Variable"').catch(() => null)]).then(([a, b]) => ({ ...a.fx, ...b.shows })).catch((e) => { all = null; throw e; }));
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const none = {};

/** A moving picture, drawn from code. Small ones stand still until somebody points at them, or, on a phone, until they are in the middle of the screen. */
export function Preview({ id, name, own = none, big = false }: { id: string; name: string; own?: Record<string, string>; big?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null), [on, setOn] = useState(false), now = useRef({ own, t: -1 }), again = useRef(() => {});
  const run = useRef(false);
  useEffect(() => { now.current.own = own; again.current(); }, [own]);
  useEffect(() => { run.current = on; again.current(); }, [on]);
  useEffect(() => {
    const c = canvas.current!, g = c.getContext("2d")!; let gone = false, raf = 0, last = 0, seen = false, scene: Scene | undefined;
    const paint = () => { if (!scene) return; const w = Math.round(c.clientWidth * Math.min(2, devicePixelRatio)); if (!w) return; if (c.width !== w) { c.width = w; c.height = Math.round(w * 0.625); } g.setTransform(w / 480, 0, 0, w / 480, 0, 0); g.globalAlpha = 1; scene.draw(g, now.current.t < 0 ? scene.still : now.current.t % scene.long, now.current.own); };
    const step = (ms: number) => { raf = 0; if (gone || !run.current || !seen) return; now.current.t = Math.max(0, now.current.t) + Math.min(0.05, last ? (ms - last) / 1000 : 0); last = ms; paint(); raf = requestAnimationFrame(step); };
    const wake = () => { if (run.current && seen && !raf) { last = 0; raf = requestAnimationFrame(step); } else if (!run.current) paint(); };
    again.current = wake;
    const near = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { near.disconnect(); scenes().then((s) => { if (gone) return; scene = s[id]; c.dataset.ready = "true"; paint(); if (big && !calm()) setOn(true); }, () => {}); } }, { rootMargin: "300px" }); near.observe(c);
    const eye = new IntersectionObserver((l) => { seen = l.at(-1)!.isIntersecting; wake(); }); eye.observe(c);
    const size = new ResizeObserver(() => { if (!raf) paint(); }); size.observe(c);
    // Small pictures: the card around them starts them.
    const off: (() => void)[] = [];
    if (!big && !calm()) {
      const card = c.closest<HTMLElement>("[data-card]") ?? c, start = () => { now.current.t = 0; setOn(true); }, stop = () => { now.current.t = -1; setOn(false); };
      if (matchMedia("(hover: hover)").matches) { card.addEventListener("pointerenter", start); card.addEventListener("pointerleave", stop); off.push(() => { card.removeEventListener("pointerenter", start); card.removeEventListener("pointerleave", stop); }); }
      else { const mid = new IntersectionObserver((l) => (l.at(-1)!.isIntersecting ? start() : stop()), { rootMargin: "-38% 0px -38% 0px" }); mid.observe(c); off.push(() => mid.disconnect()); }
      card.addEventListener("focusin", start); card.addEventListener("focusout", stop); off.push(() => { card.removeEventListener("focusin", start); card.removeEventListener("focusout", stop); });
    }
    return () => { gone = true; cancelAnimationFrame(raf); near.disconnect(); eye.disconnect(); size.disconnect(); off.forEach((f) => f()); };
  }, [id, big]);
  return (
    <span className={big ? "fx-box" : undefined}>
      <span className={big ? "fx fx-big" : "fx"}><canvas ref={canvas} width={480} height={300} role="img" aria-label={`Moving picture: ${name}`} /></span>
      {big && <button type="button" onClick={() => setOn(!on)} aria-label={on ? "Pause the picture" : "Play the picture"}><svg viewBox="0 0 24 24" aria-hidden="true">{on ? <path d="M8 5v14M16 5v14" /> : <path d="M8 5l11 7-11 7z" />}</svg></button>}
    </span>
  );
}
