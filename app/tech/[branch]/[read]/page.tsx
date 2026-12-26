import { TurnTo } from "@/components/Turn";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { ReadBody } from "@/components/ReadBody";
import { libraries } from "@/lib/reads";
import { tile } from "@/lib/branch-tiles";
import { site } from "@/lib/site";

type Props = { params: Promise<{ branch: string; read: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.entries(libraries).flatMap(([branch, l]) => l.reads.map((r) => ({ branch, read: r.slug })));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { branch, read } = await params, it = libraries[branch].reads.find((x) => x.slug === read)!;
  return { title: `${it.title}: ${branch}, explained simply`, description: `${it.hook} ${it.what}`.slice(0, 158), alternates: { canonical: `${site.url}/tech/${branch}/${it.slug}/` } };
}

export default async function ReadPage({ params }: Props) {
  const { branch, read } = await params, { reads, shelf } = libraries[branch], at = reads.findIndex((x) => x.slug === read), r = reads[at], next = reads[at + 1];
  return (
    <article className="read-page wrap">
      <TurnTo next={next ? { href: `/tech/${branch}/${next.slug}/`, label: next.title } : { href: `/tech/${branch}/#build`, label: "Build something" }} />
      <p><Link href={`/tech/${branch}/`}>{tile(branch).name}</Link>, {shelf(r.slug)}</p>
      <h1>{r.title}</h1>
      <p className="lead">{r.hook}</p>
      <ReadBody r={r} />
      <p className="read-next">{next ? <Link className="button" href={`/tech/${branch}/${next.slug}/`}>Next: {next.title}</Link> : <Link className="button" href={`/tech/${branch}/#build`}>Build something</Link>}</p>
    </article>
  );
}
