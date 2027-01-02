import "@/app/styles/prompts.css";
import type { Metadata } from "next";
import { FirstWords } from "@/components/FirstWords";
import { jobWords } from "@/content/first-words";
import Link from "@/components/Go";
import { JobSkill } from "@/components/JobSkill";
import { Preview } from "@/components/Preview";
import { laws, proofs, type Proof } from "@/content/laws";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `${laws.length} UX laws, and which ones are proven`, description: `${laws.length} laws of UX, each with a short film of the wrong and the better way, what to do in numbers, and an honest mark for the research behind it. Free, also as a skill for Claude.`, ...shareCard("ux-laws"), alternates: { canonical: `${site.url}/ux/laws/` } };
const Mark = ({ p }: { p: Proof }) => <p className="law-mark" data-proof={p}><span aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} data-on={n <= proofs[p].dots || undefined} />)}</span>{proofs[p].name}</p>;
export default function Page() {
  return (
    <div className="methods-page laws wrap">
      <Trail to={[["Build", "/build/"], ["UX library", "/ux/"], ["UX laws", "/ux/laws/"]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/ux/">UX library</Link></nav>
      <h1>{laws.length} UX laws you can see</h1>
      <p className="lead">Each film shows it done badly, then better. Each mark says how well it is proven, because some famous laws are not. Point at a card to play it. On a phone, just scroll.</p>
      <FirstWords words={jobWords["ux-laws"]} />
      <ul className="law-list">{laws.map((l) => <li key={l.id} id={l.id} data-card>
        <Preview id={l.id} name={`${l.name}: the hard way, then the better way`} law />
        <div><h2>{l.name}</h2><p className="methods-ask">{l.says}</p><p>{l.does}</p>
          <details><summary><Mark p={l.proof} /></summary><p>{l.why}</p><p><b>Avoid:</b> {l.avoid}</p><p><a href={l.source[1]} target="_blank" rel="noopener noreferrer">{l.source[0]}<span className="sr-only"> (opens in a new tab)</span></a></p></details></div>
      </li>)}</ul>
      <section className="about-more"><h2>What the marks mean</h2><dl className="law-key">{(Object.keys(proofs) as Proof[]).map((p) => <div key={p}><dt><Mark p={p} /></dt><dd>{proofs[p].means}</dd></div>)}</dl><p className="fine">The marks are our reading of the sources, on 2 January 2027. If you know a better study, <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer">tell us</a>.</p></section>
      <JobSkill name="ux-laws" />
      <p className="job-other"><Link href="/ux/">Parts for apps, with code</Link></p>
    </div>
  );
}
