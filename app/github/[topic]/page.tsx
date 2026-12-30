import type { Metadata } from "next";
import { lead, listed, MagicPage } from "@/components/MagicPage";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => listed.map((t) => ({ topic: t.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params, t = listed.find((x) => x.id === topic)!;
  return { title: `Best GitHub repos to learn ${t.name}`, description: lead(topic), ...shareCard("github"), alternates: { canonical: `${site.url}/github/${topic}/` } };
}
export default async function Page({ params }: Props) { return <MagicPage topic={(await params).topic} />; }
