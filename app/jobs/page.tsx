import type { Metadata } from "next";
import Link from "@/components/Go";
import { JobTypes } from "@/components/JobTypes";
import { JobBoard } from "@/components/JobBoard";
import { formatDate } from "@/components/Lesson";
import { fields } from "@/content/fields";
import { jobs, jobSources, type Job } from "@/content/jobs";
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

export default function Jobs() {
  const used = platforms.filter((p) => p.id in jobSources), tagged = new Set(jobs.flatMap((j) => j.skills ?? []));
  return (
    <div className="jobs-page wrap">
      <Trail to={[["Jobs", "/jobs/"]]} />
      <h1>Jobs</h1>
      <JobTypes on="contract" />
      <p className="disclosure"><b>Learning a skill does not guarantee work.</b> Pay is as advertised, in US dollars an hour. This is contract work for adults, and many roles need a degree, a licence or a certain country.</p>
      <JobBoard
        jobs={mixed}
        fields={fields.map(({ id, name }) => ({ id, name }))}
        skills={[...areas.flatMap((a) => a.items).filter((x) => tagged.has(x)).map((id) => ({ id, name: tile(id).name, field: "tech" })), ...subjects.map((s) => ({ id: s.id, name: s.name, field: "humanities" }))]}
        platforms={used.map((p) => { const s = jobSources[p.id as keyof typeof jobSources]; return { id: p.id, name: p.name, seen: `seen ${formatDate(s.seen)}, ${s.how}.` }; })}
      />
      <p className="muted board-end">These are examples, not the full lists. Before you apply, <Link href="/platforms/">compare the platforms</Link> and read what to know first.</p>
    </div>
  );
}
