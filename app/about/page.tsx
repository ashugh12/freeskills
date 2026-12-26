import type { Metadata } from "next";
import Link from "@/components/Go";
import { modules } from "@/content";
import { tracks } from "@/content/tracks";
import { BigMark } from "@/components/BigMark";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who makes FreeSkills, how sources are chosen and how to report a mistake.",
};

export default function About() {
  const all = [...modules.flatMap((m) => [...(m.watch ? [m.watch] : []), ...m.read]), ...tracks.flatMap((t) => [t.opportunity.example, ...t.lessons.flatMap((l) => l.read)])];
  const links = [...new Map(all.map((l) => [l.url, l])).values()];
  const checked = links.filter((l) => l.checked).length;
  return (
    <div className="page wrap">
      <h1>About FreeSkills</h1>
      <p className="lead">There is plenty of free material. The hard part is knowing what matters, what to learn next and where it can take you.</p>
      <p>FreeSkills starts with your field: tech, business, humanities, law or medicine. It teaches the 20% that matters first, then the depth, and shows where the work is. A skill does not guarantee a job, so we say what each role asks for. It is made by Ashutosh and is <a href={site.repo}>open source on GitHub</a>.</p>

      <div className="about-mark"><BigMark /></div>

      <h2>How sources are chosen</h2>
      <ul>
        <li>Official docs, original papers and university material come first.</li>
        <li>A lesson gets at most one main video and at most two readings. More choice is not more help.</li>
        <li>No one can pay to be listed, or to be placed higher. Learning sources never use referral links.</li>
        <li>If part of a resource may cost money, the module says so.</li>
      </ul>

      <h2>Company names</h2>
      <p>The names on the front page are examples of programmes and companies that pay for skills like these. FreeSkills is not connected to them, and they do not endorse it.</p>

      <h2>Referral links</h2>
      <p>The <Link href="/platforms/">platforms page</Link> may use referral links. Some platforms pay the person who referred you, and each of those links is labelled. Platforms are listed in alphabetical order, whether they pay or not, and their problems are listed too.</p>

      <h2>About the job information</h2>
      <p>Titles and requirements come from reading real job listings, and each role links to one. They show what some employers ask for. They are not a promise of a job, and some of these roles ask for years of experience.</p>

      <h2>What has been checked</h2>
      <p>{checked} of {links.length} linked pages show the date they were last checked. The rest, mostly YouTube videos, say &quot;Not checked recently&quot;. Every Python sample has been run.</p>
      <p>The lessons were drafted with AI help. If something is wrong, please <a href={`${site.repo}/issues/new`}>report it</a> and say which module it is in.</p>

      <h2>Your data</h2>
      <p>There are no accounts. Finished modules are saved only in this browser, so clearing its data clears your progress.</p>
    </div>
  );
}
