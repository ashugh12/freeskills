import type { Metadata } from "next";
import { Glossary } from "@/components/Glossary";
import { inHindi, languages } from "@/lib/lang";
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
  return { title: `${n} ${k.name.toLowerCase()} keywords, explained simply`, description: `From A to Z, in plain words, with the ones asked in interviews marked. ${k.line}`, alternates: inHindi.includes(`/tech/${branch}/words/`) ? languages(site.url, `/tech/${branch}/words/`) : { canonical: `${site.url}/tech/${branch}/words/` } };
}

export default async function WordsPage({ params }: Props) { return <Glossary slug={(await params).branch} />; }
