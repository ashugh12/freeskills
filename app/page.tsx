import Link from "next/link";
import { Figure } from "@/components/Figures";
import { DoneMark, PathMap, StartButton } from "@/components/Progress";
import { modules, outline, stages, totalHours } from "@/content";

export default function Home() {
  const number = new Map(modules.map((m) => [m.slug, m.number]));
  return (
    <>
      <section className="hero wrap">
        <div>
          <h1>Become a frontier AI engineer</h1>
          <p className="lead">
            {modules.length} modules in the right order, from your first neuron to an agent running in production. Free, with something to build at every step.
          </p>
          <StartButton outline={outline} />
          <p className="fine">You need basic Python. No account needed.</p>
        </div>
        <PathMap outline={outline} />
      </section>

      <section className="try wrap" aria-labelledby="try">
        <div>
          <h2 id="try">You learn it by using it</h2>
          <p>This is from module 1. Drag the slider until training breaks, and you will remember what a learning rate does.</p>
          <p>Every module then gives you code to run, a video and a reading, something to build, and three questions to check yourself.</p>
        </div>
        <Figure slug="introduction-to-deep-learning" />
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
        <h2>Finish with one project worth showing</h2>
        <p>Combine search, tools, memory, tracing and tests into a single agent, with a report that proves it works.</p>
        <Link className="button quiet" href="/project/">See the final project</Link>
      </section>
    </>
  );
}
