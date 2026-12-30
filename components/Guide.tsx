import "@/app/styles/skill.css";
import { dot } from "@/lib/pieces";
import { T } from "@/lib/say";
import type { ReactNode } from "react";
import { Away } from "@/components/Away";
import type { Lang } from "@/lib/lang";
import { translate } from "@/lib/translate";
import { docs, give, giveSeen } from "@/content/guide";

const Out = ({ url, children }: { url: string; children: ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;

/** Which page to read, in which order. One tool per row, read from left to right. */
export const docsRoom = (slug: string, lang: Lang = "en") => ({ id: "docs", name: translate(lang, "What to read"), body: (
  <div className="doc-parts"><p className="lead"><T>Not the whole documentation. Only these pages, in this order.</T></p>
    {translate(lang, docs[slug]).map((d) => <section key={d.tool}><h3>{d.tool}</h3><ol>{d.read.map(([t, u, why]) => <li key={t}><b>{u !== null ? <Out url={u || d.home}>{t}</Out> : t}</b><span>{why}</span></li>)}</ol><p className="doc-skip"><b><T>Skip for now.</T></b> {d.skip}.{d.read.some((r) => r[1] === null) && <> {" "}<T>Find the rest from</T>{" "}<Out url={d.home}><T>the start page</T></Out>.</>}</p></section>)}
  </div>
) });

/** Projects that take help from beginners, and good code to read. */
export const giveRoom = (slug: string, lang: Lang, more: ReactNode) => ({ id: "repo", name: translate(lang, "Open source"), body: (
  <div className="give"><p className="lead"><T>Add to something real. Your name stays on it.</T></p>
    <ol className="give-way"><li><T>Use the project</T></li><li><T>Pick one small issue</T></li><li><T>Ask before you start</T></li><li><T>Send the change</T></li></ol>
    <ul>{translate(lang, give[slug]).map((g) => <li key={g.repo}><h3><Out url={`https://github.com/${g.repo}`}>{g.name}</Out></h3><p>{g.what}{dot(g.what)}</p><p className="give-first">{g.first}{dot(g.first)}</p><a className="button small" href={`https://github.com/${g.repo}/issues?q=${encodeURIComponent(`is:issue is:open label:"${g.label}"`)}`} target="_blank" rel="noopener noreferrer"><T>Open issues for you</T><span className="sr-only"><T name={g.name}>{" in {name} (opens in a new tab)"}</T></span></a></li>)}</ul>
    <p className="fine"><T day={giveSeen}>{"Each project had open issues with this label on {day}. If a list is empty, somebody was quicker. Try the next one."}</T></p>
    <h3 className="sub"><T>Good code to read</T></h3>{more}
  </div>
) });
