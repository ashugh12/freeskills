import Link from "@/components/Go";
import { fullTime, interns } from "@/content/openings";
import { jobs } from "@/content/jobs";

/** Three kinds of work, each on its own page. */
export const JobTypes = ({ on }: { on: "contract" | "full" | "intern" }) => (
  <nav className="job-types" aria-label="Kind of job">{([["intern", "/jobs/internships/", "Internship", "Learn inside a real team", interns.length], ["full", "/jobs/full-time/", "Full time", "A salary at one company", fullTime.length], ["contract", "/jobs/", "Contract", "AI training work by the hour", jobs.length]] as const).map(([id, href, name, line, n]) => <Link key={id} href={href} aria-current={on === id ? "page" : undefined}><strong>{name}{n > 0 && <small>{n}</small>}</strong><span>{line}</span></Link>)}</nav>
);
