import { TurnTo } from "@/components/Turn";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { Answer } from "@/components/Answer";
import { Code } from "@/components/Code";
import { formatDate } from "@/components/Lesson";
import { DoneMark, Finish } from "@/components/Progress";
import { Rich } from "@/components/Rich";
import { repoGuides } from "@/content/repo-guides";
import { firstUrl, repoGroups, reposChecked, repoUrl } from "@/content/repos";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const all = repoGroups.flatMap((group) => group.repos.map((repo) => ({ group, repo, guide: repoGuides[repo.repo] })));

export const dynamicParams = false;
export const generateStaticParams = () => all.map(({ guide }) => ({ slug: guide.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { guide } = all.find((x) => x.guide.slug === slug)!;
  return { title: `${guide.name} explained`, description: guide.why, alternates: { canonical: `${site.url}/repos/${slug}/` } };
}

export default async function RepoGuidePage({ params }: Props) {
  const { slug } = await params;
  const index = all.findIndex((x) => x.guide.slug === slug);
  const { group, repo, guide } = all[index];
  const next = all[index + 1];
  const file = path.join(process.cwd(), "content/code/repos", `${slug}.py`);
  const code = existsSync(file) ? readFileSync(file, "utf8").trim() : null;
  const list = repoGroups.map((g) => (
    <div key={g.id}>
      <p>{g.title}</p>
      <ul>{g.repos.map((r) => {
        const s = repoGuides[r.repo];
        return <li key={s.slug}><Link href={`/repos/${s.slug}/`} aria-current={s.slug === slug ? "page" : undefined}><DoneMark slug={`repo/${s.slug}`} />{s.name}</Link></li>;
      })}</ul>
    </div>
  ));
  return (
    <div className="lesson wrap">
      <TurnTo next={next ? { href: `/repos/${next.guide.slug}/`, label: next.guide.name } : { href: "/repos/", label: "All repos" }} />
      <aside aria-label="All repo guides">{list}</aside>
      <details className="mobile-list"><summary>All repo guides</summary>{list}</details>
      <article>
        <p className="crumb"><Link href="/repos/">Repos</Link>, {group.title}</p>
        <h1>{guide.name}</h1>
        <p className="lead">{repo.what}</p>

        <section aria-labelledby="why">
          <h2 id="why">Why it is worth your time</h2>
          <p>{guide.why}</p>
        </section>

        <section aria-labelledby="map">
          <h2 id="map">What is inside</h2>
          <dl className="file-map">{guide.map.map(([p, what]) => <div key={p}><dt>{p}</dt><dd>{what}</dd></div>)}</dl>
          <p className="fine">These are the parts that matter first. The repository has more.</p>
        </section>

        <section aria-labelledby="ideas">
          <h2 id="ideas">The ideas to take away</h2>
          <ol className="pieces">{guide.ideas.map((x) => <li key={x.title}><h3>{x.title}</h3><p><Rich text={x.text} /></p></li>)}</ol>
        </section>

        {code && (
          <section aria-labelledby="mini">
            <h2 id="mini">The main idea in a few lines</h2>
            <p>We wrote this small version to show the idea. It is not code from the repository.</p>
            <Code code={code} />
          </section>
        )}

        <section aria-labelledby="question">
          <h2 id="question">Check that you got it</h2>
          <Answer key={slug} id={`repo-${slug}`} question={repo.find} answer={guide.answer} />
        </section>

        <section aria-labelledby="try-it">
          <h2 id="try-it">Try it</h2>
          <p>{guide.tryIt}</p>
        </section>

        <section aria-labelledby="original">
          <h2 id="original">Ready for the real thing?</h2>
          <p>Now open <a href={firstUrl(repo)} target="_blank" rel="noopener noreferrer">{repo.first}<span className="sr-only"> (opens in a new tab)</span></a> in <a href={repoUrl(repo)} target="_blank" rel="noopener noreferrer">{repo.repo}<span className="sr-only"> (opens in a new tab)</span></a>. You will recognise what you see.</p>
          {repo.note && <p>{repo.note}</p>}
          <p className="fine">Licence: {repo.licence}. We read this repository on {formatDate(reposChecked)}. It may have changed since.</p>
        </section>

        <Finish id={`repo/${slug}`} kind="read" siblings={all.map((x) => `repo/${x.guide.slug}`)} next={next ? { href: `/repos/${next.guide.slug}/`, label: next.guide.name } : { href: "/repos/", label: "the full list" }} />
      </article>
    </div>
  );
}
