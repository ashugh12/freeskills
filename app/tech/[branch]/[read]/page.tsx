import type { Metadata } from "next";
import Link from "@/components/Go";
import { ReadBody } from "@/components/ReadBody";
import { reads, shelf } from "@/lib/reads";
import { site } from "@/lib/site";

type Props = { params: Promise<{ branch: string; read: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => reads.map((r) => ({ branch: "frontend", read: r.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { read } = await params, it = reads.find((x) => x.slug === read)!;
  return { title: `${it.title}: frontend, explained simply`, description: `${it.hook} ${it.what}`.slice(0, 158), alternates: { canonical: `${site.url}/tech/frontend/${it.slug}/` } };
}

export default async function ReadPage({ params }: Props) {
  const { read } = await params, at = reads.findIndex((x) => x.slug === read), r = reads[at], next = reads[at + 1];
  return (
    <article className="read-page wrap">
      <p><Link href="/tech/frontend/">Frontend engineer</Link>, {shelf(r.slug)}</p>
      <h1>{r.title}</h1>
      <p className="lead">{r.hook}</p>
      <ReadBody r={r} />
      <p className="read-next">{next ? <Link className="button" href={`/tech/frontend/${next.slug}/`}>Next: {next.title}</Link> : <Link className="button" href="/tech/frontend/#build">Build something</Link>}</p>
    </article>
  );
}
