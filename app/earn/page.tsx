import type { Metadata } from "next";
import Link from "@/components/Go";
import type { ReactNode } from "react";
import { QuestMap } from "@/components/QuestMap";
import { site } from "@/lib/site";
import type { Step } from "@/lib/steps";

export const metadata: Metadata = {
  title: "Earn by building",
  description: "Six honest ways to earn after you learn a skill, and a short plan for your first paying customer.",
  alternates: { canonical: `${site.url}/earn/` },
};

const plan: Step[] = [
  { id: "earn/person", title: "Pick a person", hint: "Choose people you can already reach, with a problem you can see.", points: ["A shop, clinic, coach or teacher you know", "Someone who can decide and pay without asking others", "One kind of customer, not everybody"], action: "I picked one" },
  { id: "earn/ask", title: "Ask five of them", hint: "Ask about their week, not about your idea.", points: ["What takes too long every week?", "What have you tried?", "What does it cost you?"], action: "I asked five" },
  { id: "earn/small", title: "Build the smallest useful thing", hint: "One job, done well, within a week.", points: ["Do part of it by hand if that is faster", "Use AI to build, and test it yourself", "Show it to one person on day three"], action: "I built it" },
  { id: "earn/charge", title: "Ask for money", hint: "A small payment teaches you more than a hundred compliments.", points: ["Name a price before you start the work", "Skip the free trial and offer a refund instead", "Write down what is included"], action: "Someone paid me" },
  { id: "earn/improve", title: "Watch them use it", hint: "Fix what stops them, not what bores you.", points: ["Sit beside them once and stay quiet", "Fix the first thing that confuses them", "Ask who else has the same problem"], action: "I improved it" },
  { id: "earn/repeat", title: "Find four more", hint: "Five paying customers with the same problem is a real business.", points: ["Ask your first customer to introduce you", "Send short messages with one small request", "Follow up twice, politely"], action: "I have five" },
];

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
        <p className="lead">Being ready for a job is good. Having made something that people use is better.</p>
      </header>

      <section aria-labelledby="plan">
        <h2 id="plan">Your first paying customer</h2>
        <p className="muted">Most of this happens away from the screen. Tap a step to look inside.</p>
        <QuestMap mapId="earn" steps={plan} color="#0b6b43" remember={false} />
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
