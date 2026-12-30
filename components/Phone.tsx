"use client";
import { type CSSProperties, useEffect, useImperativeHandle, useRef, type Ref } from "react";

export type Dialler = { dial: (word: string) => Promise<void> };
const LETTERS = ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"];
/** The number of a letter, as on an old telephone. A sign or a space is 0. */
const digit = (c: string) => (/\d/.test(c) ? +c : LETTERS.findIndex((x) => x.includes(c)) + 2 || 0) % 10;
const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
// 1 sits at the upper right, and the numbers run against the clock, as on the real thing.
const at = (i: number) => (-52 - i * 29) * (Math.PI / 180), X = 200, Y = 262;

/** A telephone with a dial, drawn flat. It turns once for each letter of the word. */
export function Phone({ word, onHole, ref }: { word: string; onHole: (n: number) => void; ref: Ref<Dialler> }) {
  const wheel = useRef<SVGGElement>(null), top = useRef<SVGGElement>(null), turn = useRef(0);
  useEffect(() => () => { turn.current = -1; }, []);
  useImperativeHandle(ref, () => ({
    async dial(text) {
      const mine = ++turn.current;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || !wheel.current?.animate) return;
      top.current?.animate([{ transform: "none" }, { transform: "translateY(-16px) rotate(-3deg)" }], { duration: 180, fill: "forwards", easing: "ease-out" });
      for (const c of text.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 4)) {
        if (mine !== turn.current) return;
        const i = NUMBERS.indexOf(digit(c)), far = 60 + i * 29;
        await wheel.current.animate([{ transform: "rotate(0deg)" }, { transform: `rotate(${far}deg)`, offset: 0.45, easing: "ease-in-out" }, { transform: "rotate(0deg)" }], { duration: 170 + i * 22, easing: "ease-out" }).finished.catch(() => {});
      }
      if (mine === turn.current) top.current?.animate([{ transform: "translateY(-16px) rotate(-3deg)" }, { transform: "translateY(2px)" }, { transform: "none" }], { duration: 240, fill: "forwards", easing: "ease-out" });
    },
  }), []);
  return (
    <svg className="phone" viewBox="0 0 400 430" aria-hidden="true">
      <path className="phone-cord" d="M84 330c-46 6-62 34-34 44s48-18 26-26-46 22-20 38 56-4 44-18" />
      <path className="phone-body" d="M118 128h164c14 0 22 6 27 20l58 206c6 24-6 42-30 42H63c-24 0-36-18-30-42l58-206c5-14 13-20 27-20z" />
      <path className="phone-foot" d="M58 396h44v10a8 8 0 0 1-8 8H66a8 8 0 0 1-8-8zM298 396h44v10a8 8 0 0 1-8 8h-28a8 8 0 0 1-8-8z" />
      <path className="phone-hook" d="M126 128V98h22v18h104V98h22v30z" />
      <g ref={top} className="phone-top">
        <path d="M46 104c-10 0-16-8-15-20C35 34 104 16 200 16s165 18 169 68c1 12-5 20-15 20h-58c-9 0-15-6-16-15l-2-13c-1-8-6-12-14-12H136c-8 0-13 4-14 12l-2 13c-1 9-7 15-16 15z" />
      </g>
      <circle className="phone-plate" cx={X} cy={Y} r="112" />
      {NUMBERS.map((n, i) => <text key={n} className="phone-n" x={X + 80 * Math.cos(at(i))} y={Y + 80 * Math.sin(at(i)) + 7}>{n}</text>)}
      <g ref={wheel} className="phone-wheel" style={{ transformOrigin: `${X}px ${Y}px` } as CSSProperties}>
        <path fillRule="evenodd" d={`M${X} ${Y - 106}a106 106 0 1 1-.1 0z${NUMBERS.map((_, i) => `M${X + 80 * Math.cos(at(i)) - 19} ${Y + 80 * Math.sin(at(i))}a19 19 0 1 0 38 0a19 19 0 1 0-38 0z`).join("")}`} />
      </g>
      {NUMBERS.map((n, i) => <circle key={n} className="phone-hole" cx={X + 80 * Math.cos(at(i))} cy={Y + 80 * Math.sin(at(i))} r="19" onClick={() => onHole(n)} />)}
      <path className="phone-stop" d="M292 312l-26-10 4-10 30 6z" />
      <circle className="phone-label" cx={X} cy={Y} r="46" />
      <text className="phone-word" x={X} y={Y + 6} textLength={word.length > 10 ? 80 : undefined} lengthAdjust="spacingAndGlyphs">{word || "GitHub"}</text>
    </svg>
  );
}
