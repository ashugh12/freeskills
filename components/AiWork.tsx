import Link from "@/components/Go";
import { Icon3D, iconFor, toneOf } from "@/components/Icon3D";
import { jobSources, jobs } from "@/content/jobs";
import { platforms } from "@/content/platforms";

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const MOST = 16;
/** Sixteen paid roles for this skill, two in a row. India first, then the ones that ask for exactly this skill. */
export function AiWork({ slug }: { slug: string }) {
  const mine = jobs.filter((j) => j.skills?.includes(slug)).sort((a, b) => +!!b.india - +!!a.india || a.skills!.length - b.skills!.length).slice(0, MOST);
  if (!mine.length) return null;
  const seen = [...new Set(mine.map((j) => jobSources[j.platform].seen))].sort().at(-1)!;
  return (
    <section className="aiwork" aria-labelledby="aiwork">
      <h3 className="sub" id="aiwork">Get paid to teach AI this skill</h3>
      <p>Labs pay people who know the work to write tasks and check answers. Most ask for real experience, so build something first.</p>
      <ul className="jobs16">{mine.map((j) => {
        const p = platforms.find((x) => x.id === j.platform)!;
        return (
          <li key={j.title + j.platform + j.pay} data-india={j.india}>
            <Icon3D slug={iconFor(j.title)} tone={toneOf(j.platform)} />
            <div><h4><a href={p.referral ?? p.url} target="_blank" rel={p.referral ? "sponsored noopener noreferrer" : "noopener noreferrer"}>{j.title}<span className="sr-only"> (opens {p.name} in a new tab)</span></a></h4><p>{p.name}{p.referral && <span>, referral link</span>}</p>{j.needs && <p className="job-needs">{j.needs}</p>}</div>
            <p className="job-pay"><b>{j.pay}</b> an hour</p>
          </li>
        );
      })}</ul>
      <p className="fine">Pay is in US dollars, as advertised, last seen {day(seen)}. Each card opens the platform, so search for the title there. With a referral link, I may be paid if you join. Roles close quickly and nobody is promised work. <Link href="/platforms/">What to know about each platform</Link>.</p>
    </section>
  );
}
