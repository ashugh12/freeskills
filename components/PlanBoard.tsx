"use client";
import type { CSSProperties, Ref } from "react";
import { PlanArt } from "@/components/PlanArt";
import { Qube } from "@/components/Qube";
import { Today } from "@/components/SkillSteps";
import type { Card, Kind } from "@/content/cards";

/** The plan in parts, from the most work to the least. A part without cards is not shown. */
const parts: { id: string; name: string; kinds: Kind[] }[] = [
  { id: "learn", name: "Learn", kinds: ["map", "certificate", "repo"] },
  { id: "join", name: "Join in", kinds: ["hackathon"] },
  { id: "paid", name: "Get paid", kinds: ["role"] },
  { id: "read", name: "Read in a break", kinds: ["read", "advice"] },
];
const lessons = (c: Card) => `${c.big} ${c.id === "foundations" ? "modules" : c.id === "customer" ? "steps" : "lessons"}`;
/** One line under the title: what you must know before you open it. */
const under = (c: Card) => (c.kind === "map" ? lessons(c) : c.note ?? c.by);

function Go({ card }: { card: Card }) {
  const out = !card.href.startsWith("/");
  return <a href={out ? card.href : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${card.href}`} {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{card.big?.includes("%") && `${card.big} `}{card.big?.includes("%") ? card.title.charAt(0).toLowerCase() + card.title.slice(1) : card.title}{out && <span className="sr-only"> (opens in a new tab)</span>}</a>;
}

export function PlanBoard({ cards, daily, ref }: { cards: Card[]; daily: { slug: string; tasks: readonly string[] }; ref: Ref<HTMLDivElement> }) {
  const first = cards.find((c) => c.kind === "map"), rest = cards.filter((c) => c !== first);
  return (
    <div className="plan" ref={ref}>
      <div className="plan-top">
        {first && <article className="plan-first" data-card={first.id}>
          <div><p>Start here</p><h2><Go card={first} /></h2><p>{first.line}</p></div>
          <Qube size={132} mood="happy" />
        </article>}
        <Today slug={daily.slug} tasks={daily.tasks} />
      </div>
      <div className="plan-parts">{parts.map((p) => {
        const mine = rest.filter((c) => p.kinds.includes(c.kind));
        return mine.length > 0 && (
          <section key={p.id} data-part={p.id} aria-labelledby={`part-${p.id}`} style={{ "--n": mine.length } as CSSProperties}>
            <h2 id={`part-${p.id}`}>{p.name}</h2>
            <ul>{mine.map((c) => <li key={c.id} data-card={c.id}><PlanArt card={c} /><h3><Go card={c} /></h3><p>{under(c)}</p></li>)}</ul>
          </section>
        );
      })}</div>
    </div>
  );
}
