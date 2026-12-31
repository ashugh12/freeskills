import "@/app/styles/prompts.css";
import "@/app/styles/parts.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { Live } from "@/components/Live";
import { PartDo } from "@/components/PartDo";
import { PromptDesk } from "@/components/PromptDesk";
import type { Piece } from "@/content/ux/kit";
import { flat } from "@/lib/job-filter";
import { short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { blanks, codeOf, motionBlanks, motionPrompt, promptOf } from "@/lib/ux";

export type Room = "ux" | "motion";
const names = { ux: "UX library", motion: "Motion library" };
export const slug = (g: string) => g.toLowerCase().replace(/[^a-z0-9]+/g, "-");
/** These draw a part of themselves with their script, so their small picture needs it too. */
const drawn = ["range", "password", "search-field", "tag-input", "text-count"];
export const Cards = ({ list, room, small }: { list: Piece[]; room: Room; small?: boolean }) => <ul className={`pl-grid pt-grid${small ? " pl-small" : ""}`}>{list.map((p) => <li key={p.id} data-card data-find={small ? undefined : flat(`${p.name} ${p.id} ${p.line} ${p.use} ${p.group}`)}><Link href={`/${room}/${p.id}/`}><Live html={p.html} css={p.css} js={drawn.includes(p.id) ? p.js : undefined} name={p.name} moves={room === "motion"} /><strong>{p.name}</strong>{!small && <span>{p.line}</span>}</Link></li>)}</ul>;
/** Work of other people that goes further than this page. */
export const More = ({ list }: { list: [name: string, url: string, what: string, licence: string][] }) => <ul className="pt-more">{list.map(([n, u, w, l]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in a new tab)</span></a><span>{w}</span><small>{l}</small></li>)}</ul>;
export const partMeta = (p: Piece, room: Room): Metadata => ({ title: `${p.name}: ${room === "ux" ? "code, Figma and prompt" : "code and prompt"}`, description: short(`${p.line} Good for: ${p.use.toLowerCase()}. Try it, then copy the ${room === "ux" ? "code, the Figma layers" : "code"} or a whole prompt. Free.`), ...shareCard(room), alternates: { canonical: `${site.url}/${room}/${p.id}/` } });

export function PartPage({ p, room, list }: { p: Piece; room: Room; list: Piece[] }) {
  const moves = room === "motion", same = list.filter((x) => x.group === p.group), at = same.indexOf(p), near = [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 4);
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], [names[room], `/${room}/`], [p.name, `/${room}/${p.id}/`]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href={`/${room}/`}>{names[room]}</Link></nav>
      <h1>{p.name}</h1><p className="lead">{p.line}</p>
      <PromptDesk id={p.id} name={p.name} text={moves ? motionPrompt(p) : promptOf(p)} blanks={moves ? motionBlanks : blanks} see={<Live key={p.id} html={p.html} css={p.css} js={p.js} name={p.name} big moves={moves} />}>
        <PartDo key={p.id} id={p.id} name={p.name} moves={moves} />
        <dl className="pl-facts"><div><dt>Good for</dt><dd>{p.use}</dd></div><div><dt>{moves ? "How it moves" : "How it works"}</dt><dd>{p.does}</dd></div></dl>
      </PromptDesk>
      <pre id="part-code" className="pt-code" hidden tabIndex={0} aria-label="The code">{codeOf(p, moves)}</pre>
      <section aria-labelledby="near"><h2 id="near">More {p.group.toLowerCase().replace(/^ai apps$/, "for AI apps")}</h2><Cards list={near} room={room} small /></section>
    </div>
  );
}
