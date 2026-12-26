"use client";
import { useEffect, useId, useRef } from "react";

export type Mood = "calm" | "happy" | "point" | "busy" | "down";
/** The small drawing of our cube, for places where a 3D scene would be too much. Same face, same violet, same light from the upper left. */
export function Qube({ mood = "calm", size = 84 }: { mood?: Mood; size?: number }) {
  const eyes = useRef<SVGGElement>(null), box = useRef<SVGSVGElement>(null), id = useId();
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
  const eye = (x: number) => <><ellipse className="qube-eye" cx={x} cy="55" rx="6.200" ry="8.800" /><circle className="qube-glint" cx={x + 2} cy="51.200" r="2" /></>;
  return (
    <svg ref={box} className="qube" data-mood={mood} viewBox="0 0 100 112" width={size} height={size * 1.12} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#b6abeb" /><stop offset="1" stopColor="#9385d6" /></linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#e2dcf8" /><stop offset="1" stopColor="#cbc3f0" /></linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8577c8" /><stop offset="1" stopColor="#6c5fae" /></linearGradient>
      </defs>
      <g className="qube-body">
        <path fill={`url(#${id}t)`} d="M24 14h50c10 0 17 5 17 13l-9 12H8l5-15c2-7 6-10 11-10z" />
        <path fill={`url(#${id}s)`} d="M91 26c2 3 3 6 3 10v43c0 6-3 10-8 14l-10 8-4-60z" />
        <rect fill={`url(#${id}f)`} x="7" y="25" width="76" height="77" rx="17" />
        <path className="qube-shine" d="M17 47V42c0-5 3-8 8-8h8" />
        {mood === "down" ? <path className="qube-out" d="M25 49l11 11M36 49L25 60M54 49l11 11M65 49L54 60" /> : <g ref={eyes} className="qube-look"><g className="qube-eyes">{eye(31)}{eye(59)}</g></g>}
        {mood === "busy" && <path className="qube-sweat" d="M78 30c-5 7-6 9-6 12a6 6 0 0 0 12 0c0-3-1-5-6-12z" />}
        <path className="qube-mouth" d={mood === "happy" ? "M36 71c3 8 15 8 18 0" : mood === "busy" ? "M36 76c3-4 6 4 9 0s6 4 9 0" : mood === "down" ? "M37 78c4-5 12-5 16 0" : "M39 73c3 4 9 4 12 0"} />
      </g>
    </svg>
  );
}
