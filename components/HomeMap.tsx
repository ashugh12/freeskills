"use client";
import Link from "@/components/Go";
import { useEffect, useState, type CSSProperties } from "react";
import { Resume } from "@/components/Resume";
import { isDone } from "@/components/QuestMap";
import { readLastMap } from "@/lib/last-map";
import { useDone } from "@/lib/progress";
import type { Step } from "@/lib/steps";

type Named = { id: string; name: string; color: string };

/** A skill or a build has no map here, so the last page leads back to it. */
const Other = () => <p className="wrap left-off"><Resume /></p>;

/** Shown only to people who have already started. */
export function Continue({ maps }: { maps: (Named & { steps: Pick<Step, "id" | "title" | "href">[] })[] }) {
  const done = useDone();
  const [last, setLast] = useState<string | null>(null);
  useEffect(() => { const t = setTimeout(() => setLast(readLastMap()), 0); return () => clearTimeout(t); }, []);
  const map = maps.find((m) => m.id === last);
  if (!map) return <Other />;
  const count = map.steps.filter((s) => isDone(done, s.id)).length;
  const next = map.steps.find((s) => !isDone(done, s.id));
  if (!count || !next) return <Other />;
  return (
    <section className="wrap" aria-label="Continue">
      <div className="continue" style={{ "--accent": map.color } as CSSProperties}>
        <div>
          <p>{map.name}, {count} of {map.steps.length} steps done</p>
          <p className="continue-next">Next: {next.title}</p>
        </div>
        <Link className="button invert" href={next.href ?? "/"}>Continue</Link>
        <span className="continue-bar" aria-hidden="true"><i style={{ width: `${(count / map.steps.length) * 100}%` }} /></span>
      </div>
    </section>
  );
}
