export type Repo = {
  repo: string;
  what: string;
  /** Path of the one file or folder to open first. */
  first: string;
  /** Is `first` a folder? GitHub uses a different address for folders. */
  folder?: boolean;
  /** A question to answer while reading, so it is not just scrolling. */
  find: string;
  size: "An hour" | "A weekend" | "A longer project";
  licence: string;
  /** Anything a reader should know before relying on it. */
  note?: string;
};

export type RepoGroup = { id: string; title: string; repos: Repo[] };

export const reposChecked = "2026-12-25";

export const repoGroups: RepoGroup[] = [
  {
    id: "foundations", title: "Foundations",
    repos: [
      { repo: "karpathy/micrograd", what: "Backpropagation in under 100 lines, by Andrej Karpathy.", first: "micrograd/engine.py", find: "How does each operation remember the way to pass its gradient back?", size: "An hour", licence: "MIT" },
      { repo: "rasbt/LLMs-from-scratch", what: "Build a small GPT step by step, in notebooks with exercises and solutions.", first: "ch03/01_main-chapter-code/ch03.ipynb", find: "Where is the line that stops a token from seeing the future?", size: "A longer project", licence: "Apache 2.0" },
      { repo: "naivedyam1/llms", what: "The transformer paper written in plain C++, from the maths alone. No AI library.", first: "transformer.cpp", find: "The paper has one more step in the decoder's own attention. Which one is not in this code yet?", size: "An hour", licence: "None given", note: "Work in progress by one learner. On 30 December 2026 it did not compile yet and had no training step. Without a licence you may read it, but not copy it into your own work." },
      { repo: "huggingface/agents-course", what: "The source of Hugging Face's free agents course.", first: "units/en/unit1", folder: true, find: "What are the three steps that the agent repeats?", size: "A longer project", licence: "Apache 2.0" },
      { repo: "karpathy/nanochat", what: "Every stage of training a small chat model, in readable code.", first: "README.md", find: "What are the stages between raw text and a model that can chat?", size: "A longer project", licence: "MIT", note: "Reading is free, but a full training run needs rented GPUs. It replaces nanoGPT, which its author now calls deprecated." },
    ],
  },
  {
    id: "ai-trainer", title: "AI trainer",
    repos: [
      { repo: "harbor-framework/harbor", what: "The framework for building and running agent tasks.", first: "examples/tasks/hello-world", folder: true, find: "Which file does the agent read, and which file decides the score?", size: "An hour", licence: "Apache 2.0", note: "Then open the reward-hacking and llm-judge-example folders beside it." },
      { repo: "harbor-framework/terminal-bench", what: "Real, difficult agent tasks, each reviewed by people.", first: "CONTRIBUTING.md", find: "What makes a task hard for a good reason?", size: "A weekend", licence: "Apache 2.0" },
      { repo: "openai/simple-evals", what: "Contains HealthBench, where rubrics are used to grade medical answers.", first: "healthbench_eval.py", find: "How do rubric points turn into one score? Look for calculate_score.", size: "An hour", licence: "MIT", note: "It stopped adding new models and results in July 2025, but it is still a clear example of rubric grading." },
    ],
  },
  {
    id: "rl-environment-engineer", title: "RL environment engineer",
    repos: [
      { repo: "Farama-Foundation/Gymnasium", what: "The standard interface for RL environments.", first: "gymnasium/envs/toy_text/blackjack.py", find: "What can the agent see, and what is kept from it?", size: "An hour", licence: "MIT" },
      { repo: "meta-pytorch/OpenEnv", what: "Isolated environments for training agents, with a built-in tutorial.", first: "tutorial/01-environments.md", find: "Why does each environment run in its own container?", size: "A weekend", licence: "BSD 3-Clause" },
      { repo: "PrimeIntellect-ai/verifiers", what: "A library for LLM environments, with many small real examples.", first: "environments/alphabet_sort/alphabet_sort/taskset.py", find: "How does the reward give partial credit, and when does a task count as passed?", size: "A weekend", licence: "MIT" },
    ],
  },
  {
    id: "eval-engineer", title: "Eval engineer",
    repos: [
      { repo: "UKGovernmentBEIS/inspect_ai", what: "The UK AI Security Institute's evaluation framework.", first: "examples/theory_of_mind.py", find: "Which parts are the dataset, the solver and the scorer?", size: "An hour", licence: "MIT" },
      { repo: "UKGovernmentBEIS/inspect_evals", what: "A large library of finished evals built with Inspect.", first: "BEST_PRACTICES.md", find: "Which three rules does your own eval break?", size: "An hour", licence: "MIT" },
      { repo: "anthropics/courses", what: "Nine short notebooks on writing evals, from simple to model-graded.", first: "prompt_evaluations/README.md", find: "When is a code check enough, and when do you need a judge?", size: "A weekend", licence: "CC BY-NC 4.0", note: "Not for commercial use. Last updated in 2025, so some model names and code may be old." },
    ],
  },
  {
    id: "benchmark-engineer", title: "Benchmark engineer",
    repos: [
      { repo: "SWE-bench/SWE-bench", what: "The well-known benchmark built from real GitHub issues.", first: "swebench/harness/grading.py", find: "How are fail-to-pass and pass-to-pass combined into 'resolved'?", size: "An hour", licence: "MIT" },
      { repo: "sierra-research/tau2-bench", what: "Tests agents that must follow a policy while talking to a customer.", first: "data/tau2/domains/retail/policy.md", find: "Which rule would an agent be most tempted to break?", size: "A weekend", licence: "MIT" },
      { repo: "EleutherAI/lm-evaluation-harness", what: "A common tool for running many academic benchmarks the same way.", first: "docs/footguns.md", find: "Which mistake could quietly change your score?", size: "A weekend", licence: "MIT" },
    ],
  },
  {
    id: "agent-harness-engineer", title: "Agent harness engineer",
    repos: [
      { repo: "SWE-agent/mini-swe-agent", what: "A real coding agent whose main class is about 200 lines.", first: "src/minisweagent/agents/default.py", find: "How many different ways can the loop stop?", size: "An hour", licence: "MIT" },
      { repo: "modelcontextprotocol/servers", what: "Reference MCP servers, written to teach.", first: "src/time/src/mcp_server_time/server.py", find: "What happens when the model sends a timezone that does not exist?", size: "An hour", licence: "MIT and Apache 2.0", note: "Made as examples, not for production use." },
    ],
  },
  {
    id: "open-source", title: "Open source",
    repos: [
      { repo: "ashugh12/freeskills", what: "The code behind this website. Small enough to finish, real enough to learn from.", first: "lib/progress.ts", find: "You press 'Mark as finished' on a lesson. How does the map on another page know?", size: "An hour", licence: "MIT", note: "Found something to improve? This is a good place for your first pull request." },
    ],
  },
];

export const repoUrl = (r: Repo) => `https://github.com/${r.repo}`;
export const firstUrl = (r: Repo) => `${repoUrl(r)}/${r.folder ? "tree" : "blob"}/HEAD/${r.first}`;
