"use client";
import Link from "@/components/Go";

export type Counts = { intern: number; full: number; contract: number };
/** Three kinds of work, each on its own page. What somebody typed goes with them. */
export const JobTypes = ({ on, counts, search = "" }: { on: keyof Counts; counts: Counts; search?: string }) => (
  <nav className="job-types" aria-label="Kind of job">{([["intern", "/jobs/internships/", "Internships"], ["full", "/jobs/full-time/", "Full time"], ["contract", "/jobs/", "Contract"]] as const).map(([id, href, name]) => <Link key={id} href={href + search} aria-current={on === id ? "page" : undefined}>{name}{counts[id] > 0 && <small>{counts[id]}</small>}</Link>)}</nav>
);
