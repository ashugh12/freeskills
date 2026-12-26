"use client";
import { useSay } from "@/lib/say";
import { useRef, useState } from "react";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";

export type Pick = { id: string; name: string; line: string; tiles: { slug: string; name: string }[] };
const MOST = 4;
/** Five areas in one row. One is open and shows its skills, the others wait. Point or tap to open another. */
export function SkillPick({ areas }: { areas: Pick[] }) {
  const say = useSay();
  const [at, setAt] = useState(areas[0].id), wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  return (
    <ul className="pick" onPointerLeave={() => clearTimeout(wait.current)}>
      {areas.map((a) => {
        const open = a.id === at;
        return (
          <li key={a.id} data-open={open} onPointerEnter={(e) => { if (e.pointerType !== "mouse") return; clearTimeout(wait.current); wait.current = setTimeout(() => setAt(a.id), 140); }}>
            <button type="button" aria-expanded={open} aria-controls={`pick-${a.id}`} onClick={() => setAt(a.id)}>
              <Picture slug={a.tiles[0].slug} /><strong>{a.name}</strong><span>{a.line}</span>
            </button>
            <div id={`pick-${a.id}`} inert={!open}>
              {a.tiles.slice(0, MOST).map((t) => <Link key={t.slug} href={`/tech/${t.slug}/`}><Picture slug={t.slug} /><b>{t.name}</b></Link>)}
              {a.tiles.length > MOST && <Link className="pick-all" href={`/tech/#${a.id}`}>{say("All {n}", { n: a.tiles.length })}</Link>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
