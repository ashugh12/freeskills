import "@/app/styles/prompts.css";
import { FirstWords } from "@/components/FirstWords";
import { jobWords } from "@/content/first-words";
import type { Metadata } from "next";
import { PromptDo } from "@/components/PromptBits";
import { JobSkill } from "@/components/JobSkill";
import { Ready } from "@/components/Ready";
import { audit, checks, readyGroups } from "@/content/ready";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Make your app production ready: ${checks.length} prompts`, description: `One prompt that finds what is missing, then ${checks.length} prompts to repair it: security, speed, design, growth and backups. Each says how to prove it works and when to skip it.`, ...shareCard("production"), alternates: { canonical: `${site.url}/prompts/production/` } };
export default function Page() {
  return (
    <div className="methods-page ready wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], ["Ready for real users", "/prompts/production/"]]} />
      <h1>Make your app ready for real users</h1>
      <p className="lead">&ldquo;Make it production ready&rdquo; is too vague for any AI. Begin with this one prompt. It looks at your code and tells you which five points matter for you.</p>
      <FirstWords words={jobWords["production-ready"]} />
      <section className="ready-first" aria-labelledby="audit"><h2 id="audit">First, find out what is missing</h2><pre>{audit}</pre><PromptDo text={audit} name="Find out what is missing" from="production" /></section>
      <h2 className="ready-then">Then repair one thing at a time</h2>
      <Ready checks={checks} groups={readyGroups} />
      <JobSkill name="production-ready" />
    </div>
  );
}
