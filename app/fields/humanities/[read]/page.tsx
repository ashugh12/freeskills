import "@/app/styles/skill.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { ReadBody } from "@/components/ReadBody";
import { QuickSubject } from "@/components/Quick";
import { SubjectPage } from "@/components/SubjectPage";
import { packs, reads } from "@/content/people/humanities";
import { subject, subjects } from "@/content/people/subjects";
import { shareCard } from "@/lib/share";
import { fitTitle, plain, short, Trail } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ read: string }> };
const home = "/fields/humanities/";
export const dynamicParams = false;
export const generateStaticParams = () => [...subjects.map((s) => s.id), ...reads.map((r) => r.slug)].map((read) => ({ read }));
const find = (slug: string) => { const at = reads.findIndex((x) => x.slug === slug); return { r: reads[at], next: reads[at + 1], pack: packs.find((p) => p.reads.includes(reads[at]))! }; };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { read } = await params, s = subject(read);
  if (s) return { title: `Learn ${plain(s.name)} free, with AI`, description: short(`${s.lead} Keywords, free courses in order, lessons and real roles.`), ...shareCard(`hu-${s.id}`), alternates: { canonical: `${site.url}${home}${s.id}/` } };
  const { r, pack } = find(read);
  return { title: { absolute: fitTitle(r.title, pack.name) }, description: short(`${r.hook} ${r.what}`), ...shareCard(pack.id === "fluent" ? "field-humanities" : `hu-${pack.id}`), alternates: { canonical: `${site.url}${home}${r.slug}/` } };
}

export default async function HumanitiesRead({ params }: Props) {
  const { read } = await params, s = subject(read);
  if (s) return <><Trail to={[["Humanities", home], [s.name, `${home}${s.id}/`]]} /><SubjectPage s={s} /><div className="wrap"><QuickSubject s={s} /></div></>;
  const { r, next, pack } = find(read);
  return (
    <article className="read-page wrap">
      <Trail to={[["Humanities", home], ...(pack.id === "fluent" ? [] : [[pack.name, `${home}${pack.id}/`] as [string, string]]), [r.title, `${home}${r.slug}/`]]} />
      <p><Link href={pack.id === "fluent" ? `${home}#fluent` : `${home}${pack.id}/#ideas`}>{pack.name}</Link></p>
      <h1>{r.title}</h1>
      <p className="lead">{r.hook}</p>
      <ReadBody r={r} page />
      <p className="read-next">{next ? <Link className="button" href={`${home}${next.slug}/`}>Next: {next.title}</Link> : <Link className="button" href={`${home}#map`}>Get paid to test AI</Link>}</p>
    </article>
  );
}
