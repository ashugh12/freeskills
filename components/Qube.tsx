"use client";
import { useEffect, useRef } from "react";

export type Mood = "calm" | "happy" | "point" | "busy" | "down";
/** Our cube. It looks at the pointer, blinks, and reacts when something is finished. */
export function Qube({ mood = "calm", size = 84 }: { mood?: Mood; size?: number }) {
  const eyes = useRef<SVGGElement>(null), box = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wait = 0;
    const look = (e: PointerEvent) => {
      if (wait) return;
      wait = requestAnimationFrame(() => {
        wait = 0;
        if (!box.current || !eyes.current) return;
        const b = box.current.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height * 0.4, far = Math.hypot(x, y) || 1, k = Math.min(1, far / 90) * 4;
        eyes.current.style.transform = `translate(${((x / far) * k).toFixed(1)}px, ${((y / far) * k).toFixed(1)}px)`;
      });
    };
    addEventListener("pointermove", look, { passive: true });
    return () => { removeEventListener("pointermove", look); cancelAnimationFrame(wait); };
  }, []);
  return (
    <svg ref={box} className="qube" data-mood={mood} viewBox="0 0 100 112" width={size} height={size * 1.12} aria-hidden="true">
      <g className="qube-legs"><path d="M36 88v14M64 88v14" /></g>
      <g className="qube-body">
        <path className="qube-arm" d="M10 54C2 58 2 68 6 72" /><path className="qube-arm right" d="M90 54c8 4 8 14 4 18" />
        <rect x="10" y="12" width="80" height="80" rx="21" />
        {mood === "down" ? <path className="qube-out" d="M30 40l12 12M42 40L30 52M58 40l12 12M70 40L58 52" /> : <g className="qube-eyes"><rect x="28" y="36" width="17" height="21" rx="8.500" /><rect x="55" y="36" width="17" height="21" rx="8.500" />
          <g ref={eyes}><circle cx="36.500" cy="47" r="5" /><circle cx="63.500" cy="47" r="5" /></g></g>}
        {mood === "busy" && <path className="qube-sweat" d="M82 22c-5 7-6 9-6 12a6 6 0 0 0 12 0c0-3-1-5-6-12z" />}
        <g className="qube-cheeks"><ellipse cx="23" cy="64" rx="6" ry="4" /><ellipse cx="77" cy="64" rx="6" ry="4" /></g>
        <path className="qube-mouth" d={mood === "happy" ? "M37 66c4 11 22 11 26 0z" : mood === "busy" ? "M40 70c3-4 6 4 10 0s7 4 10 0" : mood === "down" ? "M42 72c4-5 12-5 16 0" : "M42 68c4 4 12 4 16 0"} />
      </g>
    </svg>
  );
}
