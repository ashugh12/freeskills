import Link from "next/link";
import type { CSSProperties } from "react";
import { FieldIcon } from "@/components/FieldIcon";
import { DoneMark } from "@/components/Progress";
import { Mission } from "@/components/Mission";
import { fields } from "@/content/fields";
import { jobs, jobSources } from "@/content/jobs";
import { repoGroups } from "@/content/repos";
import { tracks } from "@/content/tracks";

export default function Home() {
  const count = (id: string) => jobs.filter((j) => j.field === id).length;
  const engineers = tracks.filter((t) => t.slug !== "ai-trainer");
  const repos = repoGroups.reduce((n, g) => n + g.repos.length, 0);
  return (
    <>
      <section className="home-hero wrap">
        <h1>Start with what you know</h1>
        <p className="lead">AI needs people who can teach it and catch its mistakes. Pick your field, follow the map, and see real roles on {Object.keys(jobSources).length} platforms.</p>
      </section>

      <section className="fields wrap" id="fields" aria-label="Fields">
        <ul>
          {fields.map((f, i) => (
            <li key={f.id} style={{ "--accent": f.color, "--i": i } as CSSProperties}>
              <Link href={`/fields/${f.id}/`}>
                <span className="field-tile"><FieldIcon id={f.id} /></span>
                <strong>{f.name}</strong>
                <span>{f.examples}</span>
                <span className="field-count">{count(f.id)} roles to explore</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="promise">A skill does not guarantee a job. It gives you a better chance, and everything here is free.</p>
      </section>

      <section className="try wrap" aria-labelledby="try">
        <div>
          <h2 id="try">Try the job in one minute</h2>
          <p>This is the heart of the work: read what the AI wrote, and catch the part that is wrong.</p>
          <p>If you enjoy it, choose your field and do the harder ones.</p>
        </div>
        <Mission id="mission/home" rounds={[fields[1].rounds[0], fields[3].rounds[1]]} />
      </section>

      <section className="roles wrap" id="roles" aria-labelledby="roles-title">
        <div className="roles-head">
          <h2 id="roles-title">Engineering roles</h2>
          <p>For people who code. Each has a map, 12 keywords, short lessons and a project.</p>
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
