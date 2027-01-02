import { FirstWords } from "@/components/FirstWords";
import { jobWords } from "@/content/first-words";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { JobSkill } from "@/components/JobSkill";
import { Methods } from "@/components/Methods";
import { methods, targets } from "@/content/evaluation";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `${methods.length} AI evaluation methods, compared`, description: "How to test AI answers, RAG, agents and robots. What each method asks, when to use it, when it misleads you, and a short free lesson for each.", ...shareCard("eval-engineer"), alternates: { canonical: `${site.url}/evaluation-methods/` } };
export default function Page() {
  return (
    <div className="methods-page wrap">
      <Trail to={[["Skills", "/tech/"], ["Evaluation methods", "/evaluation-methods/"]]} />
      <h1>How do you test an AI?</h1>
      <p className="lead">Say what you are testing, and see what fits. No method is enough alone. Most teams begin with people who read, then add a check in code.</p>
      <FirstWords words={jobWords["test-an-ai"]} />
      <Methods methods={methods} targets={targets} />
      <JobSkill name="test-an-ai" />
      <p className="job-other"><Link className="button" href="/tech/eval-engineer/">Learn evaluation, step by step</Link></p>
    </div>
  );
}
