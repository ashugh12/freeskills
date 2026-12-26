import type { Metadata } from "next";
import Link from "@/components/Go";
import { ReadBody } from "@/components/ReadBody";
import { TurnTo } from "@/components/Turn";
import { packs, reads } from "@/content/people/humanities";
import { site } from "@/lib/site";

type Props = { params: Promise<{ read: string }> };
const home = "/fields/humanities/";
export const dynamicParams = false;
export const generateStaticParams = () => reads.map((r) => ({ read: r.slug }));
const find = (slug: string) => { const at = reads.findIndex((x) => x.slug === slug); return { r: reads[at], next: reads[at + 1], pack: packs.find((p) => p.reads.includes(reads[at]))! }; };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { r, pack } = find((await params).read);
  return { title: `${r.title}: ${pack.name.toLowerCase()} with AI`, description: `${r.hook} ${r.what}`.slice(0, 158), alternates: { canonical: `${site.url}${home}${r.slug}/` } };
}

export default async function HumanitiesRead({ params }: Props) {
  const { r, next, pack } = find((await params).read);
  return (
    <article className="read-page wrap">
      <TurnTo next={next ? { href: `${home}${next.slug}/`, label: next.title } : { href: `${home}#map`, label: "Get paid to test AI" }} />
      <p><Link href={`${home}#${pack.id}`}>{pack.name}</Link></p>
      <h1>{r.title}</h1>
      <p className="lead">{r.hook}</p>
      <ReadBody r={r} />
      <p className="read-next">{next ? <Link className="button" href={`${home}${next.slug}/`}>Next: {next.title}</Link> : <Link className="button" href={`${home}#map`}>Get paid to test AI</Link>}</p>
    </article>
  );
}
