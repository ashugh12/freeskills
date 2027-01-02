import Link from "@/components/Go";
import { formatDate } from "@/components/Lesson";
import { OpeningBoard } from "@/components/OpeningBoard";
import { Trail } from "@/lib/seo";
import { fields } from "@/content/fields";
import { jobs } from "@/content/jobs";
import { boards, fullTime, interns, openingsRead } from "@/content/openings";
import { areas } from "@/content/skills";
import { tile } from "@/lib/branch-tiles";
import { pack, version } from "@/lib/openings-file";
import { countries } from "@/lib/country";
import { site } from "@/lib/site";

/** How many jobs come with the page itself. */
const FIRST = 20;
export function OpeningsPage({ type }: { type: "full" | "intern" }) {
  const list = type === "full" ? fullTime : interns, used = new Set(list.flatMap((j) => j.skills)), name = type === "full" ? "full-time" : "internships", late = boards.filter((b) => b.state === "failed" && b.kept);
  return (
    <div className="jobs-page wrap">
      <Trail to={[["Jobs", "/jobs/"], type === "full" ? ["Full time", "/jobs/full-time/"] : ["Internships", "/jobs/internships/"]]} />
      <h1>{type === "full" ? "Full-time jobs" : "Internships"}</h1>
      <OpeningBoard type={type} first={list.slice(0, FIRST)} total={list.length} file={`${site.basePath}/openings/${name}.json?v=${version(pack(type, list))}`} counts={{ intern: interns.length, full: fullTime.length, contract: jobs.length }} read={openingsRead} late={late.length} word={type === "full" ? "jobs" : "internship"} fields={fields.map(({ id, name }) => ({ id, name }))} skills={areas.flatMap((a) => a.items).filter((x) => used.has(x)).map((id) => ({ id, name: tile(id).name }))} />
      <nav className="job-places" aria-label="Jobs by country"><h2>By country</h2><ul>{countries.map((c) => <li key={c.id}><Link href={`/jobs/in/${c.slug}/`}>{c.name}</Link></li>)}</ul></nav>
      <section className="about-more board-end">
        <details><summary>Where this list comes from</summary><p>We read the public job boards of about {boards.length || 150} companies each night and show a few roles from each, never all of them. Every card opens the job on the company&apos;s own board, and you apply there. {type === "full" ? "We leave out titles that say senior, contract, temporary or part time. Some boards do not say if a role is full time." : "It has internships, co-ops and trainee places."} No company pays to be here, and we are not connected to any of them.</p></details>
        {openingsRead && <details><summary>When each board was read</summary><p>{boards.filter((b) => b.state === "open").length} boards had jobs on {formatDate(openingsRead)}. {boards.filter((b) => b.state === "empty").length} answered that nothing is open.{late.length > 0 && ` These did not answer, so their last list is shown: ${late.map((b) => `${b.name} (${formatDate(b.kept!)})`).join(", ")}.`}{boards.some((b) => b.state === "failed" && !b.kept) && ` Nothing could be read from ${boards.filter((b) => b.state === "failed" && !b.kept).map((b) => b.name).join(", ")}.`}</p></details>}
      </section>
      <p className="job-other"><Link href="/build/internship-portfolio/">Make a portfolio for your application</Link></p>
    </div>
  );
}
