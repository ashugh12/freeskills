import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { Answer } from "@/components/Answer";
import { Code } from "@/components/Code";
import { NextStep } from "@/components/NextStep";
import { formatDate } from "@/components/Lesson";
import { DoneMark, Finish } from "@/components/Progress";
import { Rich } from "@/components/Rich";
import { repoGuides } from "@/content/repo-guides";
import { firstUrl, repoGroups, reposChecked, repoUrl } from "@/content/repos";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const all = repoGroups.flatMap((group) => group.repos.map((repo) => ({ group, repo, guide: repoGuides[repo.repo] })));

/** The path that teaches what a repository is about. Many people arrive here from a shared link and know nothing else on this site. */
const ai = { href: "/tech/ai/", name: "Learn AI and machine learning, step by step" }, ways: Record<string, { href: string; name: string }> = {
  foundations: ai, "huggingface/agents-course": { href: "/tech/agentic-engineer/", name: "Become an agentic engineer, five words first" },
  "ai-trainer": { href: "/picks/ai-training/", name: "Learn AI training work, step by step" }, "rl-environment-engineer": { href: "/tech/rl-engineer/", name: "Become an RL environment engineer, five words first" },
  "eval-engineer": { href: "/tech/eval-engineer/", name: "Become an eval engineer, five words first" }, "benchmark-engineer": { href: "/roles/benchmark-engineer/", name: "Learn to build benchmarks, step by step" },
  "agent-harness-engineer": { href: "/tech/harness-engineer/", name: "Learn to build agent harnesses, five words first" }, "open-source": { href: "/roles/open-source/", name: "Make your first open source contribution" },
};

/** Google shows about 155 letters. Whole sentences that fit, never a cut one. */
const brief = (t: string) => { let out = ""; for (const x of t.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [t]) { if (out && (out + x).length > 158) break; out += x; } return out.trim(); };

export const dynamicParams = false;
export const generateStaticParams = () => all.map(({ guide }) => ({ slug: guide.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { guide } = all.find((x) => x.guide.slug === slug)!;
  return { title: `${guide.name} explained`, description: brief(guide.why), alternates: { canonical: `${site.url}/repos/${slug}/` } };
}

export default async function RepoGuidePage({ params }: Props) {
  const { slug } = await params;
  const index = all.findIndex((x) => x.guide.slug === slug);
  const { group, repo, guide } = all[index];
  const next = all[index + 1], way = ways[repo.repo] ?? ways[group.id];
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
      <aside aria-label="All repo guides">{list}</aside>
      <details className="mobile-list"><summary>All repo guides</summary>{list}</details>
      <article>
        <nav className="crumbs lesson-crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/repos/">Repos</Link><span>{group.title}</span></nav>
        <h1>{guide.name}</h1>
        <p className="lead">{repo.what}</p>

        <section aria-labelledby="why">
          <h2 id="why">Why it is worth your time</h2>
          <p>{guide.why}</p>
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

        <section aria-labelledby="open-first" className="repo-first">
          <h2 id="open-first">Now read the real code</h2>
          <p>Open this file first.</p>
          <p><a className="button" href={firstUrl(repo)} target="_blank" rel="noopener noreferrer">{repo.first}<span className="sr-only"> on GitHub (opens in a new tab)</span></a></p>
          <h3>Then read in this order</h3>
          <ol>{guide.map.map(([p, what]) => <li key={p}><code>{p}</code><span>{what}</span></li>)}</ol>
          <h3>One small exercise</h3>
          <p>{guide.tryIt}</p>
          <p className="fine">Source: <a href={repoUrl(repo)} target="_blank" rel="noopener noreferrer">{repo.repo}<span className="sr-only"> (opens in a new tab)</span></a>. Licence: {repo.licence}. We read it on {formatDate(reposChecked)}. {repo.note}</p>
        </section>

        <section aria-labelledby="question">
          <h2 id="question">Check that you got it</h2>
          <Answer key={slug} id={`repo-${slug}`} question={repo.find} answer={guide.answer} />
        </section>

        <Finish id={`repo/${slug}`} kind="read" siblings={all.map((x) => `repo/${x.guide.slug}`)} next={next ? { href: `/repos/${next.guide.slug}/`, label: next.guide.name } : { href: "/repos/", label: "the full list" }} />
        <NextStep href={way.href} line="Want to learn this properly?" name={way.name} count={`repo/${slug}/path`} />
      </article>
    </div>
  );
}
