import type { Metadata } from "next";
import { modules } from "@/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who makes FreeSkills, how sources are chosen and how to report a mistake.",
};

export default function About() {
  const links = modules.flatMap((m) => [...(m.watch ? [m.watch] : []), ...m.read]);
  const checked = links.filter((l) => l.checked).length;
  return (
    <div className="page wrap">
      <h1>About FreeSkills</h1>
      <p className="lead">There is plenty of free AI material. The hard part is knowing what to learn next and whether you have learned it.</p>
      <p>FreeSkills covers one path and tries to cover it properly. It is made by Ashutosh and is <a href={site.repo}>open source on GitHub</a>.</p>

      <h2>How sources are chosen</h2>
      <ul>
        <li>Official docs, original papers and university material come first.</li>
        <li>A module gets one main video and at most two readings. More choice is not more help.</li>
        <li>No one can pay to be listed, and there are no affiliate links.</li>
        <li>If part of a resource may cost money, the module says so.</li>
      </ul>

      <h2>What has been checked</h2>
      <p>{checked} of {links.length} linked pages show the date they were last checked. The rest, mostly YouTube videos, say &quot;Not checked recently&quot;. Every Python sample has been run.</p>
      <p>The lessons were drafted with AI help. If something is wrong, please <a href={`${site.repo}/issues/new`}>report it</a> and say which module it is in.</p>

      <h2>Your data</h2>
      <p>There are no accounts. Finished modules are saved only in this browser, so clearing its data clears your progress.</p>
    </div>
  );
}
