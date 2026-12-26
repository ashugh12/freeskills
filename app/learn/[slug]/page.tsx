import { TurnTo } from "@/components/Turn";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { Keys } from "@/components/Keys";
import { Lesson } from "@/components/Lesson";
import { DoneMark } from "@/components/Progress";
import { modules, stages } from "@/content";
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
  const previous = modules[m.number - 2];
  const next = modules[m.number];

  return (
    <div className="lesson wrap">
      <TurnTo next={next ? { href: `/learn/${next.slug}/`, label: next.title } : { href: "/project/", label: "The project" }} />
      <aside aria-label="All modules"><ModuleList current={m.slug} /></aside>
      <details className="mobile-list">
        <summary>All modules</summary>
        <ModuleList current={m.slug} />
      </details>

      <article>
        <p className="crumb"><Link href="/foundations/">{m.stage}</Link>, module {m.number} of {modules.length}</p>
        <h1>{m.title}</h1>
        <p className="lead">{m.outcome}</p>
        <p className="muted">About {m.hours} hours with the project. The keywords take a few minutes.</p>

        <Lesson
          id={m.slug}
          codeFile={`${String(m.number).padStart(2, "0")}-${m.slug}.py`}
          body={m}
          first={<Keys keys={m.keys} />}
          figure={m.slug}
          siblings={modules.map((x) => x.slug)}
          next={next ? { href: `/learn/${next.slug}/`, label: next.title } : { href: "/project/", label: "the foundation project" }}
        />
        {previous && <p className="previous"><Link href={`/learn/${previous.slug}/`}>Back to {previous.title}</Link></p>}
      </article>
    </div>
  );
}
