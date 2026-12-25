import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FieldIcon } from "@/components/FieldIcon";
import { checkedLabel } from "@/components/Lesson";
import { Mission } from "@/components/Mission";
import { QuestMap } from "@/components/QuestMap";
import { fields } from "@/content/fields";
import { jobs } from "@/content/jobs";
import { platforms } from "@/content/platforms";
import { tracks } from "@/content/tracks";
import { site } from "@/lib/site";
import { fieldSteps } from "@/lib/steps";

type Props = { params: Promise<{ field: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => fields.map(({ id }) => ({ field: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { field } = await params;
  const f = fields.find((x) => x.id === field)!;
  return { title: `AI training for ${f.name.toLowerCase()}`, description: `${f.line} A map from your first exercise to real roles.`, alternates: { canonical: `${site.url}/fields/${f.id}/` } };
}

export default async function FieldPage({ params }: Props) {
  const { field } = await params;
  const f = fields.find((x) => x.id === field)!;
  const mine = jobs.filter((j) => j.field === f.id);
  const preview = platforms.flatMap((p) => mine.filter((j) => j.platform === p.id).slice(0, 2).map((j) => ({ ...j, name: p.name })));
  return (
    <div className="field-page wrap" style={{ "--accent": f.color } as CSSProperties}>
      <header>
        <span className="field-tile"><FieldIcon id={f.id} /></span>
        <h1>{f.name}</h1>
        <p className="lead">{f.line} You already have the hard part, which is the knowledge.</p>
      </header>

      <section id="mission" aria-labelledby="mission-title">
        <h2 id="mission-title">Catch the mistake</h2>
        <Mission id={`mission/${f.id}`} rounds={f.rounds} />
      </section>

      <section id="map" aria-labelledby="map-title">
        <h2 id="map-title">Your map</h2>
        <p className="muted">Go in order, or open any step you like.</p>
        <QuestMap mapId={f.id} steps={fieldSteps(f)} color={f.color} />
      </section>

      <section aria-labelledby="work" className="field-work">
        <div>
          <h2 id="work">What the work looks like</h2>
          <h3>A prompt you might write</h3>
          <p className="sample-prompt">{f.prompt}</p>
          <h3>What you notice that others miss</h3>
          <ul>{f.edge.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
        <div>
          <h3>How you would score the answer</h3>
          <ul className="rubric">{f.rubric.map(([line, points]) => <li key={line} className={points < 0 ? "minus" : ""}><span>{line}</span><b>{points > 0 ? `+${points}` : `−${-points}`}</b></li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="resources">
        <h2 id="resources">Worth your time</h2>
        <p className="muted">Three free resources. We opened each one before listing it.</p>
        <ul className="picks">
          {f.resources.map((r) => (
            <li key={r.url}>
              {r.internal ? <Link href={r.url}>{r.title}</Link> : <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}<span className="sr-only"> (opens in a new tab)</span></a>}
              <p>{r.why}</p>
              <p className="by">{r.by}. {r.internal ? "On this site" : checkedLabel(r)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="roles-here">
        <h2 id="roles-here">Real roles in this field</h2>
        <p className="muted">Hourly pay as advertised. It is not a promise of work.</p>
        <ul className="board-list">
          {preview.map((j, i) => <li key={i}><span><b>{j.title}</b><span>{j.name}{j.needs ? `. ${j.needs}` : ""}</span></span><span>{j.pay}</span></li>)}
        </ul>
        <Link className="button" href={`/jobs/?field=${f.id}`}>See all {mine.length} roles</Link>
      </section>

      {f.id === "tech" && (
        <section aria-labelledby="eng">
          <h2 id="eng">Go further: engineering roles</h2>
          <p className="muted">These build the systems behind the work. Each has its own map.</p>
          <ul className="picks">{tracks.filter((t) => t.slug !== "ai-trainer").map((t) => <li key={t.slug}><Link href={`/roles/${t.slug}/`}>{t.title}</Link><p>{t.job}</p></li>)}</ul>
        </section>
      )}
    </div>
  );
}
