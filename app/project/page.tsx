import type { Metadata } from "next";
import { site } from "@/lib/site";
import Link from "@/components/Go";

export const metadata: Metadata = {
  title: "Foundation project",
  description: "Build one agent that searches, acts, remembers and proves it works.",
  alternates: { canonical: `${site.url}/project/` },
};

const parts = [
  { need: "Answers from real documents, with sources", proof: "Recall@5 on at least 50 labelled questions", from: "retrieval-augmented-generation", name: "RAG" },
  { need: "Uses at least three tools, one through your own MCP server", proof: "A test for each tool, including bad input", from: "model-context-protocol", name: "MCP" },
  { need: "Asks a person before anything hard to undo", proof: "A run that pauses, restarts and continues once", from: "langgraph", name: "LangGraph" },
  { need: "Remembers useful facts and can correct them", proof: "A corrected fact is used in the next session", from: "agent-knowledge-base", name: "Knowledge base" },
  { need: "Records every step", proof: "A trace of one failure, and how you fixed it", from: "observability-with-langfuse", name: "Langfuse" },
  { need: "Cannot get worse without you noticing", proof: "A pull request blocked by your release gate", from: "introduction-to-mlops", name: "MLOps" },
];

export default function Project() {
  return (
    <div className="page wrap">
      <h1>Foundation project</h1>
      <p className="lead">Build a support agent for an open source project you use. It answers questions from the docs, looks things up, and drafts replies a person approves.</p>
      <p>The documents are public, the questions are real and anyone can check your work. You can choose another subject if it has those three qualities.</p>

      <h2>What it must do</h2>
      <div className="table" tabIndex={0} role="region" aria-label="Project requirements">
        <table>
          <thead><tr><th>Requirement</th><th>Proof</th><th>Module</th></tr></thead>
          <tbody>
            {parts.map((p) => (
              <tr key={p.need}><td>{p.need}</td><td>{p.proof}</td><td><Link href={`/learn/${p.from}/`}>{p.name}</Link></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Build it in this order</h2>
      <ol>
        <li>Collect 50 real questions from issues or forums, and write down the right answers. Remove names and private details.</li>
        <li>Build plain search with an answer step, and measure it. This is your baseline.</li>
        <li>Add tools and approval, one at a time. Run the 50 questions after each change.</li>
        <li>Add tracing and memory, then fix the three most common failures.</li>
        <li>Try to break it. Put instructions inside a document and check that nothing happens.</li>
      </ol>

      <h2>Write the report</h2>
      <p>Keep it to one page in your README. Include:</p>
      <ul>
        <li>What it does and who it is for, in two sentences</li>
        <li>A table comparing the baseline with the final version: quality, response time and cost per answer</li>
        <li>Three failures it still has</li>
        <li>One thing you tried that did not help</li>
      </ul>
      <p>Honest failures make the report more convincing, because they show that you measured.</p>
    </div>
  );
}
