import Link from "next/link";
import type { CSSProperties } from "react";
import { FieldIcon } from "@/components/FieldIcon";
import { DoneMark } from "@/components/Progress";
import { Continue } from "@/components/HomeMap";
import { fields } from "@/content/fields";
import { jobs } from "@/content/jobs";
import { repoGroups } from "@/content/repos";
import { fieldSteps, trackSteps } from "@/lib/steps";
import { tracks } from "@/content/tracks";

export default function Home() {
  const count = (id: string) => jobs.filter((j) => j.field === id).length;
  const engineers = tracks.filter((t) => t.slug !== "ai-trainer");
  const repos = repoGroups.reduce((n, g) => n + g.repos.length, 0);
  return (
    <>
      <section className="home-hero wrap">
        <h1>Start with what you know</h1>
        <p className="lead">Learn to teach and test AI in your own field, then see who pays for it.</p>
      </section>

      <Continue maps={[
        ...fields.map((f) => ({ id: f.id as string, name: f.name, color: f.color, steps: fieldSteps(f).map(({ id, title, href }) => ({ id, title, href })) })),
        ...tracks.map((t) => ({ id: t.slug, name: t.title, color: "#17171b", steps: trackSteps(t).map(({ id, title, href }) => ({ id, title, href: href.startsWith("#") ? `/roles/${t.slug}/${href}` : href })) })),
      ]} />

      <section className="fields wrap" id="fields" aria-label="Fields">
        <ul>
          {fields.map((f, i) => (
            <li key={f.id} style={{ "--accent": f.color, "--i": i } as CSSProperties}>
              <Link href={`/fields/${f.id}/`}>
                <span className="field-tile"><FieldIcon id={f.id} /></span>
                <strong>{f.name}</strong>
                <span>{f.examples}</span>
                <span className="field-count">{count(f.id)} roles</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="promise">Free. A skill does not guarantee a job, but it improves your chances.</p>
      </section>

      <section className="roles wrap" id="roles" aria-labelledby="roles-title">
        <div className="roles-head">
          <h2 id="roles-title">Engineering roles</h2>
          <p>For people who code.</p>
        </div>
        <ul>
          {engineers.map((track) => (
            <li key={track.slug}>
              <Link href={`/roles/${track.slug}/`}>
                <strong>{track.title}</strong>
                <span>{track.job}</span>
                <span className="role-tiles">{track.lessons.map((l) => <DoneMark key={l.id} slug={l.id} />)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="more-ways wrap" aria-label="More to explore">
        <Link href="/jobs/"><strong>Role board</strong><span>{jobs.length} roles, by field and platform</span></Link>
        <Link href="/repos/"><strong>Repos, explained</strong><span>{repos} open projects, in plain words</span></Link>
        <Link href="/foundations/"><strong>Foundations</strong><span>21 modules, from a first neuron to agents</span></Link>
      </section>
    </>
  );
}
