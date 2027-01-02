import "@/app/styles/skill.css";
import type { Metadata } from "next";
import { Away } from "@/components/Away";
import { Videos } from "@/components/BackendParts";
import { Course, type Screen } from "@/components/Course";
import Link from "@/components/Go";
import { Icon } from "@/components/Icon";
import { PathTop } from "@/components/PathTop";
import { WordCards } from "@/components/Words";
import { basics, basicWords } from "@/content/basics";
import { short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => basics.map(({ id }) => ({ topic: id }));
const find = (id: string) => basics.find((b) => b.id === id)!;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = find((await params).topic);
  return { title: `${b.full}: ${b.rows.length} interview questions`, description: short(`${b.rows.length} ideas in plain words, each with the question interviewers ask and a short answer: ${b.rows.map(([n]) => n).join(", ")}.`), ...shareCard(`basics-${b.id}`), alternates: { canonical: `${site.url}/basics/${b.id}/` } };
}
export default async function BasicPage({ params }: Props) {
  const b = find((await params).topic), slug = `basics-${b.id}`, words = basicWords(b), id = (k: string) => `step/${slug}/${k}`;
  const screens: Screen[] = [
    { id: id("words"), key: "words", title: "Keywords", ask: "Learn the words. Then everything is easier", hint: "Five at a time", body: <WordCards slug={slug} words={words} /> },
    { id: id("questions"), key: "questions", title: "Questions", ask: "Answer first, then look", hint: `${b.rows.length} that people really get`, body: null, more: <section className="about-more quick basics-ask">{b.rows.map(([name, , ask, answer]) => <details key={name}><summary><span><small>{name}</small>{ask}</span></summary><p>{answer}</p></details>)}</section> },
    { id: id("watch"), key: "watch", title: "Watch", ask: "See it once", body: <Videos videos={b.videos} /> },
    { id: id("practise"), key: "practise", title: "Practise", ask: "Now do it", body: <div className="hotmap-make"><p className="lead">{b.practise.text}</p><ol>{b.practise.steps.map((x) => <li key={x}>{x}</li>)}</ol><h3 className="sub">Free places to do it</h3><ul className="srcs">{b.sources.map(([title, by, url, line]) => <li key={url}><h3><a href={url} target="_blank" rel="noopener noreferrer">{title}<Away url={url} /></a></h3><p>{line}</p><p className="src-by">{by}</p></li>)}</ul></div> },
  ];
  return (
    <div className="hotmap wrap">
      <Trail to={[["Learn", "/learn/"], ["Basics", "/basics/"], [b.name, `/basics/${b.id}/`]]} />
      <Course slug={slug} words={words} screens={screens} top={<PathTop crumbs={[["Basics", "/basics/"]]} icon={<Icon slug={b.icon} />} title={b.full} lead={b.lead} make={`Answers to ${b.rows.length} questions, in your own words`} time={`About ${b.days} days at an hour a day, our estimate`} need="A laptop. No experience" start={{ href: "#words", ids: screens.map((x) => x.id), steps: screens.map((x) => ({ id: x.id, href: `#${x.key}` })) }} />}>
        <p className="job-other"><Link className="button quiet" href={b.next[1]}>Go further: {b.next[0]}</Link></p>
      </Course>
    </div>
  );
}
