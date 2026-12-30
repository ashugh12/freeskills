import type { Metadata } from "next";
import Link from "@/components/Go";
import { Keys } from "@/components/Keys";
import { checkedLabel } from "@/components/Lesson";
import { PathTop } from "@/components/PathTop";
import { DoneMark, ProjectDone } from "@/components/Progress";
import { modules } from "@/content";
import { Repos } from "@/components/Repos";
import { QuestMap } from "@/components/QuestMap";
import { platforms } from "@/content/platforms";
import { repoGroups } from "@/content/repos";
import { tracks } from "@/content/tracks";
import { site } from "@/lib/site";
import { trackSteps } from "@/lib/steps";

type Props = { params: Promise<{ role: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => tracks.map(({ slug }) => ({ role: slug }));
const find = (slug: string) => tracks.find((t) => t.slug === slug)!;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = find((await params).role);
  return {
    title: t.slug === "everyday-ai" ? "Use AI every day: free course for beginners" : `${t.title} roadmap`,
    description: t.slug === "everyday-ai" ? "A free, short course for beginners: six lessons on using ChatGPT, Claude or Gemini for planning, emails, documents, spreadsheets and research." : `${t.job} A short roadmap: 12 keywords, ${t.lessons.length} lessons, one project and where to find the work.`,
    alternates: { canonical: `${site.url}/roles/${t.slug}/` },
  };
}

export default async function RolePage({ params }: Props) {
  const t = find((await params).role);
  const repos = repoGroups.find((g) => g.id === t.slug)?.repos;
  const others = tracks.filter((x) => x !== t);
  return (
    <div className="role wrap">
      <PathTop crumbs={t.slug === "open-source" ? [["Build", "/build/"]] : [["Learn", "/learn/"]]} title={t.title} lead={t.job} make={t.project.task} time={`${t.lessons.length} lessons, about ${t.slug === "everyday-ai" ? "half an hour" : "an hour"} each. Then one project`} need={(t.needs ?? "Basic Python, and the foundation modules named below.").split(". ")[0].replace(/^You need /, "").replace(/^./, (x) => x.toUpperCase()).replace(/\.$/, "")} start={{ href: "#project", ids: t.lessons.map((l) => l.id), steps: t.lessons.map((l) => ({ id: l.id, href: `/roles/${t.slug}/${l.slug}/` })) }}><a className="button quiet" href="#first">Learn the 12 keywords</a></PathTop>
      <section aria-labelledby="lessons" className="path-lessons"><h2 id="lessons">The lessons, in order</h2><ol>{t.lessons.map((l) => <li key={l.id}><Link href={`/roles/${t.slug}/${l.slug}/`}><DoneMark slug={l.id} /><span><strong>{l.title}</strong><span>{l.outcome}</span></span></Link></li>)}</ol></section>

      <section aria-labelledby="map-title" className="role-map">
        <h2 id="map-title">Your map</h2>
        <QuestMap mapId={t.slug} steps={trackSteps(t)} />
      </section>

      <h2 className="detail-title">Around the lessons</h2>
      <ol className="roadmap">
        <li>
          <h2>Know the basics</h2>
          <p>{t.needs ?? "You need basic Python and these foundation modules. Skip any you already know."}</p>
          {t.basics.length > 0 && <ul className="branches">
            {t.basics.map((slug) => (
              <li key={slug}><Link href={`/learn/${slug}/`}><DoneMark slug={slug} />{modules.find((m) => m.slug === slug)!.title}</Link></li>
            ))}
          </ul>}
        </li>

        <li id="first">
          <h2>Learn the 20%</h2>
          <p>Twelve words to know before anything else.</p>
          <Keys keys={t.keys} />
        </li>

        {repos && <li id="code">
          <h2>Read real code</h2>
          <p>{t.slug === "ai-trainer" ? "Optional unless you want coding projects. " : ""}Each guide explains a real project here, before you open its code.</p>
          <Repos repos={repos} />
        </li>}

        <li id="project">
          <h2>Build the proof</h2>
          <p>{t.project.task}</p>
          <ul className="criteria">{t.project.done.map((d) => <li key={d}>{d}</li>)}</ul>
          <ProjectDone id={`project/${t.slug}`} />
        </li>

        <li id="opportunity">
          <h2>{t.slug === "everyday-ai" ? "Use what you learned" : "Find the opportunity"}</h2>
          {t.slug === "ai-trainer" && (
            <div className="callout">
              <p>We checked the public pages of {platforms.length} platforms: what the work is, how to start, and which countries they accept.</p>
              <Link className="button" href="/jobs/">See roles by field</Link> <Link className="button quiet" href="/platforms/">Compare platforms</Link>
            </div>
          )}
          <div className="opportunity">
            <div>
              <h3>{t.opportunity.labels?.titles ?? "Search for these titles"}</h3>
              <ul>{t.opportunity.titles.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>{t.opportunity.labels?.asks ?? "What employers ask for"}</h3>
              <ul>{t.opportunity.asks.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>{t.opportunity.labels?.waysIn ?? "Ways in"}</h3>
              <ul>{t.opportunity.waysIn.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <p className="listing">
            <b>{t.opportunity.labels?.example ?? "A real listing"}:</b>{" "}
            <a href={t.opportunity.example.url} target="_blank" rel="noopener noreferrer">{t.opportunity.example.title}, {t.opportunity.example.by}</a>. {t.opportunity.example.note}
            <span>{checkedLabel(t.opportunity.example)}.{t.opportunity.labels ? "" : " Listings close quickly, so search for the titles too."}</span>
          </p>
        </li>
      </ol>

      <nav className="others" aria-label="Other roles">
        <h2>Other maps</h2>
        <ul>{others.map((x) => <li key={x.slug}><Link href={`/roles/${x.slug}/`}>{x.title}</Link></li>)}</ul>
      </nav>
    </div>
  );
}
