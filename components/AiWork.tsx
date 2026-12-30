import "@/app/styles/skill.css";
import { T } from "@/lib/say";
import Link from "@/components/Go";
import { LogoNote } from "@/components/CompanyLogo";
import { Accounts } from "@/components/Accounts";
import { JobCard } from "@/components/JobCard";
import { jobSources, jobs } from "@/content/jobs";

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** Paid roles that name this skill, and no others. Everything else is in the job pool. */
export function AiWork({ slug, titles, most = 99 }: { slug?: string; titles?: RegExp; most?: number }) {
  const mine = jobs.filter((j) => (titles ? titles.test(j.title) : j.skills?.includes(slug!))).sort((a, b) => +!!b.india - +!!a.india || (a.skills?.length ?? 0) - (b.skills?.length ?? 0));
  if (!mine.length) return null;
  const seen = [...new Set(mine.map((j) => jobSources[j.platform].seen))].sort().at(-1)!;
  return (
    <section className="aiwork" aria-labelledby="aiwork">
      <h3 className="sub" id="aiwork"><T>Get paid to teach AI this skill</T></h3>
      <p><T>Labs pay people who know the work to write tasks and check answers. Most ask for real experience, so build something first.</T></p>
      <ul className="jobs16">{mine.slice(0, most).map((j) => <JobCard key={j.title + j.platform + j.pay} j={j} />)}</ul>
      <Accounts />
      <p><Link className="button quiet" href="/jobs/"><T n={jobs.length}>{"See every job, {n} in all"}</T></Link></p>
      <p className="fine"><T day={day(seen)}>{"Only roles that name this work are here. Pay is in US dollars, as advertised, last seen {day}. Some cards open the exact role. For the others, search for the title on the platform. With a referral link, I may earn money if you are hired. Roles close quickly and nobody is promised work."}</T> <Link href="/platforms/"><T>What to know about each platform</T></Link>. <LogoNote /></p>
    </section>
  );
}
