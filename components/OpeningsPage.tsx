import { JobTypes } from "@/components/JobTypes";
import { formatDate } from "@/components/Lesson";
import { OpeningBoard } from "@/components/OpeningBoard";
import { Trail } from "@/lib/seo";
import { fields } from "@/content/fields";
import { fullTime, interns, openingsRead } from "@/content/openings";
import { areas } from "@/content/skills";
import { tile } from "@/lib/branch-tiles";

export function OpeningsPage({ type }: { type: "full" | "intern" }) {
  const list = type === "full" ? fullTime : interns, used = new Set(list.flatMap((j) => j.skills));
  return (
    <div className="jobs-page wrap">
      <Trail to={[["Jobs", "/jobs/"], type === "full" ? ["Full time", "/jobs/full-time/"] : ["Internships", "/jobs/internships/"]]} />
      <h1>Jobs</h1>
      <JobTypes on={type} />
      <p className="disclosure"><b>{type === "full" ? "Full-time roles without senior in the title." : "Internships, co-ops and trainee places."}</b> Every card opens the job on the company&apos;s own board. {openingsRead ? `Read on ${formatDate(openingsRead)}, so some may be closed already.` : "The list is filled in when the site is published."} We are not connected to these companies.</p>
      <OpeningBoard jobs={list} word={type === "full" ? "jobs" : "internship"} fields={fields.map(({ id, name }) => ({ id, name }))} skills={areas.flatMap((a) => a.items).filter((x) => used.has(x)).map((id) => ({ id, name: tile(id).name }))} />
      <p className="fine board-end">We read public job boards of about 150 companies and show a few roles from each, never all of them. {type === "full" && "Some boards do not say if a role is full time. We leave out titles that say contract, temporary or part time. "}No company pays to be here.</p>
    </div>
  );
}
