"use client";
import { useEffect, useRef } from "react";
import type { Mood } from "@/lib/cube3d";

export type { Mood };
type Live = { mood(m: Mood): void; remove(): void };
/** Our soft 3D cube, the same one as on the front page. It breathes, hops, blinks and looks at the pointer. The 3D part loads after the page. */
export function Qube({ mood = "calm", size = 84 }: { mood?: Mood; size?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null), live = useRef<Live>(undefined), now = useRef(mood);
  useEffect(() => { now.current = mood; live.current?.mood(mood); }, [mood]);
  useEffect(() => {
    let gone = false;
    import("@/lib/cube3d").then(({ cubeStudio }) => { if (!gone && canvas.current) live.current = cubeStudio().add(canvas.current, size, now.current); }).catch(() => {});
    return () => { gone = true; live.current?.remove(); live.current = undefined; };
  }, [size]);
  return <span className="qube" data-mood={mood} style={{ width: size, height: size }} aria-hidden="true"><canvas ref={canvas} style={{ width: size * 1.7, height: size * 1.9, left: size * -0.35, top: size * -0.86 }} /></span>;
}
