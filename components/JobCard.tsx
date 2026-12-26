import { CompanyLogo } from "@/components/CompanyLogo";
import type { Job } from "@/content/jobs";
import { platforms } from "@/content/platforms";

/** One paid role. The whole card opens the platform. */
export function JobCard({ j }: { j: Job }) {
  const p = platforms.find((x) => x.id === j.platform)!;
  return (
    <li>
      <CompanyLogo id={p.id} name={p.name} />
      <div><h4><a href={p.referral ?? p.url} target="_blank" rel={p.referral ? "sponsored noopener noreferrer" : "noopener noreferrer"}>{j.title}<span className="sr-only"> (opens {p.name} in a new tab)</span></a></h4><p>{p.name}{p.referral && <span>, referral link</span>}</p>{j.needs && <p className="job-needs">{j.needs}</p>}</div>
      <p className="job-pay"><b>{j.pay}</b> an hour</p>
    </li>
  );
}
