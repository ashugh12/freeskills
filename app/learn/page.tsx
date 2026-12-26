import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FieldIcon } from "@/components/FieldIcon";
import { BranchTiles } from "@/components/Branches";
import { ForYou } from "@/components/ForYou";
import { DoneMark } from "@/components/Progress";
import { Continue } from "@/components/HomeMap";
import { cards } from "@/content/cards";
import { branchTiles } from "@/lib/branch-tiles";
import { fields } from "@/content/fields";
import { jobs } from "@/content/jobs";
import { repoGroups } from "@/content/repos";
import { site } from "@/lib/site";
import { fieldSteps, trackSteps } from "@/lib/steps";
import { isEngineering, tracks } from "@/content/tracks";

export const metadata: Metadata = {
  title: "Find what to learn next",
  description: "Answer four questions and get a short plan: free lessons, certificates, hackathons and paid work that fit you. Or browse free maps for five fields and four AI engineering roles, plus open source, repos explained and foundations.",
  alternates: { canonical: `${site.url}/learn/` },
};

export default function Learn() {
  const count = (id: string) => jobs.filter((j) => j.field === id).length;
  const engineers = tracks.filter((t) => isEngineering(t.slug));
  const repos = repoGroups.reduce((n, g) => n + g.repos.length, 0);
  return (
    <>
      <Continue maps={[
        ...fields.map((f) => ({ id: f.id as string, name: f.name, color: f.color, steps: fieldSteps(f).map(({ id, title, href }) => ({ id, title, href })) })),
        ...tracks.map((t) => ({ id: t.slug, name: t.title, color: "#17171b", steps: trackSteps(t).map(({ id, title, href }) => ({ id, title, href: href?.startsWith("#") ? `/roles/${t.slug}/${href}` : href })) })),
      ]} />

      <ForYou cards={cards} tiles={branchTiles}>
      <section className="start-here wrap" aria-labelledby="start-here">
        <Link href="/roles/everyday-ai/">
          <span className="start-pile" aria-hidden="true"><i>Your week, planned</i><i>That email, sent</i><i>The sheet, fixed</i></span>
          <span className="start-words">
            <strong id="start-here">New to AI? Use it every day</strong>
            <span>Six short lessons with ChatGPT, Claude or Gemini. Each one finishes a real task. No coding.</span>
          </span>
        </Link>
      </section>

      <section className="tech-door wrap" id="tech" aria-labelledby="tech-title">
        <h2 id="tech-title">Tech and engineering</h2>
        <p>{branchTiles.length} branches, five trusted sources each. <Link href="/tech/">See them all</Link></p>
        <BranchTiles tiles={branchTiles} small />
      </section>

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
        <Link href="/roles/open-source/"><strong>Open source</strong><span>Read big codebases and get pull requests merged</span></Link>
        <Link href="/earn/"><strong>Earn</strong><span>Build something people pay for</span></Link>
        <Link href="/jobs/"><strong>Role board</strong><span>{jobs.length} roles, by field and platform</span></Link>
        <Link href="/repos/"><strong>Repos, explained</strong><span>{repos} open projects, in plain words</span></Link>
        <Link href="/foundations/"><strong>Foundations</strong><span>21 modules, from a first neuron to agents</span></Link>
        <Link href="/platforms/"><strong>Platforms</strong><span>What to know before you sign up</span></Link>
      </section>
      </ForYou>
    </>
  );
}
