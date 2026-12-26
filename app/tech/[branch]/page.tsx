import { TurnTo } from "@/components/Turn";
import type { Metadata } from "next";
import { AiWork } from "@/components/AiWork";
import { Rooms } from "@/components/FrontendParts";
import { Videos } from "@/components/BackendParts";
import { TakeSkill } from "@/components/TakeSkill";
import { Words } from "@/components/Words";
import { branchVideos } from "@/content/branch-videos";
import { jobs } from "@/content/jobs";
import { wordsOf } from "@/lib/words";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { Route } from "@/components/Branches";
import { SkillPage } from "@/components/SkillPage";
import { branches, branchesTested, stepId, stepNames } from "@/content/branches";
import { skill, skills } from "@/content/skills";
import { tile } from "@/lib/branch-tiles";
import { inHindi, languages } from "@/lib/lang";
import { site } from "@/lib/site";

type Props = { params: Promise<{ branch: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...skills, ...branches].map(({ slug }) => ({ branch: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { branch: slug } = await params, k = skill(slug), b = branches.find((x) => x.slug === slug)!;
  const alternates = inHindi.includes(`/tech/${slug}/`) ? languages(site.url, `/tech/${slug}/`) : undefined;
  if (k) return { title: `Become ${/^[aeiouAEI]|^RL/.test(k.name) ? "an" : "a"} ${k.name[1] === k.name[1].toUpperCase() ? k.name : k.name.toLowerCase()}, free`, description: `${k.line} Foundations, tools, a project, hackathons, jobs, certificates, people to follow and daily practice.`, alternates: alternates ?? { canonical: `${site.url}/tech/${slug}/` } };
  return { title: `Learn ${b.name === b.name.toUpperCase() || b.slug === "ai" ? b.name : b.name.toLowerCase()} for free`, description: `${b.line} Five trusted sources in order: ${b.steps.map((s) => s.title).join(", ")}.`, alternates: { canonical: `${site.url}/tech/${b.slug}/` } };
}

export default async function BranchPage({ params }: Props) {
  const { branch: slug } = await params, k = skill(slug), b = branches.find((x) => x.slug === slug)!;
  if (k) return <SkillPage k={k} />;
  const words = wordsOf(b.slug), paid = jobs.some((j) => j.skills?.includes(b.slug));
  return (
    <div className="branch wrap">
      <TurnTo next={{ href: `/tech/${b.mix[0][0]}/`, label: tile(b.mix[0][0]).name }} />
      <header>
        <Picture slug={b.slug} big />
        <div><p><Link href="/tech/">All skills</Link></p><h1>{b.name}</h1><p className="lead">{b.line}</p></div>
      </header>
      <TakeSkill url={`${site.basePath}/skills/${b.slug}.md`} name={b.name} words={words.length} what="the path and the free courses" />
      <Rooms rooms={[
        { id: "words", name: "Keywords", body: <Words slug={b.slug} words={words} /> },
        { id: "path", name: "Learn it, in order", body: <Route steps={b.steps.map((s) => ({ ...s, id: stepId(b, s), kind: stepNames[s.kind] }))} /> },
        { id: "watch", name: "Free courses to watch", body: <Videos videos={branchVideos[b.slug]} /> },
        ...(paid ? [{ id: "hired", name: "Get paid", body: <AiWork slug={b.slug} most={8} /> }] : []),
        { id: "join", name: "Mix it", body: <section className="mix"><p className="lead">Two skills together are harder to replace than one.</p><ul>{b.mix.map(([slug, why]) => <li key={slug}><Link href={`/tech/${slug}/`}><Picture slug={slug} /><span><strong>{tile(slug).name}</strong>{why}</span></Link></li>)}</ul>{b.ours && <><h3 className="sub">Also on FreeSkills</h3><ul className="ours">{b.ours.map(([href, title]) => <li key={href}><Link href={href}>{title}</Link></li>)}</ul></>}</section> },
      ]} />
      <p className="fine">Links tested {branchesTested}. Found a better source? <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer">Tell us<span className="sr-only"> (opens in a new tab)</span></a>.</p>
    </div>
  );
}
