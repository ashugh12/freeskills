import "@/app/styles/prompts.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { PromptMaker, type BuildWord } from "@/components/PromptMaker";
import { effects } from "@/content/effects";
import { makerOf, makers } from "@/content/makers";
import { listOf } from "@/lib/list-of";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => makers.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = makerOf((await params).slug)!;
  return { title: `${m.name} prompt builder`, description: `${m.line} Say what you need, choose up to six words and copy one clear prompt. Free, and nothing leaves your browser.`, ...shareCard("prompts"), alternates: { canonical: `${site.url}/prompts/build/${m.slug}/` } };
}

export default async function BuildPrompt({ params }: Props) {
  const m = makerOf((await params).slug)!;
  // The words of this kind come first. The other kind stays reachable, for a link that mixes both.
  const words: BuildWord[] = m.list ? listOf(m.list).map((w) => ({ id: w.w, name: w.w, line: w.m, means: w.m, group: w.group })) : [...effects].sort((a, b) => +(b.kind === m.slug) - +(a.kind === m.slug)).map((e) => ({ id: e.id, name: e.name, line: e.line, means: e.means, group: e.group, fx: true }));
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Prompts", "/prompts/"], [m.name, `/prompts/build/${m.slug}/`]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/prompts/">Prompts</Link></nav>
      <h1>{m.name} prompt builder</h1>
      <nav className="pb-kinds" aria-label="Kind of prompt">{makers.map((x) => <Link key={x.slug} href={`/prompts/build/${x.slug}/`} aria-current={x.slug === m.slug ? "page" : undefined}>{x.name}</Link>)}</nav>
      <PromptMaker key={m.slug} slug={m.slug} name={m.name} role={m.role} job={m.job} about={m.about} words={words} starters={m.starters} limits={m.limits} check={m.check} make={m.make} />
    </div>
  );
}
