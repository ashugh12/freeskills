"use client";
import { useSay } from "@/lib/say";
import type { CSSProperties } from "react";
import type { Card, Kind } from "@/content/cards";

const names: Record<Kind, string> = { map: "Learn", certificate: "Certificate", hackathon: "Hackathon", repo: "Real code", join: "Join in", role: "Paid work", read: "Worth reading", advice: "From someone who did it" };
const inside = (href: string) => href.startsWith("/");
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** The mark that makes each kind of card easy to recognise. */
function Sign({ card }: { card: Card }) {
  if (card.kind === "certificate") return (
    <svg className="sign" viewBox="0 0 64 80" aria-hidden="true">
      <path d="M20 44l-7 32 19-10 19 10-7-32z" fill="#9f92de" />
      <path d="M32 2l7 5 8-1 3 8 8 4-1 8 5 6-5 7 1 8-8 3-3 8-8-1-7 5-7-5-8 1-3-8-8-3 1-8-5-7 5-6-1-8 8-4 3-8 8 1z" fill="#c8c0ec" />
      <path d="M22 32l7 7 14-14" fill="none" stroke="#17171b" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (card.kind === "repo") return (
    <svg className="sign" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 14v36M18 34c18 0 26-4 26-16" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /><circle cx="18" cy="12" r="8" fill="#9f92de" /><circle cx="18" cy="52" r="8" fill="#9f92de" /><circle cx="44" cy="14" r="8" fill="#c8c0ec" /></svg>
  );
  if (card.kind === "advice") return <svg className="sign" viewBox="0 0 64 48" aria-hidden="true"><path d="M4 28C4 12 12 4 26 2v9c-6 2-9 5-9 9h9v24H4zM36 28C36 12 44 4 58 2v9c-6 2-9 5-9 9h9v24H36z" fill="currentColor" /></svg>;
  if (card.kind === "join") return <svg className="sign" viewBox="0 0 64 64" aria-hidden="true"><path d="M6 14h20c-4 11 12 11 8 0h20v18c11-4 11 12 0 8v18H6z" fill="#c8c0ec" /></svg>;
  if (card.kind === "hackathon") { const [d, m] = card.big!.split(" "); return <span className="sign date"><b>{d}</b>{m}</span>; }
  return <span className="sign number">{card.big}</span>;
}

/** Small version for the wall behind the questions. */
export const MiniCard = ({ card }: { card: Card }) => <><Sign card={card} /><strong>{card.title}</strong></>;

export function LearnCard({ card, first, order }: { card: Card; first?: boolean; order: number }) {
  const say = useSay();
  const out = !inside(card.href);
  const unit = card.id === "foundations" ? "modules" : card.id === "customer" ? "steps" : "lessons";
  return (
    <li className={first ? "lc lc-first" : "lc"} data-kind={card.kind} data-card={card.id} style={{ "--i": order } as CSSProperties}>
      <p className="lc-kind">{first ? say("Start here") : say(names[card.kind])}</p>
      <Sign card={card} />
      <h3>
        {/* A plain link: the base path is added when the page is built. */}
        <a href={out ? card.href : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${card.href}`} {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{card.title}{out && <span className="sr-only"> {" "}{say("(opens in a new tab)")}</span>}</a>
      </h3>
      <p className="lc-line">{card.line}</p>
      {card.note && <p className="lc-note">{card.note}</p>}
      <p className="lc-by">{card.by}{card.kind === "map" && `, ${card.big} ${unit}`}{out && (card.checked ? `. Checked ${day(card.checked)}` : ". Not checked recently")}</p>
    </li>
  );
}
