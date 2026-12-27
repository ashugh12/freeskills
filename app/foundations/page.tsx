import type { Metadata } from "next";
import { site } from "@/lib/site";
import Link from "@/components/Go";
import { DoneMark, PathMap, StartButton } from "@/components/Progress";
import { modules, outline, stages, totalHours } from "@/content";

export const metadata: Metadata = {
  title: "AI foundations: 21 free modules, from neuron to agent",
  alternates: { canonical: `${site.url}/foundations/` },
  description: "21 modules from your first neuron to an agent in production. Learn the keywords first, then the depth.",
};

export default function Foundations() {
  const number = new Map(modules.map((m) => [m.slug, m.number]));
  return (
    <>
      <section className="hero wrap">
        <div>
          <h1>Frontier AI engineer: the foundations</h1>
          <p className="lead">
            {modules.length} modules, from your first neuron to an agent running in production. Do them all in order, or only the ones your role needs.
          </p>
          <StartButton outline={outline} />
          <p className="fine">You need basic Python. No account needed.</p>
        </div>
        <PathMap outline={outline} />
      </section>

      <section className="syllabus wrap" id="syllabus" aria-labelledby="syllabus-title">
        <h2 id="syllabus-title">Syllabus</h2>
        <p className="muted">About {totalHours} hours in total, including projects. Hours are estimates, and the long video courses are extra.</p>
        {stages.map((stage) => (
          <section className="stage" key={stage.id} id={stage.id} aria-labelledby={`${stage.id}-title`}>
            <div className="stage-head">
              <h3 id={`${stage.id}-title`}>{stage.title}</h3>
              <p>{stage.summary}</p>
              <p className="muted">{stage.modules.reduce((n, m) => n + m.hours, 0)} hours</p>
            </div>
            <div className="rows">
              {stage.modules.map((m) => (
                <details key={m.slug}>
                  <summary>
                    <DoneMark slug={m.slug} />
                    <span className="row-number">{number.get(m.slug)}</span>
                    <span className="row-title">{m.title}</span>
                    <span className="row-hours">{m.hours} h</span>
                  </summary>
                  <div className="row-body">
                    <p><b>You will be able to</b> {m.outcome.charAt(0).toLowerCase() + m.outcome.slice(1)}</p>
                    <p><b>Your task:</b> {m.build.task}</p>
                    <Link className="button small" href={`/learn/${m.slug}/`}>Open module</Link>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </section>

      <section className="finale wrap">
        <h2>Then choose a role</h2>
        <p>The foundations make you useful. An engineering role gives you one thing you do well, and a project that shows it.</p>
        <Link className="button quiet" href="/explore/roles/">See the roles</Link>
      </section>
    </>
  );
}
