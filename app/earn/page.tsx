import type { Metadata } from "next";
import Link from "@/components/Go";
import type { ReactNode } from "react";
import { QuestMap } from "@/components/QuestMap";
import { builds } from "@/content/build";
import { site } from "@/lib/site";
import type { Step } from "@/lib/steps";

export const metadata: Metadata = {
  title: "Earn by building",
  description: "Six honest ways to earn after you learn a skill, and a short plan for your first paying customer.",
  alternates: { canonical: `${site.url}/earn/` },
};

const mine = builds.find((b) => b.id === "first-customer")!;
const plan: Step[] = mine.parts.map((p, i) => ({ id: p.id, title: p.title, hint: p.text, points: p.points ?? [p.time], action: ["I picked one", "I asked five", "I built it", "Someone paid me", "I improved it", "I have five"][i] }));

const ways: { name: string; line: string; build: string; paid: string; first: ReactNode; honest: string }[] = [
  { name: "Solve one problem for a local business", line: "The fastest start", build: "A tool that answers common questions, sorts invoices or writes follow-ups.", paid: "A fixed price, then a small monthly fee to keep it running.", first: "Ask three owners what they do again and again.", honest: "You are selling saved time, not AI. Most will say no." },
  { name: "Make a small product", line: "Slow to start, can grow", build: "One feature that many people need, on one page.", paid: "Monthly or one-time payments.", first: "Describe it on a page and show it to ten people before you build.", honest: "Finding customers takes longer than building it." },
  { name: "Work in open source", line: "Builds your name", build: "Fixes and features in a project that others rely on.", paid: "Programmes such as Google Summer of Code, sponsors, and clients who find you.", first: <Link href="/roles/open-source/">Start the open source map</Link>, honest: "Treat money as a later result. Trust comes first." },
  { name: "Freelance with proof", line: "Uses what you have built", build: "Three small projects that solve real problems.", paid: "By project. Agree the price and scope in writing.", first: "Turn your best project into a one-page case study.", honest: "Without proof you compete on price, and that is a bad place to be." },
  { name: "Train and test AI", line: "Uses what you know", build: "A small test set from your own field.", paid: "By the hour or by the task.", first: <Link href="/learn/#fields">Pick your field</Link>, honest: "Work comes and goes. Do not make it your only income." },
  { name: "Get hired", line: "Steady", build: "The same projects. They speak louder than certificates.", paid: "A salary.", first: <Link href="/jobs/">Look at real roles</Link>, honest: "Many roles ask for experience. Shipped work helps you show it." },
];

export default function Earn() {
  return (
    <div className="earn-page wrap">
      <header>
        <h1>Build something, then get paid</h1>
        <p className="lead">Three different ways. Each has its own page.</p>
        <ul className="earn-three">{([["/jobs/internships/", "Get hired", "Internships and full-time roles, on company job boards"], ["/jobs/", "Find contract work", "Paid by the hour, for what you already know"], ["/build/first-customer/", "Find your first customer", "Six steps from an idea to somebody who pays"]] as const).map(([href, n, l]) => <li key={href}><Link href={href}><strong>{n}</strong><span>{l}</span></Link></li>)}</ul>
      </header>

      <section aria-labelledby="plan">
        <h2 id="plan">Your first paying customer</h2>
        <p className="muted">Most of this happens away from the screen. Tap a step to look inside, or <Link href="/build/first-customer/">open the full page</Link> with messages to copy.</p>
        <QuestMap mapId="earn" steps={plan} color="#6558ad" remember={false} />
      </section>

      <section aria-labelledby="ways">
        <h2 id="ways">Six ways to earn</h2>
        <ul className="ways">
          {ways.map((w) => (
            <li key={w.name}>
              <div><h3>{w.name}</h3><p>{w.line}</p></div>
              <dl>
                <div><dt>You build</dt><dd>{w.build}</dd></div>
                <div><dt>You earn</dt><dd>{w.paid}</dd></div>
                <div><dt>This week</dt><dd>{w.first}</dd></div>
                <div><dt>Honestly</dt><dd>{w.honest}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="dates">
        <h2 id="dates">Paid programmes with dates</h2>
        <ul className="picks">
          <li>
            <a href="https://developers.google.com/open-source/gsoc/resources/downloads/GSoC2027Flyer.pdf" target="_blank" rel="noopener noreferrer">Google Summer of Code<span className="sr-only"> (opens in a new tab)</span></a>
            <p>Apply 15 to 30 March 2027. For students and beginners in open source, 18 or older. It pays a stipend.</p>
          </li>
          <li>
            <a href="https://www.outreachy.org/docs/applicant/" target="_blank" rel="noopener noreferrer">Outreachy<span className="sr-only"> (opens in a new tab)</span></a>
            <p>$7,000 for three months, for people under-represented in tech in their country. University students in India apply for the May to August round.</p>
          </li>
          <li>
            <a href="https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors" target="_blank" rel="noopener noreferrer">GitHub Sponsors<span className="sr-only"> (opens in a new tab)</span></a>
            <p>People can fund your open source work each month. India is supported.</p>
          </li>
        </ul>
        <p className="muted fine">Checked 26 Dec 2026. Read the official rules before you apply. Income is usually taxable, so keep records from the first payment.</p>
      </section>

      <section aria-labelledby="read">
        <h2 id="read">Read this one</h2>
        <p><a href="https://stripe.com/guides/atlas/starting-sales" target="_blank" rel="noopener noreferrer">Your first 10 customers<span className="sr-only"> (opens in a new tab)</span></a>, by Stripe. Practical advice on finding and asking your first customers. Our plan above borrows from it.</p>
      </section>
    </div>
  );
}
