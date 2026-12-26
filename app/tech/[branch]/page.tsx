import { TurnTo } from "@/components/Turn";
import type { Metadata } from "next";
import { AiWork } from "@/components/AiWork";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { Route } from "@/components/Branches";
import { SkillPage } from "@/components/SkillPage";
import { branches, branchesTested, stepId, stepNames } from "@/content/branches";
import { skill, skills } from "@/content/skills";
import { tile } from "@/lib/branch-tiles";
import { site } from "@/lib/site";

type Props = { params: Promise<{ branch: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...skills, ...branches].map(({ slug }) => ({ branch: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { branch: slug } = await params, k = skill(slug), b = branches.find((x) => x.slug === slug)!;
  if (k) return { title: `Become ${/^[aeiouAEI]|^RL/.test(k.name) ? "an" : "a"} ${k.name[1] === k.name[1].toUpperCase() ? k.name : k.name.toLowerCase()}, free`, description: `${k.line} Foundations, tools, a project, hackathons, jobs, certificates, people to follow and daily practice.`, alternates: { canonical: `${site.url}/tech/${slug}/` } };
  return { title: `Learn ${b.name === b.name.toUpperCase() || b.slug === "ai" ? b.name : b.name.toLowerCase()} for free`, description: `${b.line} Five trusted sources in order: ${b.steps.map((s) => s.title).join(", ")}.`, alternates: { canonical: `${site.url}/tech/${b.slug}/` } };
}

export default async function BranchPage({ params }: Props) {
  const { branch: slug } = await params, k = skill(slug), b = branches.find((x) => x.slug === slug)!;
  if (k) return <SkillPage k={k} />;
  return (
    <div className="branch wrap">
      <TurnTo next={{ href: `/tech/${b.mix[0][0]}/`, label: tile(b.mix[0][0]).name }} />
      <header>
        <p><Link href="/tech/">All skills</Link></p>
        <Picture slug={b.slug} big />
        <h1>{b.name}</h1>
        <p className="lead">{b.line}</p>
      </header>
      <div>
        <Route steps={b.steps.map((s) => ({ ...s, id: stepId(b, s), kind: stepNames[s.kind] }))} />
        <AiWork slug={b.slug} most={8} />
        <section className="mix" aria-labelledby="mix">
          <h2 id="mix">Mix it with</h2>
          <p>Two skills together are harder to replace than one.</p>
          <ul>{b.mix.map(([slug, why]) => <li key={slug}><Link href={`/tech/${slug}/`}><Picture slug={slug} /><span><strong>{tile(slug).name}</strong>{why}</span></Link></li>)}</ul>
        </section>
        {b.ours && (
          <section aria-labelledby="ours">
            <h2 id="ours">Also on FreeSkills</h2>
            <ul className="ours">{b.ours.map(([href, title]) => <li key={href}><Link href={href}>{title}</Link></li>)}</ul>
          </section>
        )}
        <p className="fine">Links tested {branchesTested}. Found a better source? <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer">Tell us<span className="sr-only"> (opens in a new tab)</span></a>.</p>
      </div>
    </div>
  );
}
