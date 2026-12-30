import "@/app/styles/skill.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { ReadBody } from "@/components/ReadBody";
import { pickOf, pickReads, picks } from "@/content/picks";
import { fitTitle, short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ pick: string; read: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => picks.flatMap((p) => pickReads(p).map((r) => ({ pick: p.id, read: r.slug })));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pick, read } = await params, p = pickOf(pick)!, r = pickReads(p).find((x) => x.slug === read)!;
  return { title: { absolute: fitTitle(r.title, p.short) }, description: short(`${r.hook} ${r.what}`), ...shareCard(`pick-${p.id}`), alternates: { canonical: `${site.url}/picks/${p.id}/${r.slug}/` } };
}

export default async function PickRead({ params }: Props) {
  const { pick, read } = await params, p = pickOf(pick)!, reads = pickReads(p), at = reads.findIndex((x) => x.slug === read), r = reads[at], next = reads[at + 1], stage = p.stages.find((s) => s.reads.includes(r))!;
  return (
    <article className="read-page wrap">
      <Trail to={[["Learn", "/learn/"], [p.name, `/picks/${p.id}/`], [r.title, `/picks/${p.id}/${r.slug}/`]]} />
      <p><Link href={`/picks/${p.id}/`}>{p.name}</Link>, {stage.name}</p>
      <h1>{r.title}</h1>
      <p className="lead">{r.hook}</p>
      <ReadBody r={r} page />
      <p className="read-next">{next ? <Link className="button" href={`/picks/${p.id}/${next.slug}/`}>Next: {next.title}</Link> : <Link className="button" href={`/picks/${p.id}/#make`}>Do the project</Link>}</p>
    </article>
  );
}
