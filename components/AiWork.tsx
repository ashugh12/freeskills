import Link from "@/components/Go";
import { LogoNote } from "@/components/CompanyLogo";
import { JobCard } from "@/components/JobCard";
import { jobSources, jobs } from "@/content/jobs";

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** Paid roles that name this skill, and no others. Everything else is in the job pool. */
export function AiWork({ slug, most = 99 }: { slug: string; most?: number }) {
  const mine = jobs.filter((j) => j.skills?.includes(slug)).sort((a, b) => +!!b.india - +!!a.india || a.skills!.length - b.skills!.length);
  if (!mine.length) return null;
  const seen = [...new Set(mine.map((j) => jobSources[j.platform].seen))].sort().at(-1)!;
  return (
    <section className="aiwork" aria-labelledby="aiwork">
      <h3 className="sub" id="aiwork">Get paid to teach AI this skill</h3>
      <p>Labs pay people who know the work to write tasks and check answers. Most ask for real experience, so build something first.</p>
      <ul className="jobs16">{mine.slice(0, most).map((j) => <JobCard key={j.title + j.platform + j.pay} j={j} />)}</ul>
      <p><Link className="button quiet" href="/jobs/">See every job, {jobs.length} in all</Link></p>
      <p className="fine">Only roles that name this work are here. Pay is in US dollars, as advertised, last seen {day(seen)}. Each card opens the platform, so search for the title there. With a referral link, I may be paid if you join. Roles close quickly and nobody is promised work. <Link href="/platforms/">What to know about each platform</Link>. <LogoNote /></p>
    </section>
  );
}
