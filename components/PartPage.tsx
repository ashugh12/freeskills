import "@/app/styles/prompts.css";
import "@/app/styles/parts.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { Live } from "@/components/Live";
import { NextStep } from "@/components/NextStep";
import { PartDo } from "@/components/PartDo";
import { PromptDesk } from "@/components/PromptDesk";
import type { Piece } from "@/content/ux/kit";
import { names as known } from "@/content/ux/names";
import { flat } from "@/lib/job-filter";
import { short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { blanks, codeOf, motionBlanks, motionPrompt, promptOf } from "@/lib/ux";

export type Room = "ux" | "motion" | "app";
const names = { ux: "UX library", motion: "Motion library", app: "App parts and screens" }, homes = { ux: "/ux/", motion: "/motion/", app: "/prompts/app/" };
export const slug = (g: string) => g.toLowerCase().replace(/[^a-z0-9]+/g, "-");
/** These draw a part of themselves with their script, so their small picture needs it too. */
const drawn = ["range", "password", "search-field", "tag-input", "text-count"];
export const Cards = ({ list, room, small }: { list: Piece[]; room: Room; small?: boolean }) => <ul className={`pl-grid pt-grid${small ? " pl-small" : ""}`}>{list.map((p) => <li key={p.id} data-card data-find={small ? undefined : flat(`${p.name} ${p.id} ${known[p.id] ?? ""} ${p.line} ${p.use} ${p.group}`)}><Link href={`${homes[room]}${p.id}/`}><Live html={p.html} css={p.css} js={drawn.includes(p.id) ? p.js : undefined} name={p.name} moves={room === "motion"} /><strong>{p.name}</strong>{!small && <span>{p.line}</span>}</Link></li>)}</ul>;
/** One group of a library. A long one shows its first cards. */
export const Group = ({ id, name, count, children }: { id: string; name: string; count: number; children: React.ReactNode }) => <section id={id} aria-label={name}><h2>{name}</h2>{children}{count > 6 && <button type="button" className="button quiet pt-all" data-more data-few={count <= 8 || undefined}>Show all {count}</button>}</section>;
/** Work of other people that goes further than this page. */
export const More = ({ list }: { list: [name: string, url: string, what: string, licence: string][] }) => <ul className="pt-more">{list.map(([n, u, w, l]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in a new tab)</span></a><span>{w}</span><small>{l}</small></li>)}</ul>;
export const partMeta = (p: Piece, room: Room): Metadata => ({ title: `${p.name}: ${{ ux: "code, Figma and prompt", motion: "code and prompt", app: "see it, and get the prompt" }[room]}`, description: short(`${p.line} Good for: ${p.use.toLowerCase()}. ${room === "app" ? "See it, put in your words and copy the whole prompt. Free." : `Try it, then copy the ${room === "ux" ? "code, the Figma layers" : "code"} or a whole prompt. Free.`}`), ...shareCard(room === "app" ? "prompts" : room), alternates: { canonical: `${site.url}${homes[room]}${p.id}/` } });

export function PartPage({ p, room, list }: { p: Piece; room: Room; list: Piece[] }) {
  const moves = room === "motion", bare = room === "app", same = list.filter((x) => x.group === p.group), at = same.indexOf(p), near = [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 4);
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], [names[room], homes[room]], [p.name, `${homes[room]}${p.id}/`]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/prompts/">Design and prompts</Link><Link href={homes[room]}>{names[room]}</Link></nav>
      <h1>{p.name}</h1><p className="lead">{p.line}</p>
      <PromptDesk id={p.id} name={p.name} text={moves ? motionPrompt(p) : promptOf(p)} blanks={moves ? motionBlanks : blanks} see={<Live key={p.id} html={p.html} css={p.css} js={p.js} name={p.name} big moves={moves} shrink={bare} />}>
        {!bare && <PartDo key={p.id} id={p.id} name={p.name} moves={moves} />}
        <details className="pt-about"><summary>{moves ? "How it moves" : "How it works"}</summary><dl className="pl-facts">{!moves && known[p.id] && <div><dt>Also called</dt><dd>{known[p.id][0].toUpperCase() + known[p.id].slice(1)}</dd></div>}<div><dt>Good for</dt><dd>{p.use}</dd></div><div><dt>{moves ? "Movement" : "Behaviour"}</dt><dd>{p.does}</dd></div></dl>{bare && <PartDo key={p.id} id={p.id} name={p.name} moves={false} code={false} />}</details>
      </PromptDesk>
      {!bare && <pre id="part-code" className="pt-code" hidden tabIndex={0} aria-label="The code">{codeOf(p, moves)}</pre>}
      <section aria-labelledby="near"><h2 id="near">{bare ? "More like this" : <>More {p.group.toLowerCase().replace(/^ai apps$/, "for AI apps")}</>}</h2><Cards list={near} room={room} small /></section>
      <NextStep href="/build/internship-portfolio/" line="You have a part. Now use it." name="Build one page you can show" />
    </div>
  );
}
