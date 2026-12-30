"use client";
import "@/app/styles/skill.css";
import { useRef, useState } from "react";
import { openRead, readId } from "@/components/Reader";
import { TreasurePath } from "@/components/TreasurePath";
import { countEvent } from "@/lib/count";
import { useDone } from "@/lib/progress";

type Stage = { id: string; name: string; line: string; stops: { slug: string; title: string; hook: string }[] };
/** The whole way on one map. The numbers on top are the stages, and the chest leads on to the next one. */
export function PickMap({ id, stages, last }: { id: string; stages: Stage[]; last: string }) {
  const done = useDone(), top = useRef<HTMLDivElement>(null), [pick, setPick] = useState<number | null>(null);
  const read = (slug: string) => done.includes(readId(slug)), full = (s: Stage) => s.stops.every((x) => read(x.slug));
  const first = stages.findIndex((s) => !full(s)), at = pick ?? (first < 0 ? stages.length - 1 : first), s = stages[at], next = stages[at + 1];
  const all = stages.flatMap((x) => x.stops), n = all.filter((x) => read(x.slug)).length;
  const go = (i: number) => { setPick(i); countEvent(`pick/${id}/${stages[i].id}`); };
  return (
    <div className="hotmap-map" ref={top}>
      <ol className="hotmap-stages" aria-label="Stages of the map">{stages.map((x, i) => <li key={x.id} data-full={full(x)}><button type="button" aria-current={i === at ? "step" : undefined} onClick={() => go(i)}><i aria-hidden="true">{full(x) ? <svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" /></svg> : i + 1}</i><strong>{x.name}</strong>{full(x) && <span className="sr-only">, finished</span>}</button></li>)}</ol>
      <div className="packs-head"><h3>{s.name}</h3><p>{s.line}</p></div>
      <TreasurePath key={s.id} stops={s.stops.map((x) => ({ ...x, read: read(x.slug) }))} onOpen={(slug) => openRead(slug, s.stops.map((x) => x.slug))} next={next?.name ?? last} onNext={() => { if (next) { go(at + 1); top.current?.scrollIntoView({ block: "nearest" }); } else document.getElementById("make")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} />
      <p className="packs-count" role="status">{n ? `${n} of ${all.length} stops done.` : `${all.length} stops. Each one has a task.`} One a day is a good pace.</p>
    </div>
  );
}
