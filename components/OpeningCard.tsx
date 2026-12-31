import type { Opening } from "@/content/openings";

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
/** One opening. The whole card opens the job on the company's own board. */
export const OpeningCard = ({ j, h: H = "h4", onOpen }: { j: Opening; h?: "h2" | "h4"; onOpen?: () => void }) => (
  <li>
    <span className="logo-plate" aria-hidden="true"><b>{j.company[0].toUpperCase()}</b></span>
    <div><H><a onClick={onOpen} href={j.url} target="_blank" rel="noopener noreferrer" data-count="jobs/open">{j.title}<span className="sr-only"> (opens in a new tab)</span></a></H><p>{j.company}</p><p className="job-needs">{j.place || "Place not named"}{j.more > 0 && ` and ${j.more} more`}</p></div>
    <p className="job-pay">{j.pay ? <b className="job-range">{j.pay}</b> : j.posted && <>Posted{" "}<b className="job-range">{day(j.posted)}</b></>}</p>
  </li>
);
