import Link from "@/components/Go";

/** Under a job that somebody has just opened. They are away on another site, and find this when they come back. */
export const JobNext = ({ href, name }: { href: string; name: string }) => <li className="job-next" role="status"><p>It opened in a new tab. Learn {name} here.</p><Link className="button" href={href}>Practise for this job</Link></li>;
