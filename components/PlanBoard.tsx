"use client";
import { useSay, type Say } from "@/lib/say";
import { useEffect, useRef, type PointerEvent, type ReactNode, type Ref } from "react";
import { Burst } from "@/components/Burst";
import { Toy, toyOf } from "@/components/Toy";
import { Row } from "@/components/Row";
import { Today } from "@/components/SkillSteps";
import type { Card, Kind } from "@/content/cards";
import { toggleDone, useDone } from "@/lib/progress";

/** Four parts, each with its own word and its own ink. Above the words, each card has something to play with. */
const parts: { id: string; name: string; kinds: Kind[] }[] = [
  { id: "learn", name: "Learn", kinds: ["map", "certificate", "repo"] },
  { id: "join", name: "Join in", kinds: ["hackathon", "join"] },
  { id: "paid", name: "Get paid", kinds: ["role"] },
  { id: "read", name: "Read in a break", kinds: ["read", "advice"] },
];
const lessons = (c: Card, say: Say) => say(c.id === "foundations" ? "{n} modules" : c.id === "customer" ? "{n} steps" : "{n} lessons", { n: c.big! });
/** One line under the title: what you must know before you open it. */
const under = (c: Card, say: Say) => (c.kind === "map" ? lessons(c, say) : c.note ?? c.by);
export const planId = (id: string) => `plan/${id}`;

function Go({ card }: { card: Card }) {
  const say = useSay();
  const out = !card.href.startsWith("/");
  return <a href={out ? card.href : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${card.href}`} {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{card.big?.includes("%") && `${card.big} `}{card.big?.includes("%") ? card.title.charAt(0).toLowerCase() + card.title.slice(1) : card.title}{out && <span className="sr-only"> {" "}{say("(opens in a new tab)")}</span>}</a>;
}
function Tick({ card, onDone }: { card: Card; onDone: () => void }) {
  const say = useSay();
  const done = useDone().includes(planId(card.id));
  return (
    <button type="button" className="tick" aria-pressed={done} aria-label={say("Done with {title}", { title: card.title })} onClick={() => { toggleDone(planId(card.id)); if (!done) onDone(); }}>
      {done && <Burst />}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" /></svg><span>{done ? say("Done") : say("Mark done")}</span>
    </button>
  );
}
/** The card under the mouse leans towards it, and its toy follows. */
const lean = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = e.currentTarget, b = c.getBoundingClientRect();
  c.style.setProperty("--p", Math.min(1, Math.max(0, ((e.clientX - b.left) / b.width) * 1.2 - 0.1)).toFixed(3));
  c.style.setProperty("--ry", `${(((e.clientX - b.left) / b.width - 0.5) * 9).toFixed(2)}deg`); c.style.setProperty("--rx", `${((0.5 - (e.clientY - b.top) / b.height) * 9).toFixed(2)}deg`);
};
const rest = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.removeProperty("--p"); e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry"); };

export function PlanBoard({ cards, daily, between, onDone, ref }: { between?: ReactNode; cards: Card[]; daily: { slug: string; tasks: readonly string[] }; onDone: () => void; ref: Ref<HTMLDivElement> }) {
  const say = useSay();
  const first = cards.find((c) => c.kind === "map"), others = parts.flatMap((p) => cards.filter((c) => c !== first && p.kinds.includes(c.kind)).map((c) => ({ c, p })));
  const finished = useDone(), list = useRef<HTMLDivElement>(null);
  // Without a mouse, each toy plays once when its card comes into view.
  useEffect(() => {
    if (matchMedia("(hover: hover), (prefers-reduced-motion: reduce)").matches) return;
    const see = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("toy-on"); see.unobserve(e.target); } }), { threshold: 0.6 });
    list.current?.parentElement?.querySelectorAll("[data-card], .today").forEach((el) => see.observe(el));
    return () => see.disconnect();
  }, [cards]);
  const second = (i: number) => others.slice(0, i).some((x) => x.c.kind === others[i].c.kind && toyOf(x.c) === toyOf(others[i].c));
  return (
    <div className="plan" ref={ref}>
      {first && <article className="plan-first" data-card={first.id} data-part="learn" data-done={finished.includes(planId(first.id))} onPointerMove={lean} onPointerLeave={rest}>
        <div><p className="plan-kind">{say("Start here")}</p><h2><Go card={first} /></h2><p>{first.line}</p><Tick card={first} onDone={onDone} /></div>
        <Toy id={toyOf(first)} />
      </article>}
      <Today slug={daily.slug} tasks={daily.tasks} toy={<Toy id="timer" />} />
      {between}
      <div className="plan-line" ref={list}><Row className="plan-rest">{others.map(({ c, p }, i) => (
        <li key={c.id} data-card={c.id} data-part={p.id} data-look={i % 5} data-done={finished.includes(planId(c.id))} onPointerMove={lean} onPointerLeave={rest}>
          <Toy id={toyOf(c, second(i))} big={c.big} />
          <p className="plan-kind">{say(p.name)}</p><h3><Go card={c} /></h3><p>{under(c, say)}</p><Tick card={c} onDone={onDone} />
        </li>
      ))}</Row></div>
    </div>
  );
}
