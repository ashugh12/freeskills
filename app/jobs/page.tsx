import type { Metadata } from "next";
import Link from "@/components/Go";
import { LogoNote } from "@/components/CompanyLogo";
import { JobBoard } from "@/components/JobBoard";
import { formatDate } from "@/components/Lesson";
import { fields } from "@/content/fields";
import { jobs, jobSources, type Job } from "@/content/jobs";
import { fullTime, interns } from "@/content/openings";
import { version } from "@/lib/openings-file";
import { subjects } from "@/content/people/subjects";
import { platforms } from "@/content/platforms";
import { areas } from "@/content/skills";
import { tile } from "@/lib/branch-tiles";
import { shareCard } from "@/lib/share";
import { Trail } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jobs: contract, full time and internships",
  description: "Paid AI contract work with advertised pay in tech, business, humanities, law and medicine, plus full-time roles and internships from company job boards.",
  ...shareCard("jobs"),
  alternates: { canonical: `${site.url}/jobs/` },
};

/** One from each field in turn, so the first screen shows every kind of work. */
const mixed = (() => {
  const piles = fields.map((f) => jobs.filter((j) => j.field === f.id)), out: Job[] = [];
  for (let i = 0; out.length < jobs.length; i++) for (const p of piles) if (p[i]) out.push(p[i]);
  return out;
})();

/** How many jobs come with the page itself. The rest is in /openings/contract.json. */
const FIRST = 20;
export default function Jobs() {
  const used = platforms.filter((p) => p.id in jobSources), tagged = new Set(jobs.flatMap((j) => j.skills ?? []));
  return (
    <div className="jobs-page wrap">
      <Trail to={[["Jobs", "/jobs/"]]} />
      <h1>Contract work</h1>
      <JobBoard
        first={mixed.slice(0, FIRST)} total={jobs.length} file={`${site.basePath}/openings/contract.json?v=${version(jobs)}`} counts={{ intern: interns.length, full: fullTime.length, contract: jobs.length }}
        fields={fields.map(({ id, name }) => ({ id, name }))}
        skills={[...areas.flatMap((a) => a.items).filter((x) => tagged.has(x)).map((id) => ({ id, name: tile(id).name, field: "tech" })), ...subjects.map((s) => ({ id: s.id, name: s.name, field: "humanities" }))]}
        platforms={used.map(({ id, name }) => ({ id, name }))} read={Object.values(jobSources).map((s) => s.seen).sort()[0]}
      />
      <section className="about-more board-end">
        <details><summary>What to know before you apply</summary><p>Learning a skill does not guarantee work. Pay is as advertised, in US dollars an hour. This is contract work for adults, and many roles need a degree, a licence or a certain country. These are examples, not the full lists.</p></details>
        <details><summary>Where this list comes from</summary><p>{used.map((p) => { const s = jobSources[p.id as keyof typeof jobSources]; return `${p.name}: seen ${formatDate(s.seen)}, ${s.how}.`; }).join(" ")} Some cards open the exact role. For the others, search for the title on the platform. With a referral link, I may earn money if you are hired. <LogoNote /></p></details>
      </section>
      <p className="job-other"><Link href="/platforms/">Compare the platforms</Link></p>
    </div>
  );
}
