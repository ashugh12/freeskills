import { Away } from "@/components/Away";
import type { Metadata } from "next";
import Link from "@/components/Go";
import type { CSSProperties } from "react";
import { FieldIcon } from "@/components/Icon";
import { checkedLabel } from "@/components/Lesson";
import { Mission } from "@/components/Mission";
import { People } from "@/components/People";
import { Accounts } from "@/components/Accounts";
import { JobCard } from "@/components/JobCard";
import { CopyBox } from "@/components/CopyBox";
import { PathTop } from "@/components/PathTop";
import { firsts } from "@/content/first-exercise";
import { QuestMap } from "@/components/QuestMap";
import { fields } from "@/content/fields";
import { jobs } from "@/content/jobs";
import { platforms } from "@/content/platforms";
import { isEngineering, tracks } from "@/content/tracks";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { fieldSteps } from "@/lib/steps";

type Props = { params: Promise<{ field: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => fields.map(({ id }) => ({ field: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { field } = await params;
  const f = fields.find((x) => x.id === field)!;
  return { title: `AI training for ${f.name.toLowerCase()}`, description: `${f.line} A map from your first exercise to real roles.`, ...shareCard(`field-${f.id}`), alternates: { canonical: `${site.url}/fields/${f.id}/` } };
}

export default async function FieldPage({ params }: Props) {
  const { field } = await params;
  const f = fields.find((x) => x.id === field)!;
  const mine = jobs.filter((j) => j.field === f.id);
  const preview = platforms.flatMap((p) => mine.filter((j) => j.platform === p.id).slice(0, f.id === "humanities" ? 2 : 1));
  return (
    <div className="field-page wrap" style={{ "--accent": f.color } as CSSProperties}>
      <PathTop crumbs={[["Learn", "/learn/"], ["Your field", "/explore/field/"]]} icon={<FieldIcon id={f.id} />} title={f.name} lead={f.line} make={f.id === "humanities" ? "One small piece of work in your subject" : "A small, expert-level test set from your own field"} time={`First exercise ${firsts[f.id].time}. The map has ${fieldSteps(f).length} steps, about an hour each`} need="Any free AI chat, and what you already know" start={{ href: "#exercise", ids: [] }} />
      <section id="exercise" aria-labelledby="exercise-title" className="first-exercise">
        <h2 id="exercise-title">{firsts[f.id].title}</h2><p>{firsts[f.id].why}</p>
        <CopyBox label={`Paste this into any AI chat, ${firsts[f.id].time}`} text={firsts[f.id].copy} />
        <div className="build-example"><p>A good answer looks like this</p><p>{firsts[f.id].got}</p></div>
        <p><b>Now check it.</b> {firsts[f.id].notice}</p>
      </section>

      {f.id === "humanities" && <People />}

      <section id="map" aria-labelledby="map-title">
        <h2 id="map-title">{f.id === "humanities" ? "Then get paid to test AI" : "Your map"}</h2>
        <p className="muted">{f.id === "humanities" ? "AI companies need people who know language, history and people. " : ""}Tap a step to look inside.</p>
        <QuestMap mapId={f.id} steps={fieldSteps(f)} color={f.color} />
      </section>

      <section aria-labelledby="work" className="field-work">
        <div>
          <h2 id="work">What the work looks like</h2>
          <h3>You write a prompt</h3>
          <p className="sample-prompt">{f.prompt}</p>
        </div>
        <div>
          <h3>You score the answer</h3>
          <ul className="rubric">{f.rubric.map(([line, points]) => <li key={line} className={points < 0 ? "minus" : ""}><span>{line}</span><b>{points > 0 ? `+${points}` : `−${-points}`}</b></li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="resources">
        <h2 id="resources">Worth your time</h2>
        <ul className="picks">
          {f.resources.map((r) => (
            <li key={r.url}>
              {r.internal ? <Link href={r.url}>{r.title}</Link> : <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}<Away url={r.url} /></a>}
              <p>{r.why}</p>
              <p className="by">{r.by}. {r.internal ? "On this site" : checkedLabel(r)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="roles-here">
        <h2 id="roles-here">Real roles in this field</h2>
        <p className="muted">Advertised hourly pay, not a promise.</p>
        <ul className="jobs16">{preview.map((j) => <JobCard key={j.title + j.platform + j.pay} j={j} />)}</ul>
        <Accounts />
        <Link className="button" href={`/jobs/?field=${f.id}`}>See all {mine.length} roles</Link>
      </section>

      <details className="fold">
        <summary>Try a one-minute example</summary>
        <Mission id={`example-${f.id}`} rounds={f.rounds} />
      </details>

      {f.id === "tech" && (
        <section aria-labelledby="eng">
          <h2 id="eng">Go further: engineering roles</h2>
          <p>Frontend, cloud, quant, civil or something else? <Link href="/tech/">Pick one skill</Link>.</p>
            <ul className="picks">{tracks.filter((t) => isEngineering(t.slug)).map((t) => <li key={t.slug}><Link href={`/roles/${t.slug}/`}>{t.title}</Link><p>{t.job}</p></li>)}</ul>
        </section>
      )}
    </div>
  );
}
