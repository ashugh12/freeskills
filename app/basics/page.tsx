import { FirstWords } from "@/components/FirstWords";
import { jobWords } from "@/content/first-words";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { JobSkill } from "@/components/JobSkill";
import { Icon } from "@/components/Icon";
import { basics } from "@/content/basics";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Computer science basics for interviews, free", description: `DSA, system design, SQL, APIs, microservices, networks and Linux. ${basics.reduce((n, b) => n + b.rows.length, 0)} ideas in plain words, each with the question interviewers ask and a short answer.`, ...shareCard("basics"), alternates: { canonical: `${site.url}/basics/` } };
export default function Page() {
  return (
    <div className="basics wrap">
      <Trail to={[["Learn", "/learn/"], ["Basics", "/basics/"]]} />
      <h1>The basics every interview asks</h1>
      <p className="lead">Seven topics, twenty ideas each. Not sure? Begin with DSA if you write code, and with SQL if you do not.</p>
      <FirstWords words={jobWords["interview-basics"]} />
      <ul>{basics.map((b) => <li key={b.id}><Link href={`/basics/${b.id}/`}><Icon slug={b.icon} /><span><strong>{b.name}</strong>{b.line}</span></Link></li>)}</ul>
      <JobSkill name="interview-basics" />
    </div>
  );
}
