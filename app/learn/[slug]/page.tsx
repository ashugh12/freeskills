import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { Code } from "@/components/Code";
import { Figure } from "@/components/Figures";
import { DoneMark, Finish } from "@/components/Progress";
import { Quiz } from "@/components/Quiz";
import { modules, stages } from "@/content";
import type { Link as Source } from "@/content/types";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => modules.map(({ slug }) => ({ slug }));
const find = (slug: string) => modules.find((m) => m.slug === slug)!;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = find((await params).slug);
  return {
    title: m.title,
    description: m.outcome,
    alternates: { canonical: `${site.url}/learn/${m.slug}/` },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Resource({ item, kind }: { item: Source & { why: string }; kind: string }) {
  return (
    <li>
      <span className="kind">{kind}</span>
      <div>
        <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}<span className="sr-only"> (opens in a new tab)</span></a>
        <p className="by">{item.by}</p>
        <p>{item.why}</p>
        <p className="by">{item.checked ? `Page checked ${formatDate(item.checked)}` : "Not checked recently"}</p>
      </div>
    </li>
  );
}

function ModuleList({ current }: { current: string }) {
  return (
    <>
        {stages.map((stage) => (
          <div key={stage.id}>
            <p>{stage.title}</p>
            <ul>
              {stage.modules.map((x) => (
                <li key={x.slug}>
                  <Link href={`/learn/${x.slug}/`} aria-current={x.slug === current ? "page" : undefined}>
                    <DoneMark slug={x.slug} />{x.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </>
  );
}

export default async function ModulePage({ params }: Props) {
  const m = find((await params).slug);
  const file = `${String(m.number).padStart(2, "0")}-${m.slug}.py`;
  const code = readFileSync(path.join(process.cwd(), "content/code", file), "utf8").trim();
  const previous = modules[m.number - 2];
  const next = modules[m.number];
  const minutes = Math.max(1, Math.round([...m.lesson, m.mistake].join(" ").split(/\s+/).length / 200));

  return (
    <div className="lesson wrap">
      <aside aria-label="All modules"><ModuleList current={m.slug} /></aside>
      <details className="mobile-list">
        <summary>All modules</summary>
        <ModuleList current={m.slug} />
      </details>

      <article>
        <p className="crumb"><Link href="/#syllabus">{m.stage}</Link>, module {m.number} of {modules.length}</p>
        <h1>{m.title}</h1>
        <p className="lead">{m.outcome}</p>
        <p className="muted">About {m.hours} hours with the project. The lesson takes {minutes} {minutes === 1 ? "minute" : "minutes"} to read.</p>

        <section aria-labelledby="understand">
          <h2 id="understand">Understand</h2>
          {m.lesson.map((p) => <p key={p}>{p}</p>)}
          <Figure slug={m.slug} />
          <p className="mistake"><b>Common mistake.</b> {m.mistake}</p>
        </section>

        <section aria-labelledby="run">
          <h2 id="run">Run</h2>
          <Code code={code} />
          <p className="fine">All samples share one <a href={`${site.repo}/blob/main/requirements.txt`}>list of packages to install</a>.</p>
        </section>

        <section aria-labelledby="study">
          <h2 id="study">Study</h2>
          <ul className="resources">
            {m.watch && <Resource item={m.watch} kind="Watch" />}
            {m.read.map((r) => <Resource key={r.url} item={r} kind="Read" />)}
          </ul>
        </section>

        <section aria-labelledby="build">
          <h2 id="build">Build</h2>
          <p>{m.build.task}</p>
          <p>You are finished when:</p>
          <ul className="criteria">{m.build.done.map((d) => <li key={d}>{d}</li>)}</ul>
        </section>

        <section aria-labelledby="check">
          <h2 id="check">Check</h2>
          <Quiz key={m.slug} questions={m.quiz} />
        </section>

        <Finish
          slug={m.slug}
          total={modules.length}
          next={next ? { href: `/learn/${next.slug}/`, label: next.title } : { href: "/project/", label: "the final project" }}
        />
        {previous && <p className="previous"><Link href={`/learn/${previous.slug}/`}>Back to {previous.title}</Link></p>}
      </article>
    </div>
  );
}
