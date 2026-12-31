"use client";
import { useEffect, useRef } from "react";
import { drawFilm, filmOf } from "@/lib/studio/film";
import type { FilmPlan } from "@/lib/studio/types";
import { useWatch } from "@/lib/use-watch";

/** A small film without sound. It moves when somebody points at it. */
export function FilmThumb({ plan, still, name }: { plan: FilmPlan; still: number; name: string }) {
  const ref = useRef<HTMLCanvasElement>(null), [on, , seen] = useWatch(ref, false);
  useEffect(() => {
    const c = ref.current!, f = filmOf(plan), g = c.getContext("2d")!; let raf = 0, gone = false, t = -1, last = 0;
    const draw = (sec: number) => { const w = Math.round(c.clientWidth * Math.min(2, devicePixelRatio)); if (!w) return; const h = Math.round((w * f.h) / f.w); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } drawFilm(g, f, sec); };
    const step = (ms: number) => { if (gone) return; t = (Math.max(0, t) + (last ? Math.min(0.1, (ms - last) / 1000) : 0)) % f.seconds; last = ms; draw(t); raf = requestAnimationFrame(step); };
    if (!seen) return; void document.fonts.load('700 40px "Instrument Sans Variable"').then(() => document.fonts.load('italic 400 40px "Instrument Serif"')).finally(() => { if (gone) return; if (on) raf = requestAnimationFrame(step); else draw(still); });
    return () => { gone = true; cancelAnimationFrame(raf); };
  }, [plan, still, on, seen]);
  return <span className="fx" style={{ aspectRatio: { wide: "16/9", tall: "9/16", square: "1" }[plan.shape ?? "wide"] }}><canvas ref={ref} data-ready="true" role="img" aria-label={`Moving picture: ${name}`} /></span>;
}
