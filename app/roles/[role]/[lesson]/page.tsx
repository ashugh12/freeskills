import type { Metadata } from "next";
import Link from "@/components/Go";
import { Lesson } from "@/components/Lesson";
import { DoneMark } from "@/components/Progress";
import { tracks } from "@/content/tracks";
import { site } from "@/lib/site";

type Props = { params: Promise<{ role: string; lesson: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => tracks.flatMap((t) => t.lessons.map((l) => ({ role: t.slug, lesson: l.slug })));
async function load(params: Props["params"]) {
  const { role, lesson } = await params;
  const track = tracks.find((t) => t.slug === role)!;
  return { track, l: track.lessons.find((x) => x.slug === lesson)! };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track, l } = await load(params);
  return { title: `${l.title}, ${track.title}`, description: l.gist, alternates: { canonical: `${site.url}/roles/${l.id}/` } };
}

export default async function RoleLesson({ params }: Props) {
  const { track, l } = await load(params);
  const next = track.lessons[l.number];
  const home = `/roles/${track.slug}/`;
  const list = (
    <div>
      <p><Link href={home}>{track.title}</Link></p>
      <ul>
        {track.lessons.map((x) => (
          <li key={x.id}><Link href={`/roles/${x.id}/`} aria-current={x === l ? "page" : undefined}><DoneMark slug={x.id} />{x.title}</Link></li>
        ))}
        {!l.prompt && <li><Link href={`${home}#code`}>Real code</Link></li>}
        <li><Link href={`${home}#project`}>Project</Link></li>
        <li><Link href={`${home}#opportunity`}>{l.prompt ? "What next" : "Opportunity"}</Link></li>
      </ul>
    </div>
  );
  return (
    <div className="lesson wrap">
      <aside aria-label="This role">{list}</aside>
      <details className="mobile-list"><summary>{track.title} roadmap</summary>{list}</details>
      <article>
        <nav className="crumbs lesson-crumbs" aria-label="You are here"><Link href="/learn/">Learn</Link><Link href={home}>{track.title}</Link><span>Lesson {l.number} of {track.lessons.length}</span>{next && <Link className="crumb-next" href={`/roles/${next.id}/`}>Next: {next.title}</Link>}</nav>
        <h1>{l.title}</h1>
        <p className="lead">{l.outcome}</p>
        <Lesson
          id={l.id}
          codeFile={`tracks/${track.slug}-${l.slug}.py`}
          body={l}
          first={<p className="gist"><mark>{l.gist}</mark></p>}
          figure={l.id}
          siblings={track.lessons.map((x) => x.id)}
          next={next ? { href: `/roles/${next.id}/`, label: next.title } : { href: `${home}#project`, label: "the project" }}
        />
      </article>
    </div>
  );
}
