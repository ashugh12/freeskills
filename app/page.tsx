import Link from "next/link";
import { Figure } from "@/components/Figures";
import { DoneMark, PathMap } from "@/components/Progress";
import { modules, outline } from "@/content";
import { tracks } from "@/content/tracks";

export default function Home() {
  return (
    <>
      <section className="home-hero wrap">
        <h1>Learn a skill people are hiring for</h1>
        <p className="lead">Pick a role. Learn the 20% that matters first, go deeper step by step, then find the opportunity. Free, with no account.</p>
      </section>

      <section className="roles wrap" id="roles" aria-labelledby="roles-title">
        <div className="roles-head">
          <h2 id="roles-title">Pick a role</h2>
          <p>AI training is open to experts in any field. The other four are engineering jobs behind AI agents.</p>
        </div>
        <ul>
          {tracks.map((track) => (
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

      <section className="try wrap" aria-labelledby="try">
        <div>
          <h2 id="try">Small pieces, in the right order</h2>
          <ol className="method">
            <li><b>The 20%.</b> Twelve keywords help you follow most conversations about the job.</li>
            <li><b>The depth.</b> A few short lessons, with <mark>the line to remember</mark> highlighted.</li>
            <li><b>The proof.</b> One project you can show.</li>
            <li><b>The opportunity.</b> Which titles to search for, and what employers ask.</li>
          </ol>
          <p>You also learn by moving things. Try this one from the eval role.</p>
        </div>
        <Figure slug="eval-engineer/agent-evals" />
      </section>

      <section className="base wrap" aria-labelledby="base">
        <div>
          <h2 id="base">Missing the basics?</h2>
          <p>The foundations cover {modules.length} modules, from your first neuron to an agent in production. Each role tells you which ones it needs.</p>
          <Link className="button quiet" href="/foundations/">Open the foundations</Link>
        </div>
        <PathMap outline={outline} />
      </section>
    </>
  );
}
