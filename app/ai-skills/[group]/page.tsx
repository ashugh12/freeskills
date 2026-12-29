import type { Metadata } from "next";
import { AiSkillCard } from "@/components/AiSkillCard";
import { Away } from "@/components/Away";
import Link from "@/components/Go";
import { aiGroups, command, pins } from "@/content/ai-skills";
import checked from "@/content/ai-skills-checked.json";
import { shareCard } from "@/lib/share";
import { short, Trail } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ group: string }> };
const rows = checked.skills as Record<string, { files: number; scripts: number; path: string }>;
export const dynamicParams = false;
export const generateStaticParams = () => aiGroups.map((g) => ({ group: g.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group: id } = await params, g = aiGroups.find((x) => x.id === id)!;
  return { title: g.title, description: short(`${g.lead} ${g.skills.length} open source skills, safety scanned. One command each. Free.`), ...shareCard(`ai-${id}`), alternates: { canonical: `${site.url}/ai-skills/${id}/` } };
}

export default async function Group({ params }: Props) {
  const { group } = await params, at = aiGroups.findIndex((x) => x.id === group), g = aiGroups[at], next = aiGroups[(at + 1) % aiGroups.length];
  return (
    <div className="choose aik wrap">
      <Trail to={[["AI skills", "/ai-skills/"], [g.name, `/ai-skills/${g.id}/`]]} />
      <h1>{g.name}</h1>
      <p className="lead">{g.lead}</p>
      <ul className="aik-list">{g.skills.map((s) => { const p = pins[s.repo], r = rows[s.name]; return <AiSkillCard key={s.name} id={s.name} title={s.title} what={s.what} ask={s.ask} note={s.note} command={command(s)} by={p.by} licence={p.licence} files={r.files} scripts={r.scripts} read={`https://github.com/${s.repo}/blob/${p.commit}/${r.path}/SKILL.md`} />; })}</ul>
      <section className="aik-learn"><h2>Learn it yourself too</h2><ul className="titles">{g.learn.map(([t, by, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t}, {by}<Away url={u} /></a></li>)}</ul></section>
      <p className="aik-next"><Link className="button" href={`/ai-skills/${next.id}/`}>Next: {next.name}</Link> <Link className="button quiet" href="/ai-skills/">All AI skills, and is it safe?</Link></p>
    </div>
  );
}
