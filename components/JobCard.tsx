"use client";
import { useSay } from "@/lib/say";
import { CompanyLogo } from "@/components/CompanyLogo";
import type { Job } from "@/content/jobs";
import { platforms, roleLink } from "@/content/platforms";

/** One paid role. The whole card opens the platform. */
export function JobCard({ j, h: H = "h4", onOpen }: { j: Job; h?: "h2" | "h4"; onOpen?: () => void }) {
  const say = useSay();
  const p = platforms.find((x) => x.id === j.platform)!;
  return (
    <li>
      <CompanyLogo id={p.id} name={p.name} />
      <div><H><a onClick={onOpen} href={roleLink(p.id, j.list)} target="_blank" rel={p.referral ? "sponsored noopener noreferrer" : "noopener noreferrer"}>{j.title}<span className="sr-only">{say(" (opens {name} in a new tab)", { name: p.name })}</span></a></H><p>{p.name}{p.referral && <span>{say(", referral link")}</span>}</p>{j.needs && <p className="job-needs">{say(j.needs)}</p>}</div>
      <p className="job-pay"><b>{j.pay}</b> {" "}{say("an hour")}</p>
    </li>
  );
}
