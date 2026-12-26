"use client";
import Link from "next/link";
import { useState } from "react";
import { BranchIcon } from "@/components/BranchIcon";
import { Burst } from "@/components/Burst";
import { useDone, toggleDone } from "@/lib/progress";

export type Tile = { slug: string; name: string; short: string; line: string; group: string; mix: string[]; ids: string[] };

/** All branches. Pointing at one lights up the two it combines with. */
export function BranchTiles({ tiles, small }: { tiles: Tile[]; small?: boolean }) {
  const done = useDone();
  const [on, setOn] = useState<Tile | null>(null);
  return (
    <ul className={small ? "bt bt-small" : "bt"} onPointerLeave={() => setOn(null)}>
      {tiles.map((t) => {
        const count = t.ids.filter((id) => done.includes(id)).length;
        return (
          <li key={t.slug} className={on?.mix.includes(t.slug) ? "mixes" : ""} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(t); }}>
            <Link href={`/tech/${t.slug}/`}>
              <BranchIcon slug={t.slug} />
              <span>
                <strong>{small ? t.short : t.name}</strong>
                {!small && <span>{t.line}</span>}
                {count > 0 && <span className="branch-count">{count} of 5 done</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export type RouteStep = { id: string; kind: string; title: string; by: string; url: string; line: string; note?: string };

/** Five sources in order. The person ticks each one when it is done. */
export function Route({ steps }: { steps: RouteStep[] }) {
  const done = useDone();
  const [just, setJust] = useState("");
  const next = steps.find((s) => !done.includes(s.id));
  return (
    <>
      <ol className="route">
        {steps.map((s, i) => {
          const is = done.includes(s.id);
          return (
            <li key={s.id} className={is ? "is-done" : s === next ? "is-next" : ""}>
              <button type="button" className="route-tick" aria-pressed={is} aria-label={`Done with ${s.title}`} onClick={() => { toggleDone(s.id); setJust(is ? "" : s.id); }}>
                {is ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" /></svg> : i + 1}
              </button>
              <div className="route-card">
                {just === s.id && is && <Burst />}
                <p className="route-kind">{s.kind}</p>
                <h2><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}<span className="sr-only"> (opens in a new tab)</span></a></h2>
                <p>{s.line}</p>
                {s.note && <p className="route-note">{s.note}</p>}
                <p className="route-by">{s.by}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="route-status" role="status">{next ? "Tap a number when you finish a step. It stays saved in this browser." : "All five done. Pick a branch below to mix it with."}</p>
    </>
  );
}
