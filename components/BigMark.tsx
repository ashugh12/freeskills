"use client";
import Link from "@/components/Go";
import { useState, type ReactNode } from "react";

const ink = { fill: "none", stroke: "#17171b", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const mark = "#ffd84d";

/* Four drawings, one pen: 3px ink line and a single yellow shape in each. */
const Path = () => (
  <svg viewBox="0 0 160 100" aria-hidden="true"><g {...ink}>
    <path d="M24 78H78C104 78 104 48 78 48H66C40 48 40 20 66 20H112" strokeDasharray="1 8" />
    <rect x="12" y="66" width="24" height="24" rx="7" fill="#fff" />
    <rect x="62" y="36" width="24" height="24" rx="7" fill="#fff" />
    <rect x="112" y="6" width="30" height="30" rx="9" fill={mark} /><path d="M120 21l5 5 9-10" />
  </g></svg>
);
const Tag = () => (
  <svg viewBox="0 0 160 100" aria-hidden="true"><g {...ink}>
    <path d="M24 14c10-10 22-2 30 14" />
    <path d="M52 22h58a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10H52L32 54z" fill={mark} />
    <circle cx="52" cy="54" r="4" fill="#fff" />
    <ellipse cx="86" cy="54" rx="12" ry="17" fill="#fff" />
  </g></svg>
);
const Kit = () => (
  <svg viewBox="0 0 160 100" aria-hidden="true"><g {...ink}>
    <path d="M44 38V28a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v10" />
    <rect x="16" y="38" width="108" height="50" rx="10" fill="#fff" />
    <path d="M16 60h42M82 60h42" /><rect x="58" y="51" width="24" height="18" rx="5" fill={mark} />
    <path d="M136 16v16M128 24h16M22 14v10M17 19h10" />
  </g></svg>
);
const Door = () => (
  <svg viewBox="0 0 160 100" aria-hidden="true"><g {...ink}>
    <path d="M10 90h134" />
    <path d="M62 90V12h46v78z" fill={mark} />
    <path d="M62 90V12L32 22v66z" fill="#fff" /><circle cx="54" cy="54" r="2.5" fill="#17171b" />
    <path d="M140 52h-18M129 45l-7 7 7 7" />
  </g></svg>
);

const cards: { q: string; art: ReactNode; a: ReactNode }[] = [
  { q: "What is FreeSkills?", art: <Path />, a: <>A map for learning new skills. We pick what is worth your time, explain it in small pieces and show you the next step.</> },
  { q: "Is it really free?", art: <Tag />, a: <>Yes, all of it, always. No login and no card. A few links to work platforms are referral links, and each one says so.</> },
  { q: "What can I learn?", art: <Kit />, a: <>AI for your own field, from law to medicine. Building agents, reading open source code, and earning from what you make.</> },
  { q: "Where do I start?", art: <Door />, a: <>With the field you already know. Pick it, do the first step today, and come back when you like. <Link href="/learn/">Pick a field</Link></> },
];

/** The logo, large enough to walk into. Each tile answers one question. */
export function BigMark() {
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  return (
    <div className="bigmark">
      {cards.map((c, i) => (
        <div key={c.q} className="mtile" data-open={open === i} data-seen={seen.includes(i)}>
          <h2>
            <button type="button" aria-expanded={open === i} aria-controls={`answer-${i}`}
              onClick={() => { setOpen(open === i ? null : i); setSeen((s) => (s.includes(i) ? s : [...s, i])); }}>{c.q}</button>
          </h2>
          <div className="tile-art">{c.art}</div>
          <p id={`answer-${i}`} hidden={open !== i}>{c.a}</p>
        </div>
      ))}
    </div>
  );
}
