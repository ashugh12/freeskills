"use client";
import { useSay } from "@/lib/say";
import type { CSSProperties } from "react";
import { Burst } from "@/components/Burst";

export type Stop = { slug: string; title: string; hook: string; read: boolean };
type P = [x: number, y: number];
const ROW = 236, TOP = 76, STEP = 132;
/** Up to four stops in a row, then the path turns back, like a road on a map. Across in per cent, down in pixels. */
const across = (n: number) => (n <= 4 ? n : n <= 6 || n === 9 ? 3 : 4);
const wide = (i: number, k: number): P => { const r = Math.floor(i / k), c = i % k; return [((r % 2 ? k - 1 - c : c) + 0.5) * (100 / k), TOP + r * ROW + (c % 2 ? 26 : 0)]; };
const tall = (i: number): P => [i % 2 ? 24 : 14, 62 + i * STEP];
function road(a: P, b: P, i: number, k: number, narrow: boolean) {
  if (narrow) { const m = (a[1] + b[1]) / 2; return `M${a}C${a[0]} ${m} ${b[0]} ${m} ${b}`; }
  if (Math.floor(i / k) !== Math.floor((i + 1) / k)) { const out = a[0] > 50 ? 101 + 12 / k : -1 - 12 / k; return `M${a}C${out} ${a[1]} ${out} ${b[1]} ${b}`; }
  const m = (a[0] + b[0]) / 2; return `M${a}C${m} ${a[1] - 34} ${m} ${b[1] + 34} ${b}`;
}
const Chest = ({ open }: { open: boolean }) => (
  <svg className="chest" data-open={open} viewBox="0 0 96 88" aria-hidden="true">
    <g className="chest-gold"><circle cx="36" cy="40" r="8" /><circle cx="50" cy="35" r="9" /><circle cx="62" cy="41" r="7" /><path d="M48 6v9M27 13l5 8M70 13l-5 8" /></g>
    <path className="chest-lid" d="M14 44V34c0-12 8-20 20-20h28c12 0 20 8 20 20v10z" />
    <path className="chest-box" d="M12 44h72v30a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7z" /><path className="chest-line" d="M12 58h28M56 58h28M28 44v37M68 44v37" /><rect className="chest-lock" x="40" y="48" width="16" height="18" rx="5" /><path className="chest-line" d="M48 55v5" />
  </svg>
);

/** One pack of cards as a path. Every stop is open from the start. The chest is what waits at the end. */
export function TreasurePath({ stops, onOpen, next, onNext }: { stops: Stop[]; onOpen: (slug: string) => void; next?: string; onNext?: () => void }) {
  const say = useSay();
  const n = stops.length + 1, here = stops.findIndex((s) => !s.read), full = here < 0, left = stops.filter((s) => !s.read).length;
  const k = across(n), rows = Math.ceil(n / k), high = TOP + rows * ROW - 46, long = 62 + (n - 1) * STEP + 90;
  const at = (i: number) => { const [x, y] = wide(i, k), [tx, ty] = tall(i); return { "--x": `${x}%`, "--y": `${y}px`, "--tx": `${tx}%`, "--ty": `${ty}px`, "--i": i } as CSSProperties; };
  const lines = (narrow: boolean) => Array.from({ length: n - 1 }, (_, i) => <path key={i} data-walked={stops[i].read} d={narrow ? road(tall(i), tall(i + 1), i, k, true) : road(wide(i, k), wide(i + 1, k), i, k, false)} />);
  return (
    <ol className="treasure" style={{ "--high": `${high}px`, "--long": `${long}px` } as CSSProperties}>
      <li className="trail-map" aria-hidden="true">
        <svg className="trail-land" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice"><path d="M-20 90c120-60 220 30 330-10s170-70 300-20 250 60 420-20M-20 130c130-60 230 30 340-10s170-60 290-15 260 55 410-20M620 330c60-50 160-40 190 10s-20 110-90 110-150-60-100-120M655 345c40-30 100-25 120 8s-15 70-60 70-95-40-60-78M120 380c50-40 130-20 140 30s-50 70-100 60-90-50-40-90" /></svg>
        <svg className="trail-wide" viewBox={`0 0 100 ${high}`} preserveAspectRatio="none">{lines(false)}</svg>
        <svg className="trail-tall" viewBox={`0 0 100 ${long}`} preserveAspectRatio="none">{lines(true)}</svg>
      </li>
      {stops.map((s, i) => (
        <li key={s.slug} className="stop" style={at(i)} data-read={s.read} data-here={i === here}>
          <button type="button" onClick={() => onOpen(s.slug)}>
            <i aria-hidden="true">{s.read ? <svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" /></svg> : i + 1}</i>
            {i === here && <em aria-hidden="true">{say("You are here")}</em>}
            <span><strong>{s.title}</strong><span>{s.hook}</span>{s.read && <span className="sr-only">{say("Read")}</span>}</span>
          </button>
        </li>
      ))}
      <li className="stop stop-end" style={at(n - 1)} data-full={full}>
        <button type="button" onClick={onNext} disabled={!onNext}>
          <i aria-hidden="true">{full && <Burst />}<Chest open={full} /></i>
          <span><strong>{full ? (next ? say("You found the next pack") : say("You found them all")) : next ?? say("The last chest")}</strong><span>{full ? next ?? say("Come back when you want to read one again") : say(next ? "{n} {stops} to go, or go there now" : "{n} {stops} to go", { n: left, stops: left === 1 ? "stop" : "stops" })}</span></span>
        </button>
      </li>
    </ol>
  );
}
