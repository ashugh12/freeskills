import type { Metadata } from "next";
import Link from "@/components/Go";
import { branches } from "@/content/branches";
import { skills } from "@/content/skills";
import { site } from "@/lib/site";
import { wordsOf } from "@/lib/words";

const all = [...skills, ...branches], of = (slug: string) => all.find((x) => x.slug === slug)!;
type Props = { params: Promise<{ branch: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => all.map(({ slug }) => ({ branch: slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { branch } = await params, k = of(branch), n = wordsOf(branch).length;
  return { title: `${n} ${k.name.toLowerCase()} keywords, explained simply`, description: `From A to Z, in plain words, with the ones asked in interviews marked. ${k.line}`, alternates: { canonical: `${site.url}/tech/${branch}/words/` } };
}

export default async function WordsPage({ params }: Props) {
  const { branch } = await params, k = of(branch), words = wordsOf(branch), letters = [...new Set(words.map((x) => x.w[0].toUpperCase()))];
  return (
    <div className="glossary wrap">
      <p><Link href={`/tech/${branch}/`}>{k.name}</Link></p>
      <h1>{words.length} words to know</h1>
      <p className="lead">From A to Z. A <mark>marked</mark> word is often asked in interviews.</p>
      <nav aria-label="Letters">{letters.map((l) => <a key={l} href={`#${l}`}>{l}</a>)}</nav>
      {letters.map((l) => (
        <section key={l} id={l} aria-label={l}><h2>{l}</h2><dl>{words.filter((x) => x.w[0].toUpperCase() === l).map((x) => <div key={x.w}><dt>{x.ask ? <mark>{x.w}</mark> : x.w}</dt><dd>{x.m}</dd></div>)}</dl></section>
      ))}
    </div>
  );
}
