import { existsSync } from "node:fs";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { modules } from "@/content";
import { tracks } from "@/content/tracks";
import { BigMark } from "@/components/BigMark";
import { Plate } from "@/components/Plate";
import { Buddies } from "@/components/Buddies";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who makes FreeSkills, how sources are chosen and how to report a mistake.",
  alternates: { canonical: `${site.url}/about/` },
};

export default function About() {
  const all = [...modules.flatMap((m) => [...(m.watch ? [m.watch] : []), ...m.read]), ...tracks.flatMap((t) => [t.opportunity.example, ...t.lessons.flatMap((l) => l.read)])];
  const links = [...new Map(all.map((l) => [l.url, l])).values()];
  const checked = links.filter((l) => l.checked).length;
  const more: [string, React.ReactNode][] = [
    ["How do you choose sources?", <ul key="a"><li>Official docs, original papers and university material come first.</li><li>A lesson gets at most one main video and at most two readings. More choice is not more help.</li><li>No one can pay to be listed, or to be placed higher. Learning sources never use referral links.</li><li>If part of a resource may cost money, the page says so.</li></ul>],
    ["Where do the skills by other people come from?", <p key="s">From open source projects. We pin the version we checked and scan it with skill-safety-lint, a free tool made by the same person as FreeSkills. The <Link href="/ai-skills/">skill library</Link> says what that scan can and cannot tell you.</p>],
    ["What are the referral links?", <p key="b">Job cards and the <Link href="/platforms/">platforms page</Link> may use referral links. Begun, Mercor and micro1 may pay me if you create an account with my link and are hired. You pay nothing, and each of those links is labelled. Platforms are listed in alphabetical order, whether they pay or not, and their problems are listed too.</p>],
    ["Do you work with these companies?", <p key="c">No. The names and logos are examples of companies that pay for skills like these. FreeSkills is not connected to them, and they do not endorse it.</p>],
    ["Will I get a job?", <p key="d">Nobody can promise that. Titles and requirements come from real job listings. They show what some employers ask for, and some of these roles ask for years of experience.</p>],
    ["What has been checked?", <div key="e"><p>In our lessons, {checked} of {links.length} linked pages show the date they were last checked. The rest, mostly YouTube videos, say &quot;Not checked recently&quot;. Every Python sample has been run.</p><p>The lessons were drafted with AI help. If something is wrong, press Report a problem at the bottom of that page. It takes one tap and no account.</p></div>],
    ["What do you know about me?", <p key="f">Not who you are. There are no accounts and no cookies. Your progress is saved only in this browser, so clearing its data clears your progress. We count visits with <a href="https://www.goatcounter.com/">GoatCounter</a>: which page was opened, the country, the kind of browser and screen, the site you came from, and presses on a referral link, a copied command, a reported problem or a finished step. It does not follow you to other sites.</p>],
  ];
  const x = `https://x.com/${site.maker.x}`, photo = existsSync("public/maker.webp");
  return (
    <div className="about wrap">
      <div className="you-stage about-stage"><Buddies solid="h1" cast={[{ look: "mascot", at: 0.12, size: 54, color: 0xa89de0 }, { look: "mascot", at: 0.88, size: 44, color: 0xd9d2f4 }, { look: "box", at: 0.4, size: 20, color: 0x17171b }, { look: "ball", at: 0.6, size: 18, color: 0xffffff }]} /><div><h1>Skills should be free</h1></div></div>
      <div className="about-say">
        <p>Good lessons are already out there. The hard part is knowing <Plate icon="path" end=".">what comes next</Plate></p>
        <p>So we pick <Plate icon="frontend" end=",">one skill</Plate> teach its <Plate icon="advice" end=",">keywords</Plate> and put the best <Plate icon="certificate">free lessons</Plate> in order.</p>
        <p>Then you <Plate icon="hackathon">build</Plate> something, share it as <Plate icon="repo" end=",">open source</Plate> and see where the <Plate icon="role">work</Plate> is.</p>
        <p><Plate icon="trust" tone="ink">No login. No fees. Ever.</Plate></p>
      </div>
      <section className="maker" aria-labelledby="maker">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: site.maker.name, url: `${site.url}/about/`, sameAs: [x, site.maker.linkedin, "https://github.com/ashugh12"] }) }} />
        {photo && <img src={`${site.basePath}/maker.webp`} width="132" height="132" alt={site.maker.name} />}
        <div>
          <h2 id="maker">Made by {site.maker.name}</h2>
          <p>I do not write new courses. I put the best free ones in one place, in order, and I keep it free.</p>
          <ul className="titles"><li><a href={x} target="_blank" rel="me noopener noreferrer">X<span className="sr-only"> (opens in a new tab)</span></a></li><li><a href={site.maker.linkedin} target="_blank" rel="me noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li><li><a href={site.repo} target="_blank" rel="noopener noreferrer">Code on GitHub<span className="sr-only"> (opens in a new tab)</span></a></li></ul>
        </div>
      </section>
      <div className="about-mark"><BigMark /></div>
      <section className="about-more" aria-labelledby="about-more">
        <h2 id="about-more">The honest part</h2>
        {more.map(([q, a]) => <details key={q} name="about"><summary>{q}</summary>{a}</details>)}
      </section>
    </div>
  );
}
