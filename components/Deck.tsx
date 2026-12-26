"use client";
import { useEffect, useRef, useState } from "react";
import { Rich } from "@/components/Rich";
import type { Piece } from "@/content/types";
import { toggleDone, useDone } from "@/lib/progress";

/** Four ideas as a pile of cards, one at a time. */
export function Deck({ id, pieces }: { id: string; pieces: Piece[] }) {
  const done = useDone();
  const [at, setAt] = useState(0);
  const moved = useRef(false);
  const list = useRef<HTMLOListElement>(null);
  const count = pieces.filter((_, i) => done.includes(`${id}#${i}`)).length;
  const go = (n: number) => { moved.current = true; setAt(n); };
  // Keep the keyboard on the card that is now on top.
  useEffect(() => { if (moved.current) list.current?.querySelector<HTMLElement>('[data-place="0"] h3')?.focus({ preventScroll: true }); }, [at]);
  const got = (i: number) => {
    if (!done.includes(`${id}#${i}`)) toggleDone(`${id}#${i}`);
    go(Math.min(pieces.length, i + 1));
  };
  const over = at >= pieces.length;
  return (
    <div className="deck-wrap">
      <div className="deeper-head">
        <h2 id="deeper">Four ideas</h2>
        <p role="status">{over ? "All four. Now use them below." : `Card ${at + 1} of ${pieces.length}`}</p>
        <span className={`tiles${count === pieces.length ? " full" : ""}`} aria-hidden="true">{pieces.map((_, i) => <i key={i} className={done.includes(`${id}#${i}`) ? "on" : ""} />)}</span>
      </div>
      <ol className={over ? "deck open" : "deck"} ref={list}>
        {pieces.map((p, i) => {
          const place = over ? 0 : i - at;
          return (
            <li key={p.title} data-place={over ? "open" : place < 0 ? "gone" : Math.min(place, 3)} inert={!over && place !== 0}>
              <h3 tabIndex={-1}>{p.title}</h3>
              <p><Rich text={p.text} /></p>
              {!over && (
                <div>
                  <button type="button" className="button" onClick={() => got(i)}>{i === pieces.length - 1 ? "Got it, show all" : "Got it, next"}</button>
                  {i > 0 && <button type="button" className="text-button" onClick={() => go(i - 1)}>Back</button>}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {over && <button type="button" className="text-button" onClick={() => go(0)}>Pile them up again</button>}
    </div>
  );
}
