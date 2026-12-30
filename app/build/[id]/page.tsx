import type { Metadata } from "next";
import Link from "@/components/Go";
import { BuildSteps } from "@/components/BuildSteps";
import { builds } from "@/content/build";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => builds.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params, b = builds.find((x) => x.id === id)!;
  return { title: b.name, description: b.line, ...shareCard(`build-${b.id}`), alternates: { canonical: `${site.url}/build/${b.id}/` } };
}

export default async function BuildPage({ params }: Props) {
  const { id } = await params, b = builds.find((x) => x.id === id)!;
  return (
    <div className="build-page wrap">
      <Trail to={[["Build", "/build/"], [b.name, `/build/${b.id}/`]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link></nav>
      <header>
        <h1>{b.name}</h1>
        <p className="lead">{b.line}</p>
        <dl className="path-facts"><div><dt>You make</dt><dd>{b.makes}</dd></div><div><dt>Time</dt><dd>{b.time}</dd></div><div><dt>You need</dt><dd>{b.needs}</dd></div></dl>
      </header>
      <BuildSteps id={b.id} parts={b.parts} />
      <section className="build-end" aria-labelledby="finished">
        <h2 id="finished">{b.finished.title}</h2><p>{b.finished.note}</p>
        <dl>{b.finished.rows.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
      </section>
      <section aria-labelledby="ready"><h2 id="ready">It is finished when</h2><ul className="build-ready">{b.accept.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section aria-labelledby="next"><h2 id="next">After this</h2><ul className="build-next">{b.next.map((n) => <li key={n.href}><Link href={n.href}><strong>{n.name}</strong><span>{n.line}</span></Link></li>)}</ul></section>
    </div>
  );
}
