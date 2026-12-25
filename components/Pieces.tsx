"use client";
import { Rich } from "@/components/Rich";
import type { Piece } from "@/content/types";
import { toggleDone, useDone } from "@/lib/progress";

/** Four small ideas, four tiles. Reading them all completes the FreeSkills mark. */
export function Pieces({ id, pieces }: { id: string; pieces: Piece[] }) {
  const done = useDone();
  const got = pieces.map((_, i) => done.includes(`${id}#${i}`));
  const count = got.filter(Boolean).length;
  const all = count === pieces.length;
  return (
    <>
      <div className="deeper-head">
        <h2 id="deeper">Go deeper</h2>
        <p role="status">{all ? "All four. Now run it below." : count ? `${count} of ${pieces.length} ideas` : ""}</p>
        <span className={`tiles${all ? " full" : ""}`} aria-hidden="true">{got.map((g, i) => <i key={i} className={g ? "on" : ""} />)}</span>
      </div>
      <ol className="pieces">
        {pieces.map((piece, i) => (
          <li key={piece.title} className={got[i] ? "got" : ""}>
            <h3>{piece.title}</h3>
            <p><Rich text={piece.text} /></p>
            <button type="button" aria-pressed={got[i]} aria-label={`Got it: ${piece.title}`} onClick={() => toggleDone(`${id}#${i}`)}><i />Got it</button>
          </li>
        ))}
      </ol>
    </>
  );
}
