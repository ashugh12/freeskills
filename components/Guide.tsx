import type { ReactNode } from "react";
import { Away } from "@/components/Away";
import { docs, give, giveSeen } from "@/content/guide";

const Out = ({ url, children }: { url: string; children: ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;

/** Which page to read, in which order. One tool per row, read from left to right. */
export const docsRoom = (slug: string) => ({ id: "docs", name: "What to read", body: (
  <div className="doc-parts"><p className="lead">Not the whole documentation. Only these pages, in this order.</p>
    {docs[slug].map((d) => <section key={d.tool}><h3>{d.tool}</h3><ol>{d.read.map(([t, u, why]) => <li key={t}><b>{u !== null ? <Out url={u || d.home}>{t}</Out> : t}</b><span>{why}</span></li>)}</ol><p className="doc-skip"><b>Skip for now.</b> {d.skip}.{d.read.some((r) => r[1] === null) && <> Find the rest from <Out url={d.home}>the start page</Out>.</>}</p></section>)}
  </div>
) });

/** Projects that take help from beginners, and good code to read. */
export const giveRoom = (slug: string, more: ReactNode) => ({ id: "repo", name: "Open source", body: (
  <div className="give"><p className="lead">Add to something real. Your name stays on it.</p>
    <ol className="give-way"><li>Use the project</li><li>Pick one small issue</li><li>Ask before you start</li><li>Send the change</li></ol>
    <ul>{give[slug].map((g) => <li key={g.repo}><h3><Out url={`https://github.com/${g.repo}`}>{g.name}</Out></h3><p>{g.what}.</p><p className="give-first">{g.first}.</p><a className="button small" href={`https://github.com/${g.repo}/issues?q=${encodeURIComponent(`is:issue is:open label:"${g.label}"`)}`} target="_blank" rel="noopener noreferrer">Open issues for you<span className="sr-only"> in {g.name} (opens in a new tab)</span></a></li>)}</ul>
    <p className="fine">Each project had open issues with this label on {giveSeen}. If a list is empty, somebody was quicker. Try the next one.</p>
    <h3 className="sub">Good code to read</h3>{more}
  </div>
) });
