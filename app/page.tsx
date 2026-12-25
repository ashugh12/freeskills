import Link from "next/link";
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

      <section className="how wrap" aria-labelledby="how">
        <h2 id="how">Every module works the same way</h2>
        <dl>
          <div><dt>Understand</dt><dd>A short lesson in plain language, with the mistake people usually make.</dd></div>
          <div><dt>Run</dt><dd>A small Python sample that has been run and checked. None needs a paid API key.</dd></div>
          <div><dt>Study</dt><dd>One video and one or two readings, mostly from the people who made the thing.</dd></div>
          <div><dt>Build</dt><dd>A task with clear conditions for when it is finished.</dd></div>
          <div><dt>Check</dt><dd>Three questions that explain the answer.</dd></div>
        </dl>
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
