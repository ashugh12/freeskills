import type { Metadata } from "next";
import { Glossary } from "@/components/Glossary";
import { subject, subjects } from "@/content/people/subjects";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { studyWords } from "@/lib/study-words";

type Props = { params: Promise<{ read: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => subjects.map((s) => ({ read: s.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = subject((await params).read)!;
  return { title: `${s.name}: ${studyWords(s.id).length} keywords with simple meanings`, description: `The words to know in ${s.name.toLowerCase()}, from A to Z, each in one plain sentence.`, ...shareCard(`hu-${s.id}`), alternates: { canonical: `${site.url}/fields/humanities/${s.id}/words/` } };
}
export default async function SubjectWords({ params }: Props) { return <Glossary slug={`hu-${(await params).read}`} />; }
