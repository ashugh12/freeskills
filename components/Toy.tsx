import type { CSSProperties, ReactNode } from "react";
import type { Card } from "@/content/plan";

/** Small flat things to play with. Every one moves with --p, from 0 to 1: the mouse sets it, and a finished card is at 1. */
const at = (i: number) => ({ "--i": i }) as CSSProperties;
const draw = (d: string, className = "t-ink") => <path className={className} pathLength="1" d={d} />;
const trail = "M22 118C50 60 84 146 116 96S160 40 176 74s36 20 44-24";

const art: Record<string, (big?: string) => ReactNode> = {
  // A road that a ball rolls along. The stops light up behind it.
  path: () => <>
    <path className="t-hill" d="M-400 200V130c160-30 360-40 488-20s70 8 100-14 40-14 52-8c90 20 160 0 260-6v600h-900z" />
    <path className="t-road" d={trail} />{draw(trail, "t-way")}
    {[[22, 118], [116, 96], [176, 74]].map(([x, y], i) => <circle key={x} className="t-stop" style={at(i)} cx={x} cy={y} r="8" />)}
    <g className="t-flag"><path className="t-ink" d="M220 56V14" /><path className="t-deep" d="M220 14l-28 9 28 9z" /></g>
    <path className="t-ball" pathLength="1" d={trail} />
  </>,
  // Boxes that get their ticks one after the other.
  list: () => <><rect className="t-paper" x="62" y="10" width="116" height="130" rx="12" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(0 ${i * 29})`}><rect className="t-box" x="76" y="25" width="18" height="18" rx="5" /><path className="t-line" d={`M106 34h${[56, 42, 50, 34][i]}`} /><path className="t-tick" pathLength="1" style={at(i)} d="M79 34l5 5 10-13" /></g>)}</>,
  // An answer, and a pen that finds what is wrong in it.
  pen: () => <><rect className="t-paper" x="40" y="14" width="160" height="122" rx="12" />{[38, 62, 86, 110].map((y, i) => <path key={y} className="t-line" d={`M58 ${y}h${[124, 104, 118, 70][i]}`} />)}<path className="t-mark" pathLength="1" d="M52 88c30-8 60 6 128-6" /><g className="t-pen"><path className="t-deep" d="M0 0l8-24 14 6z" /><path className="t-dark" d="M8-24l22-56 14 6-22 56z" /></g></>,
  // A stamp comes down and leaves its mark.
  stamp: () => <><rect className="t-paper" x="46" y="34" width="148" height="106" rx="12" /><path className="t-line" d="M64 58h70M64 78h48M64 98h58" /><g className="t-seal"><circle className="t-deep" cx="158" cy="104" r="21" /><path className="t-white" d="M148 104l7 7 13-14" /></g><g className="t-stamp"><rect className="t-dark" x="136" y="70" width="44" height="14" rx="4" /><path className="t-dark" d="M150 70V46a13 13 0 1 1 16 0v24z" /></g></>,
  // A medal on a ribbon.
  medal: () => <g className="t-swing"><path className="t-dark" d="M92 0h24l14 62h-22z" /><path className="t-deep" d="M148 0h-24l-14 62h22z" /><circle className="t-white-fill" cx="120" cy="92" r="38" /><circle className="t-soft" cx="120" cy="92" r="28" /><path className="t-star" d="M120 72l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" /></g>,
  // A calendar page with the real day. It tears off.
  date: (big = "1 Jan") => { const [d, m] = big.split(" "); return <><rect className="t-soft" x="72" y="22" width="96" height="112" rx="14" /><path className="t-star" d="M120 58l7 15 16 2-12 12 3 16-14-8-14 8 3-16-12-12 16-2z" /><g className="t-tear"><rect className="t-white-fill" x="72" y="22" width="96" height="112" rx="14" /><path className="t-deep" d="M72 48V36a14 14 0 0 1 14-14h68a14 14 0 0 1 14 14v12z" /><text x="120" y="98">{d}</text><text className="t-small" x="120" y="122">{m}</text></g><path className="t-ring" d="M98 14v16M142 14v16" /></>; },
  // Coins that fall on a pile.
  coins: () => <>{[0, 1, 2, 3, 4].map((i) => <g key={i} className="t-coin" style={at(i)}><g transform={`translate(${[-3, 4, -1, 3, 0][i]} ${-i * 17})`}><path className="t-deep" d="M78 116v12c0 8 19 14 42 14s42-6 42-14v-12z" /><ellipse className="t-soft" cx="120" cy="116" rx="42" ry="14" /><ellipse className="t-edge" cx="120" cy="116" rx="27" ry="8" /></g></g>)}</>,
  // A lens that goes along a row of cards.
  lens: () => <>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${26 + i * 49} 48)`}><rect className="t-paper" width="40" height="54" rx="9" /><path className="t-line" d="M10 18h20M10 30h13" /></g>)}<g className="t-lens"><path className="t-handle" d="M17 17l22 24" /><circle className="t-glass" r="25" /><path className="t-okay" d="M-10 0l7 8 14-16" /></g></>,
  // A book that turns its page to the number that matters.
  book: (big) => <><path className="t-dark" d="M28 30h184v106H28z" /><path className="t-paper" d="M34 24c30-6 64-4 86 8v104c-22-12-56-14-86-8z" /><path className="t-paper" d="M206 24c-30-6-64-4-86 8v104c22-12 56-14 86-8z" /><path className="t-line" d="M50 48c18-3 38-2 54 3M50 68c18-3 38-2 54 3M50 88c18-3 30-3 42 0" />{big ? <text x="164" y="92">{big}</text> : <path className="t-star" d="M164 54l7 15 16 2-12 12 3 16-14-8-14 8 3-16-12-12 16-2z" />}<g className="t-leaf"><path className="t-soft" d="M206 24c-30-6-64-4-86 8v104c22-12 56-14 86-8z" /><path className="t-edge" d="M136 51c16-5 36-6 54-3M136 71c16-5 36-6 54-3M136 91c12-4 26-4 38-3" /></g></>,
  // Bars that grow.
  bars: (big) => <><path className="t-ink" d="M30 134h180" />{[34, 56, 44, 78, 100].map((h, i) => <rect key={i} className={i === 4 ? "t-bar t-deep" : "t-bar t-white-fill"} style={at(i)} x={40 + i * 34} y={134 - h} width="24" height={h} rx="6" />)}{big && <text className="t-big" x="78" y="46">{big}</text>}</>,
  // Two people talking.
  talk: () => <><g className="t-say" style={at(0)}><path className="t-white-fill" d="M44 14h96a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H76L54 88V70H44a14 14 0 0 1-14-14V28a14 14 0 0 1 14-14z" /><path className="t-line" d="M48 34h84M48 50h52" /></g><g className="t-say" style={at(2.2)}><path className="t-dark" d="M196 72h-84a14 14 0 0 0-14 14v22a14 14 0 0 0 14 14h56l22 18v-18h6a14 14 0 0 0 14-14V86a14 14 0 0 0-14-14z" /></g>{[0, 1, 2].map((i) => <circle key={i} className="t-dot" style={at(i + 3)} cx={134 + i * 20} cy="97" r="6" />)}</>,
  // A branch that joins the main line.
  merge: () => <><path className="t-road" d="M20 104h200M52 104c30 0 26-60 58-60h20c32 0 28 60 58 60" /><path className="t-way" pathLength="1" d="M52 104c30 0 26-60 58-60h20c32 0 28 60 58 60" />{[52, 120, 188].map((x, i) => <circle key={x} className="t-stop" style={at(i * 1.2)} cx={x} cy={i === 1 ? 44 : 104} r="10" />)}<path className="t-ball" pathLength="1" d="M52 104c30 0 26-60 58-60h20c32 0 28 60 58 60" /></>,
  // Lines of code that write themselves.
  code: () => <><rect className="t-dark" x="36" y="14" width="168" height="122" rx="14" /><path className="t-line" d="M54 32h.1M68 32h.1M82 32h.1" />{[["M54 58h64", "t-a"], ["M68 78h92", "t-b"], ["M68 98h54", "t-a"], ["M54 118h80", "t-b"]].map(([d, c], i) => <path key={d} className={`t-type ${c}`} pathLength="1" style={at(i)} d={d} />)}</>,
  // A light that goes on.
  bulb: () => <><path className="t-rays" d="M120 4v-10M66 26l-8-8M174 26l8-8M44 74H32M196 74h12" /><path className="t-lamp" d="M120 16a44 44 0 0 0-27 79c6 5 8 9 8 17h38c0-8 2-12 8-17a44 44 0 0 0-27-79z" /><path className="t-ink" d="M120 112V78l-12-12M120 78l12-12" /><path className="t-base" d="M103 124h34M108 136h24" /></>,
  // The last piece.
  puzzle: () => <><path className="t-white-fill" d="M52 28h44c-6 18 22 18 16 0h40v40c18-6 18 22 0 16v40H52z" /><g className="t-piece"><path className="t-deep" d="M152 28h44v96h-44V84c18 6 18-22 0-16z" /></g><path className="t-line" d="M68 74h54M68 94h36" /></>,
  // A kitchen timer that runs down.
  timer: () => <><circle className="t-white-fill" cx="120" cy="80" r="56" /><circle className="t-pie" pathLength="1" cx="120" cy="80" r="25" /><path className="t-ink" d="M106 12h28M120 12v12M120 32v7M120 121v7M72 80h7M161 80h7" /><g className="t-hand"><path className="t-ink" d="M120 80V46" /></g><circle className="t-dark" cx="120" cy="80" r="6" /></>,
};
export type ToyId = keyof typeof art;
const kinds: Record<Card["kind"], [string, string]> = { map: ["path", "path"], certificate: ["stamp", "medal"], repo: ["code", "merge"], hackathon: ["date", "date"], join: ["puzzle", "lens"], role: ["coins", "coins"], read: ["book", "bars"], advice: ["talk", "bulb"] };
/** Which thing belongs to a card. The second one of a kind gets another, so that neighbours differ. */
export const toyOf = (c: Card, second = false) => (c.id.startsWith("everyday") ? "list" : c.id.startsWith("field-") ? "pen" : c.id === "customer" ? "talk" : c.id === "helper" ? "list" : c.id === "portfolio" ? "stamp" : c.id === "open-source" ? "merge" : c.id === "platforms" ? "lens" : kinds[c.kind][second ? 1 : 0]);
/** Always beside a title, so silent for screen readers. */
export const Toy = ({ id, big }: { id: string; big?: string }) => <span className="toy" data-toy={id} aria-hidden="true"><svg viewBox="0 0 240 150">{art[id](big)}</svg></span>;
