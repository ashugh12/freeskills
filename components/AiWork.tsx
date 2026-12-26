import Link from "@/components/Go";
import { jobSources, jobs } from "@/content/jobs";
import { platforms } from "@/content/platforms";

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** Paid work on training AI that asks for this skill. India first, then as listed. */
export function AiWork({ slug }: { slug: string }) {
  const mine = jobs.filter((j) => j.skills?.includes(slug)).sort((a, b) => +!!b.india - +!!a.india);
  if (!mine.length) return null;
  const groups = platforms.map((p) => ({ p, list: mine.filter((j) => j.platform === p.id) })).filter((g) => g.list.length);
  return (
    <section className="aiwork" aria-labelledby="aiwork">
      <h3 className="sub" id="aiwork">Get paid to teach AI this skill</h3>
      <p>Labs pay people who know the work to write tasks and check answers. Most of these ask for real experience, so build something first.</p>
      <div className="aiwork-list">{groups.map(({ p, list }) => (
        <article key={p.id}>
          <h4>{p.name}</h4>
          <ul>{list.map((j) => <li key={j.title}><span><b>{j.title}</b>{j.needs && <small>{j.needs}</small>}</span><span>{j.pay}</span></li>)}</ul>
          <a className="button small" href={p.referral ?? p.url} target="_blank" rel={p.referral ? "sponsored noopener noreferrer" : "noopener noreferrer"}>Join {p.name}<span className="sr-only"> (opens in a new tab)</span></a>
          <p className="fine">{p.referral && "Referral link. I may be paid if you join. "}Seen {day(jobSources[p.id as keyof typeof jobSources].seen)}.</p>
        </article>
      ))}</div>
      <p className="fine">US dollars an hour, as advertised. Search for the title after you join. Roles close quickly and nobody is promised work. <Link href="/platforms/">Read what to know about each platform</Link> or see <Link href="/jobs/?field=tech">every role we found</Link>.</p>
    </section>
  );
}
