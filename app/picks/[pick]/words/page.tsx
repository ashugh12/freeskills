import type { Metadata } from "next";
import { Glossary } from "@/components/Glossary";
import { pickOf, picks } from "@/content/picks";
import { plain, short } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { wordsOf } from "@/lib/words";

type Props = { params: Promise<{ pick: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => picks.map((p) => ({ pick: p.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = pickOf((await params).pick)!;
  return { title: `${wordsOf(p.id).length} ${plain(p.name)} keywords`, description: short(`From A to Z, in plain words, with the ones asked in interviews marked. ${p.card}`), ...shareCard(`pick-${p.id}`), alternates: { canonical: `${site.url}/picks/${p.id}/words/` } };
}
export default async function PickWords({ params }: Props) { return <Glossary slug={(await params).pick} />; }
