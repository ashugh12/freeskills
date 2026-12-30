import { CompanyLogo, LogoNote } from "@/components/CompanyLogo";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { formatDate } from "@/components/Lesson";
import { SignedUp } from "@/components/SignedUp";
import { jobs, jobSources } from "@/content/jobs";
import { hasReferrals, platforms, roleSample } from "@/content/platforms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI training platforms that pay, compared",
  description: "What each AI training platform does, how to start, which countries it accepts and what to know first.",
  alternates: { canonical: `${site.url}/platforms/` },
};

/** The lowest and the highest rate in the adverts that we list, with the day we saw them. Nothing is guessed. */
const payOf = (id: string) => {
  const mine = jobs.filter((j) => j.platform === id), seen = jobSources[id as keyof typeof jobSources]?.seen, n = mine.flatMap((j) => [...j.pay.matchAll(/\$([\d.,]+)/g)].map((m) => Number(m[1].replace(/,/g, "")))).filter((x) => x > 0 && x < 1000);
  return n.length && seen ? `$${Math.min(...n)} to $${Math.max(...n)} an hour, in the ${mine.length} adverts we list, seen ${formatDate(seen)}` : "We found no public rate that we can point to";
};
export default function Platforms() {
  const sample = platforms.find((p) => p.id === roleSample.platform)!;
  return (
    <div className="platforms wrap">
      <header>
        <h1>AI training platforms</h1>
        <p className="lead">These companies pay people to teach and test AI. Joining is not a job offer, and work comes and goes, so apply to two or three.</p>
        {hasReferrals && (
          <p className="disclosure"><b>Some links here are referral links.</b> If you create an account with one and are hired, the platform may pay me. You pay nothing. Each one is labelled, and it does not affect the order.</p>
        )}
      </header>

      <section aria-labelledby="list">
        <h2 id="list">Compare {platforms.length} platforms</h2>
        <p className="muted">In alphabetical order. Nobody can pay for a better place.</p>
        <p className="muted"><LogoNote /></p>
        <ul className="platform-list">
          {platforms.map((p) => (
            <li key={p.id}>
              <div>
                <CompanyLogo id={p.id} name={p.name} />
                <h3>{p.name}</h3>
                <p>{p.work}</p>
              </div>
              <dl>
                <div><dt>Requirements</dt><dd>{p.start}</dd></div>
                <div><dt>Countries</dt><dd>{p.where}</dd></div>
                <div><dt>Know first</dt><dd>{p.know}</dd></div>
                <div><dt>Pay in adverts</dt><dd>{payOf(p.id)}</dd></div>
              </dl>
              <div className="platform-actions">
                <a className="button small" href={p.referral ?? p.url} target="_blank" rel={p.referral ? "sponsored noopener noreferrer" : "noopener noreferrer"}>
                  {p.referral ? "Create an account" : "Go to the site"}<span className="sr-only"> at {p.name} (opens in a new tab)</span>
                </a>
                {p.referral && <p className="paid">Referral link. I may earn money if you are hired.</p>}
                <SignedUp id={p.id} name={p.name} />
              </div>
              <p className="platform-source"><a href={p.source} target="_blank" rel="noopener noreferrer">Source</a>, checked {formatDate(p.checked)}</p>
            </li>
          ))}
        </ul>
        <p><Link className="button" href="/jobs/">See contract work on these platforms</Link></p>
        <p className="muted">Pay changes by project, country and field, so check the rate before you start. Rules change often, so <a href={`${site.repo}/issues/new`}>tell us</a> if something here is out of date.</p>
      </section>

      <section aria-labelledby="before">
        <h2 id="before">Before you sign up</h2>
        <ol className="before">
          <li><b>Practise first.</b> Some tests allow only one attempt. Do the <Link href="/roles/ai-trainer/rubrics/">rubric lesson</Link> before you apply.</li>
          <li><b>Get ready.</b> Have your ID, resume and LinkedIn profile at hand. Use the same name on all of them.</li>
          <li><b>Read the contract.</b> Look for the rules on tax, privacy and ending the work. You are usually a contractor, not an employee. Mercor, Handshake AI, DataAnnotation and Outlier have all faced legal claims about this. See <a href="https://www.aitrainingpay.com/guides/are-ai-training-jobs-legit" target="_blank" rel="noopener noreferrer">one summary of the cases</a>.</li>
          <li><b>Never pay.</b> No real platform charges you to join or to unlock tasks.</li>
        </ol>
      </section>

      <section aria-labelledby="roles-open">
        <h2 id="roles-open">What the work looks like</h2>
        <p className="sample-intro">A small sample of the {roleSample.total} roles on {sample.name} on {formatDate(roleSample.checked)}, with the hourly pay each listing advertised. Roles close quickly, some accept only certain countries, and what you earn depends on the hours you are given.</p>
        <div className="sample">
          {roleSample.fields.map((f) => (
            <div key={f.field}>
              <h3>{f.field}</h3>
              <ul>{f.roles.map(([title, pay]) => <li key={title}><span>{title}</span><span>{pay}</span></li>)}</ul>
            </div>
          ))}
        </div>
        <a className="button quiet" href={sample.referral ?? sample.url} target="_blank" rel={sample.referral ? "sponsored noopener noreferrer" : "noopener noreferrer"}>See all {sample.name} roles<span className="sr-only"> (opens in a new tab)</span></a>
        {sample.referral && <p className="paid sample-paid">Referral link. I may earn money if you are hired.</p>}
      </section>
    </div>
  );
}
