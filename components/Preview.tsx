"use client";
import { useEffect, useRef } from "react";
import { PlayButton } from "@/components/PlayButton";
import { onLook, paintWith } from "@/lib/look";
import type { Scene } from "@/lib/fx/lamp";
import { useWatch } from "@/lib/use-watch";

/** The drawings load once, when the first of them comes near the screen. */
let all: Promise<Record<string, Scene>> | null = null, rules: Promise<Record<string, Scene>> | null = null;
const font = () => document.fonts.load('600 20px "Instrument Sans Variable"').catch(() => null);
const lawScenes = () => (rules ??= Promise.all([import("@/lib/fx/laws"), font()]).then(([a]) => a.lawFilms).catch((e) => { rules = null; throw e; }));
const scenes = () => (all ??= Promise.all([import("@/lib/fx/prompts"), document.fonts.load('600 20px "Instrument Sans Variable"').catch(() => null)]).then(([a]) => a.shows).catch((e) => { all = null; throw e; }));
const none = {};

/** What a finished prompt gives, drawn from code, so that it can show the words of the visitor. */
export function Preview({ id, name, own = none, big = false, law = false }: { /** A film of a UX law, and not of a prompt. */ law?: boolean; id: string; name: string; own?: Record<string, string>; big?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null), [on, setOn, seen] = useWatch(canvas, big), now = useRef({ own, t: -1 }), again = useRef(() => {}), run = useRef(false);
  useEffect(() => { now.current.own = own; again.current(); }, [own]);
  useEffect(() => { if (!big) now.current.t = on ? 0 : -1; run.current = on && seen; again.current(); }, [on, seen, big]);
  useEffect(() => {
    const c = canvas.current!, g = c.getContext("2d")!; paintWith(g); const off = onLook(() => again.current()); let gone = false, raf = 0, last = 0, scene: Scene | undefined;
    const paint = () => { if (!scene) return; const w = Math.round(c.clientWidth * Math.min(2, devicePixelRatio)); if (!w) return; if (c.width !== w) { c.width = w; c.height = Math.round(w * 0.625); } g.setTransform(w / 480, 0, 0, w / 480, 0, 0); g.globalAlpha = 1; scene.draw(g, now.current.t < 0 ? scene.still : now.current.t % scene.long, now.current.own); };
    const step = (ms: number) => { raf = 0; if (gone || !run.current) return; now.current.t = Math.max(0, now.current.t) + Math.min(0.05, last ? (ms - last) / 1000 : 0); last = ms; paint(); raf = requestAnimationFrame(step); };
    again.current = () => { if (run.current && !raf) { last = 0; raf = requestAnimationFrame(step); } else if (!run.current) paint(); };
    const near = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { near.disconnect(); (law ? lawScenes : scenes)().then((s) => { if (gone) return; scene = s[id]; c.dataset.ready = "true"; paint(); }, () => {}); } }, { rootMargin: "300px" }); near.observe(c);
    const size = new ResizeObserver(() => { if (!raf) paint(); }); size.observe(c);
    return () => { gone = true; off(); cancelAnimationFrame(raf); near.disconnect(); size.disconnect(); };
  }, [id, law]);
  return (
    <span className={big ? "fx-box" : undefined}>
      <span className={big ? "fx fx-big" : "fx"}><canvas data-own ref={canvas} width={480} height={300} role="img" aria-label={`Moving picture: ${name}`} /></span>
      {big && <PlayButton on={on} set={setOn} />}
    </span>
  );
}
