import "@/app/styles/skill.css";
import type { Metadata } from "next";
import { AiWork } from "@/components/AiWork";
import { Videos } from "@/components/BackendParts";
import { QuickBranch, QuickSkill } from "@/components/Quick";
import { TakeSkill } from "@/components/TakeSkill";
import { Course, type Screen } from "@/components/Course";
import { WordCards } from "@/components/Words";
import { branchVideos } from "@/content/branch-videos";
import { jobs } from "@/content/jobs";
import { firstOf } from "@/lib/first-words";
import { wordsOf } from "@/lib/words";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { PathTop } from "@/components/PathTop";
import { Route } from "@/components/Branches";
import { SkillPage } from "@/components/SkillPage";
import { branches, branchesTested, stepId, stepNames } from "@/content/branches";
import { skill, skills } from "@/content/skills";
import { tile } from "@/lib/branch-tiles";
import { PickMap } from "@/components/PickMap";
import { Reader } from "@/components/Reader";
import { robotics } from "@/content/robotics";
import { languages } from "@/lib/lang";
import { shareCard } from "@/lib/share";
import { an, plain, short, Trail } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ branch: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...skills, ...branches].map(({ slug }) => ({ branch: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { branch: slug } = await params, k = skill(slug), b = branches.find((x) => x.slug === slug)!;
  const alternates = languages(site.url, `/tech/${slug}/`);
  if (k) return { title: `${k.name} roadmap: free, step by step`, description: short(`How to become ${an(k.name)}, free. ${k.line} ${wordsOf(slug).length} keywords, free courses in order, a project and real jobs.`), ...shareCard(slug), alternates };
  return { title: `How to learn ${plain(b.name)}, free and step by step`, description: short(`A free path for beginners: ${wordsOf(slug).length} keywords in plain words, then five trusted sources in order: ${b.steps.map((s) => s.title).join(", ")}.`), ...shareCard(slug), alternates: { canonical: `${site.url}/tech/${b.slug}/` } };
}

export default async function BranchPage({ params }: Props) {
  const { branch: slug } = await params, k = skill(slug), b = branches.find((x) => x.slug === slug)!;
  if (k) return <><Trail to={[["Skills", "/tech/"], [k.name, `/tech/${slug}/`]]} /><SkillPage k={k} quick={<QuickSkill k={k} />} /></>;
  const words = wordsOf(b.slug), paid = jobs.some((j) => j.skills?.includes(b.slug));
  const id = (key: string) => `step/${b.slug}/${key}`;
  const screens: Screen[] = [
    { id: id("words"), key: "words", title: "Keywords", ask: "Learn the words. Then everything is easier", hint: "Five at a time", body: <WordCards slug={b.slug} words={words} /> },
    { id: id("about"), key: "about", title: "Quick answers", ask: "What this is about", body: null, more: <QuickBranch b={b} /> },
    ...(b.slug === "robotics" ? [{ id: id("way"), key: "way", title: "Lessons", ask: "One small lesson a day", body: <PickMap id={b.slug} last="The path" then="path" stages={robotics.map(({ id, name, line, reads }) => ({ id, name, line, stops: reads.map(({ slug, title, hook }) => ({ slug, title, hook })) }))} /> }] : []),
    { id: id("path"), key: "path", title: "The path", ask: "Five free sources, in order", body: <><div className="branch-path"><Route steps={b.steps.map((s) => ({ ...s, id: stepId(b, s), kind: stepNames[s.kind] }))} /></div><p className="fine">Links tested {branchesTested}. Found a better source? <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer">Tell us<span className="sr-only"> (opens in a new tab)</span></a>.</p></> },
    { id: id("watch"), key: "watch", title: "Watch", ask: "Free courses to watch", body: <Videos videos={branchVideos[b.slug]} /> },
    ...(paid ? [{ id: id("hired"), key: "hired", title: "Get paid", ask: "Turn it into work", body: <AiWork slug={b.slug} most={8} /> }] : []),
    { id: id("join"), key: "join", title: "Mix it", ask: "Add a second skill", body: <section className="mix"><p className="lead">Two skills together are harder to replace than one.</p><ul>{b.mix.map(([slug, why]) => <li key={slug}><Link href={`/tech/${slug}/`}><Picture slug={slug} /><span><strong>{tile(slug).name}</strong>{why}</span></Link></li>)}</ul>{b.ours && <><h3 className="sub">Also on FreeSkills</h3><ul className="ours">{b.ours.map(([href, title]) => <li key={href}><Link href={href}>{title}</Link></li>)}</ul></>}</section> },
  ];
  return (
    <div className="branch wrap">
      <Trail to={[["Skills", "/tech/"], [b.name, `/tech/${slug}/`]]} />
      <Course slug={b.slug} words={words} screens={screens} top={<PathTop slug={b.slug} first={firstOf(b.slug).map((x) => [x.w, x.m])} crumbs={[["Skills", "/tech/"]]} icon={<Picture slug={b.slug} />} title={b.name} lead={b.line} make={`Practice work from ${b.steps.find((s) => s.kind === "practise")?.title ?? b.steps[3].title}`} time={`${b.steps.length} free sources, in order. Take one at a time`} need="A laptop. The first source begins simply" start={{ href: "#words", ids: b.steps.map((s) => stepId(b, s)) , steps: screens.map((x) => ({ id: x.id, href: `#${x.key}` })) }} />}>
        <TakeSkill url={`${site.basePath}/skills/${b.slug}.md`} name={b.name} words={words.length} what="the path and the free courses" />
      </Course>
      {b.slug === "robotics" && <Reader skill={b.slug} />}
    </div>
  );
}
