import "@/app/styles/skill.css";
import Link from "@/components/Go";
import { formatDate } from "@/components/Lesson";
import { OpeningCard } from "@/components/OpeningCard";
import { openings, openingsRead, type Opening } from "@/content/openings";
import { liveSearch } from "@/lib/live-search";

/** India and remote first, because most openings name one city. Then the newest, and never more than two from one company. */
const best = (list: Opening[], n: number) => { const by: Record<string, number> = {}; return [...list].sort((a, b) => +b.india - +a.india || +b.remote - +a.remote || b.posted.localeCompare(a.posted)).filter((j) => (by[j.company] = (by[j.company] ?? 0) + 1) <= 2).slice(0, n); };
/** Ordinary jobs for one skill, from companies' own boards, with a live search for all the others. */
export function Openings({ skill, word, note, live }: { skill: string; word: string; note?: string; live?: [intern: string, full: string] }) {
  const mine = openings.filter((o) => o.skills.includes(skill)), interns = mine.filter((o) => o.type === "intern"), full = best(mine.filter((o) => o.type === "full"), 6);
  const wide = !note && interns.length < 6 ? openings.filter((o) => o.type === "intern" && /software (engineer|develop)/i.test(o.title) && !o.skills.some((s) => s !== skill && s !== "software")) : [], start = [...best(interns, 6), ...best(wide.filter((o) => !interns.includes(o)), 6 - Math.min(6, interns.length))];
  const links = (q: string) => <ul className="titles">{liveSearch(q).map(([n, url]) => <li key={n}><a href={url} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>;
  return (
    <div className="openings">
      {start.length > 0 && <><h3>To start</h3><p>{note ?? `Many teams do not write ${word} for an intern. They write software engineer.`}</p><ul className="jobs16">{start.map((j) => <OpeningCard key={j.url} j={j} />)}</ul></>}
      {full.length > 0 && <><h3>Full time</h3><ul className="jobs16">{full.map((j) => <OpeningCard key={j.url} j={j} />)}</ul></>}
      <h3>Search near you, live</h3>
      <p>Internships</p>{links(live?.[0] ?? `${word} intern`)}
      <p>Full time</p>{links(live?.[1] ?? `junior ${word} developer`)}
      <p className="openings-all"><Link className="button quiet" href="/jobs/internships/">All internships</Link><Link className="button quiet" href="/jobs/full-time/">All full-time jobs</Link></p>
      <p className="fine">{openingsRead ? `Read from the companies' own boards on ${formatDate(openingsRead)}, so some may be closed already.` : "The list is filled in when the site is published."} We are not connected to these companies.</p>
    </div>
  );
}
