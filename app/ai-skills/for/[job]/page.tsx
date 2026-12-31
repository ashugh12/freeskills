import type { Metadata } from "next";
import Link from "@/components/Go";
import { howToAdd } from "@/components/HowToAdd";
import { Library } from "@/components/Library";
import { Suggest } from "@/components/Suggest";
import { aiJobs } from "@/content/ai-jobs";
import { formatDate } from "@/components/Lesson";
import { checkedOn, itemOf } from "@/lib/skill-items";
import { short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ job: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => aiJobs.map((j) => ({ job: j.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { job } = await params, j = aiJobs.find((x) => x.id === job)!;
  return { title: `Free AI skills for ${j.who.charAt(0).toLowerCase()}${j.who.slice(1)}`, description: short(`${j.line} ${j.skills.length} free skills for Claude and other AI apps, checked by us, and one path from learning to paid work.`), ...shareCard(`for-${j.id}`), alternates: { canonical: `${site.url}/ai-skills/for/${j.id}/` } };
}
const steps = [["learn", "Learn"], ["see", "See an example"], ["build", "Build"], ["paid", "Get paid"]] as const;

export default async function Job({ params }: Props) {
  const { job } = await params, j = aiJobs.find((x) => x.id === job)!;
  return (
    <div className="choose aik wrap">
      <Trail to={[["Skills for your AI", "/ai-skills/"], [j.name, `/ai-skills/for/${j.id}/`]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/ai-skills/">Skills for your AI</Link></nav>
      <h1>{j.name}</h1>
      <p className="lead">{j.line} {j.skills.length} skills for your AI, best first. All free, all checked on {formatDate(checkedOn)}.</p>
      <Library plain items={j.skills.map(itemOf)} how={howToAdd} />
      <section className="job-way" aria-labelledby="way-on"><h2 id="way-on">Your way, from learning to paid work</h2>
        <ol>{steps.map(([k, name]) => <li key={k}><Link href={j.path[k][1]}><span>{name}</span><strong>{j.path[k][0]}</strong></Link></li>)}</ol><p className="fine">Learning does not guarantee work. We show the way in.</p></section>
      <section aria-labelledby="teach-too"><h2 id="teach-too">Skills that teach you</h2><Library plain items={j.learn.map(itemOf)} how={howToAdd} /></section>
      <nav className="lib-jobs" aria-label="Skills for other people"><h2>Somebody else?</h2><ul>{aiJobs.filter((x) => x.id !== j.id).map((x) => <li key={x.id}><Link href={`/ai-skills/for/${x.id}/`}>{x.name}</Link></li>)}</ul></nav>
      <Suggest />
    </div>
  );
}
