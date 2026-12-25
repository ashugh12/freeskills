"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { site } from "@/lib/site";

/* The logo as a short film. The camera enters each tile, and the yellow square is the learner. */

const You = ({ x = 0, y = 0, className = "" }) => (
  <g transform={`translate(${x} ${y})`}><rect className={`you ${className}`} x="-15" y="-15" width="30" height="30" rx="8" /></g>
);

const pairs = [["Sales", "Follow-ups, written"], ["Python", "An agent, built"], ["Law", "Contracts, checked"]];
const Learn = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true">
    <g className="learn-ai"><rect className="box ink" x="136" y="50" width="76" height="70" rx="18" /><text className="on-ink" x="174" y="92">AI</text></g>
    <path className="plus" d="M120 79v12M114 85h12" />
    {pairs.map(([you, both], i) => (
      <g key={you} className={`pair pair-${i}`}>
        <g className="pair-left"><rect className="box" x="28" y="50" width="76" height="70" rx="18" /><text x="66" y="91">{you}</text></g>
        <g className="pair-out"><rect className="you" x="28" y="142" width="184" height="50" rx="16" /><text x="120" y="173">{both}</text></g>
      </g>
    ))}
  </svg>
);

const Build = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true">
    <g className="say"><path className="box ink" d="M44 34h146a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14H64l-14 13V80h-6a14 14 0 0 1-14-14V48a14 14 0 0 1 14-14z" /><text className="on-ink" x="117" y="62">Make the square jump</text></g>
    <g className="game">
      <rect className="box" x="26" y="104" width="188" height="104" rx="16" />
      <path className="line" d="M26 186h188" />
      <svg x="28" y="106" width="184" height="80" viewBox="28 106 184 80">
        <g className="hurdles">{[150, 250, 350, 450, 550].map((x) => <rect key={x} className="solid" x={x} y="166" width="14" height="22" rx="4" />)}</g>
      </svg>
      <You x={74} y={170} className="jump" />
    </g>
  </svg>
);

const Share = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true">
    <path className="line main-line" d="M18 92h208" />
    {[34, 212].map((x) => <rect key={x} className="box" x={x - 13} y="79" width="26" height="26" rx="7" />)}
    <path className="line branch" pathLength="1" d="M54 92C82 92 74 152 102 152H128C156 152 148 92 174 92" />
    <You x={174} y={92} className="merge" />
    <g className="merged"><rect className="box ink" x="64" y="176" width="112" height="38" rx="19" /><text className="on-ink" x="120" y="201">Merged</text></g>
  </svg>
);

const Earn = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true">
    {["Job", "GSoC", "Yours"].map((name, i) => {
      const x = 26 + i * 66;
      return (
        <g key={name} className={`way way-${i}`}>
          <rect className="you light" x={x} y="66" width="56" height="96" rx="8" />
          <g className="leaf" style={{ transformOrigin: `${x}px 114px` }}><rect className="box" x={x} y="66" width="56" height="96" rx="8" /><circle className="solid" cx={x + 45} cy="116" r="3" /></g>
          <text x={x + 28} y="190">{name}</text>
        </g>
      );
    })}
    <path className="line" d="M14 162h212" />
    <You x={186} y={147} className="visit" />
  </svg>
);

const rest = "Free skills for people who want to make things. No login, no sign-up.";
const chapters: { line: string; text: string; scene: ReactNode }[] = [
  { line: "Learn a skill.", text: "Add one new skill to the one you already have. That mix is hard to copy.", scene: <Learn /> },
  { line: "Build with it.", text: "Say what you want, then shape it until it works. Every lesson ends with something you made.", scene: <Build /> },
  { line: "Share it.", text: "Fix something real in open source. Your work is public, with your name on it.", scene: <Share /> },
  { line: "Earn from it.", text: "A job, Google Summer of Code, or your own customers. We show the way in, not a guarantee.", scene: <Earn /> },
];
const LAST = 8; // 0 is the opening. Odd steps are inside a tile, even steps are the way out.

export function Film() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const inside = step % 2 === 1 ? (step - 1) / 2 : -1;

  useEffect(() => {
    if (!playing || step === LAST) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = still ? 0 : step === 0 ? 1700 : inside >= 0 ? 6000 : 750;
    const t = setTimeout(() => setStep(still ? LAST : step + 1), wait);
    return () => clearTimeout(t);
  }, [step, playing, inside]);

  const enter = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    setLeaving(true);
    setTimeout(() => router.push("/learn/"), 520);
  };
  const control = () => {
    if (step === LAST) { setStep(0); setPlaying(true); } else setPlaying(!playing);
  };

  return (
    <section className="film wrap" data-paused={!playing && step !== LAST && inside < 0} data-leaving={leaving}>
      <div className="film-words">
        <h1>
          {chapters.map((c, i) => (
            <button key={c.line} type="button" aria-pressed={inside === i} data-dim={inside >= 0 && inside !== i} data-run={inside === i && playing}
              onClick={() => { setPlaying(false); setStep(i * 2 + 1); }}><span>{c.line}</span></button>
          ))}
        </h1>
        <p className="lead" key={inside}>{inside < 0 ? rest : chapters[inside].text}</p>
        <div className="film-actions">
          <a className="button" href={`${site.basePath}/learn/`} onClick={enter}>Start free</a>
          <button type="button" className="film-control" onClick={control}>{step === LAST ? "Play again" : playing ? "Pause" : "Play"}</button>
        </div>
      </div>
      <div className="film-screen">
        <div className="film-frame">
          <div className="film-camera" data-at={inside}>
            {chapters.map((c, i) => (
              <div key={c.line} className="film-tile" data-state={inside === i ? "play" : step > i * 2 + 1 ? "done" : "idle"}>{c.scene}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
