import type { Metadata } from "next";
import Link from "@/components/Go";
import { ReadBody } from "@/components/ReadBody";
import { SubjectPage } from "@/components/SubjectPage";
import { TurnTo } from "@/components/Turn";
import { packs, reads } from "@/content/people/humanities";
import { subject, subjects } from "@/content/people/subjects";
import { site } from "@/lib/site";

type Props = { params: Promise<{ read: string }> };
const home = "/fields/humanities/";
export const dynamicParams = false;
export const generateStaticParams = () => [...subjects.map((s) => s.id), ...reads.map((r) => r.slug)].map((read) => ({ read }));
const find = (slug: string) => { const at = reads.findIndex((x) => x.slug === slug); return { r: reads[at], next: reads[at + 1], pack: packs.find((p) => p.reads.includes(reads[at]))! }; };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { read } = await params, s = subject(read);
  if (s) return { title: `${s.name} with AI: a free path from the first word to paid work`, description: `${s.lead} Keywords, free courses in order, lessons with prompts, a first project and real roles.`.slice(0, 200), alternates: { canonical: `${site.url}${home}${s.id}/` } };
  const { r, pack } = find(read);
  return { title: `${r.title}: ${pack.name.toLowerCase()} with AI`, description: `${r.hook} ${r.what}`.slice(0, 158), alternates: { canonical: `${site.url}${home}${r.slug}/` } };
}

export default async function HumanitiesRead({ params }: Props) {
  const { read } = await params, s = subject(read);
  if (s) return <SubjectPage s={s} />;
  const { r, next, pack } = find(read);
  return (
    <article className="read-page wrap">
      <TurnTo next={next ? { href: `${home}${next.slug}/`, label: next.title } : { href: `${home}#map`, label: "Get paid to test AI" }} />
      <p><Link href={pack.id === "fluent" ? `${home}#fluent` : `${home}${pack.id}/#ideas`}>{pack.name}</Link></p>
      <h1>{r.title}</h1>
      <p className="lead">{r.hook}</p>
      <ReadBody r={r} />
      <p className="read-next">{next ? <Link className="button" href={`${home}${next.slug}/`}>Next: {next.title}</Link> : <Link className="button" href={`${home}#map`}>Get paid to test AI</Link>}</p>
    </article>
  );
}
