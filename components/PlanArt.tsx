import type { Card } from "@/content/cards";

/** One drawing for each kind of card. White lines, one yellow part, nothing else. */
export function PlanArt({ card }: { card: Card }) {
  if (card.kind === "hackathon") {
    const [d, m] = card.big!.split(" ");
    return (
      <svg className="art" viewBox="0 0 200 120" aria-hidden="true">
        <g className="art-back"><path d="M30 104l22-34 16 20 14-18 24 32z" /><path d="M150 22v82M150 24h36l-9 13 9 13h-36" /></g>
        <g className="art-move"><rect className="art-hot" x="70" y="22" width="70" height="78" rx="13" /><path className="art-dark" d="M70 42h70M88 15v14M122 15v14" /><text x="105" y="76" className="art-big">{d}</text><text x="105" y="92" className="art-small">{m}</text></g>
      </svg>
    );
  }
  const art = {
    map: <><g className="art-back"><path d="M14 104h44V84h42V64h42V44h44" /><path d="M176 44V14l20 8-20 8" /></g><g className="art-move"><rect className="art-hot" x="66" y="50" width="32" height="32" rx="9" /><path className="art-dark" d="M76 62v5M88 62v5M78 74c3 3 6 3 9 0" /></g></>,
    certificate: <><g className="art-back"><rect x="24" y="16" width="116" height="78" rx="10" /><path d="M44 38h62M44 54h44M44 70h26" /></g><g className="art-move"><path className="art-hot" d="M124 86l-7 30 17-10 17 10-7-30z" /><circle className="art-hot art-ring" cx="134" cy="72" r="25" /><path className="art-dark" d="M123 72l8 8 14-15" /></g></>,
    role: <><g className="art-back"><rect x="26" y="34" width="86" height="62" rx="11" /><path d="M52 34V22h34v12M26 60h86" /></g><g className="art-move"><path className="art-hot" d="M128 88h46v14h-46zM122 70h46v14h-46zM130 52h46v14h-46z" /><circle className="art-hot" cx="148" cy="32" r="14" /><path className="art-dark" d="M148 26v12" /></g></>,
    read: <><g className="art-back"><path d="M20 28c26-7 48-4 68 9 20-13 42-16 68-9v66c-26-7-48-4-68 9-20-13-42-16-68-9zM88 37v66M38 46c12-2 22-1 32 4M38 62c12-2 22-1 32 4" /></g><path className="art-hot art-move" d="M116 24h22v44l-11-9-11 9z" /></>,
    advice: <><path className="art-back" d="M24 20h88a11 11 0 0 1 11 11v32a11 11 0 0 1-11 11H54L34 91V74H24a11 11 0 0 1-11-11V31a11 11 0 0 1 11-11zM36 40h60M36 55h38" /><g className="art-move"><path className="art-hot" d="M110 58h62a11 11 0 0 1 11 11v20a11 11 0 0 1-11 11h-8v13l-16-13h-38a11 11 0 0 1-11-11V69a11 11 0 0 1 11-11z" /><path className="art-dark" d="M122 79h.1M141 79h.1M160 79h.1" /></g></>,
    repo: <><g className="art-back"><path d="M52 24v72M52 74c50 0 78-8 78-34" /><circle cx="52" cy="20" r="11" /><circle cx="52" cy="100" r="11" /></g><g className="art-move"><circle className="art-hot" cx="130" cy="32" r="16" /><path className="art-dark" d="M123 32l5 5 9-10" /></g></>,
  }[card.kind];
  return <svg className="art" viewBox="0 0 200 120" aria-hidden="true">{art}</svg>;
}
