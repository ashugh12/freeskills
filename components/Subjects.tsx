"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon as Picture } from "@/components/Icon";
import { openRead, readId } from "@/components/Reader";
import { Toy } from "@/components/Toy";
import { TreasurePath } from "@/components/TreasurePath";
import type { Card } from "@/content/frontend/types";
import { useDone } from "@/lib/progress";

type Subject = { id: string; name: string; line: string; cards: Card[] };
/** Pick a subject, and its four lessons appear below as a path. The first tile is for everybody. */
export function Subjects({ list }: { list: Subject[] }) {
  const done = useDone(), [on, setOn] = useState(list[0].id), way = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const read = () => { const id = location.hash.slice(1); if (!list.some((s) => s.id === id)) return; setOn(id); way.current?.scrollIntoView({ block: "start" }); };
    const t = setTimeout(read, 0); addEventListener("hashchange", read);
    return () => { clearTimeout(t); removeEventListener("hashchange", read); };
  }, [list]);
  const pick = (id: string) => { setOn(id); history.replaceState(history.state, "", `#${id}`); way.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  const s = list.find((x) => x.id === on)!, next = list[(list.indexOf(s) + 1) % list.length], read = (x: Subject) => x.cards.filter((c) => done.includes(readId(c.slug))).length;
  return (
    <>
      <ul className="subjects">{list.map((x, i) => (
        <li key={x.id} style={{ "--i": i } as CSSProperties}><button type="button" aria-pressed={x.id === on} onClick={() => pick(x.id)}><Picture slug={x.id} /><strong>{x.name}</strong><span>{x.line}</span>{!i && <Toy id="talk" />}<em role="img" aria-label={`${read(x)} of ${x.cards.length} read`}>{x.cards.map((c, n) => <i key={c.slug} className={n < read(x) ? "on" : ""} />)}</em></button></li>
      ))}</ul>
      <div className="subject-way" ref={way}>
        <h3>{s.name}</h3><p>{s.line}.</p>
        <TreasurePath key={s.id} stops={s.cards.map((c) => ({ ...c, read: done.includes(readId(c.slug)) }))} onOpen={(slug) => openRead(slug, s.cards.map((c) => c.slug))} next={next.name} onNext={() => pick(next.id)} />
      </div>
    </>
  );
}
