"use client";
import { useEffect, type CSSProperties } from "react";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { openRead, readId } from "@/components/Reader";
import { Toy } from "@/components/Toy";
import { TreasurePath } from "@/components/TreasurePath";
import type { Card } from "@/content/frontend/types";
import { useDone } from "@/lib/progress";

/** The lessons of one pack as a path. A tap opens the text. */
export function ReadWay({ cards }: { cards: Card[] }) {
  const done = useDone();
  return <TreasurePath stops={cards.map((c) => ({ ...c, read: done.includes(readId(c.slug)) }))} onOpen={(slug) => openRead(slug, cards.map((c) => c.slug))} />;
}

type Subject = { id: string; name: string; line: string; cards: string[] };
/** One tile for each subject, with a page of its own. The first is for everybody and stays on this page. */
export function Subjects({ list }: { list: Subject[] }) {
  const done = useDone();
  // Older links pointed at a part of this page.
  useEffect(() => { const id = location.hash.slice(1); if (id !== "fluent" && list.some((s) => s.id === id)) location.replace(`${location.pathname}${id}/`); }, [list]);
  return (
    <ul className="subjects">{list.map((x, i) => {
      const n = x.cards.filter((c) => done.includes(readId(c))).length;
      return <li key={x.id} style={{ "--i": i } as CSSProperties}><Link href={x.id === "fluent" ? "/fields/humanities/#fluent" : `/fields/humanities/${x.id}/`}><Picture slug={x.id} /><strong>{x.name}</strong><span>{x.line}</span>{!i && <Toy id="talk" />}<em role="img" aria-label={`${n} of ${x.cards.length} lessons read`}>{x.cards.map((c, k) => <i key={c} className={k < n ? "on" : ""} />)}</em></Link></li>;
    })}</ul>
  );
}
