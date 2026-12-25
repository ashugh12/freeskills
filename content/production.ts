import type { Stage } from "./types";

const c = "2026-12-25";

export const production: Stage = {
  id: "production",
  title: "Production",
  summary: "See what your system does, measure it and ship changes safely.",
  modules: [
    {
      slug: "observability-with-langfuse",
      title: "Agent observability with Langfuse",
      hours: 5,
      outcome: "Trace every step of an agent and find the one that failed.",
      keys: [
        { term: "Trace", def: "The full record of one request." },
        { term: "Observation", def: "One step inside a trace, such as a model or tool call." },
        { term: "Session", def: "Several traces from the same conversation." },
        { term: "Flush", def: "Send what is waiting before the program exits." },
      ],
      lesson: [
        { title: "See every step", text: "A normal log tells you a request took nine seconds. **A trace tells you which of its twelve steps took eight of them.** For agents this is essential, because the same input can take a different route each time." },
        { title: "What gets recorded", text: "A trace is the full record of one request. Inside it, each search, model call and tool call is **recorded with its input, output, time and cost**, nested to show what called what. Langfuse is open source, and you can host it yourself or use its cloud version." },
        { title: "Add the useful labels", text: "Adding it is a small change. In the sample, a decorator records each function, and nesting follows the call order. **Add a user ID, a session ID and your prompt version**, because later you will want to ask 'did version 7 make this worse?'" },
        { title: "Protect people, then read", text: "Traces contain whatever your users typed. **Remove personal data before it is sent**, limit who can look, and set how long it is kept. Then make reading traces a habit. Twenty minutes with real ones each week will teach you more than a dashboard." },
      ],
      mistake: "Forgetting to flush in short scripts. The program exits before the traces are sent, and it looks as if tracing is broken.",
      watch: { title: "10 minute walkthrough of Langfuse", by: "Langfuse", url: "https://www.youtube.com/watch?v=2E8iTvGo9Hs", why: "A quick tour from the makers, so you know what the screens show before setting it up." },
      read: [{ title: "Get started with tracing", by: "Langfuse docs", url: "https://langfuse.com/docs/observability/get-started", checked: c, why: "Current setup steps and the keys you need." }],
      build: { task: "Trace your RAG app or agent, then use the traces to fix its slowest step.", done: ["Search, model and tool calls appear as nested steps", "You can filter by user and by prompt version", "You recorded before and after timings for one fix"] },
      quiz: [
        { q: "What does a trace show that a simple log does not?", options: ["The server's IP address", "Each step inside a request and how the steps relate", "The model's weights"], answer: 1, why: "The nesting shows which step called which, and where the time and money went." },
        { q: "Your script runs, but no traces arrive. What is a likely cause?", options: ["The script exited before sending them", "The model was too small", "Traces only work in notebooks"], answer: 0, why: "Traces are sent in the background. Call flush before a short script ends." },
        { q: "What should you do before sending traces?", options: ["Translate them to English", "Delete the timings", "Remove personal data"], answer: 2, why: "Inputs and outputs often contain private information." },
      ],
    },
    {
      slug: "observability-with-langsmith",
      title: "Observability using LangSmith",
      hours: 5,
      outcome: "Turn real failures into tests, and compare versions on them.",
      keys: [
        { term: "Dataset", def: "Saved examples you test against again and again." },
        { term: "Evaluator", def: "The check that scores each answer." },
        { term: "LLM as judge", def: "A model that grades. Check it against people first." },
        { term: "Trajectory", def: "The route an agent took to its answer." },
      ],
      lesson: [
        { title: "Pick one tool", text: "LangSmith covers similar ground to Langfuse and fits closely with LangChain and LangGraph, where setting environment variables is often enough. You can trace any Python function too, as the sample shows. Pick one tool for a project. **The skill carries over.**" },
        { title: "From failure to test", text: "Tracing tells you what happened. Evaluation tells you whether it was good. The two connect in a loop: **find a bad answer in a trace, add it to a dataset, fix the problem**, and run the whole dataset again to check you did not break something else." },
        { title: "The cheapest check that works", text: "Use the cheapest check that works. Code can check format, required facts and which tools were used. For tone or helpfulness you can use an LLM as a judge, but **compare its verdicts with human ones first**, because judges have their own biases, such as favouring longer answers." },
        { title: "Score the route too", text: "For agents, **look at the route as well as the answer**. An agent that gives the right reply after calling the wrong tool six times is a problem you want to catch now, not when the bill arrives." },
      ],
      mistake: "Trusting an LLM judge you have never checked. Label 50 examples yourself and see how often you agree.",
      watch: { title: "Agent trajectory: LangSmith evaluation, part 26", by: "LangChain", url: "https://www.youtube.com/watch?v=pvlT056DAHs", why: "Shows how to score the steps an agent took, not only its final answer." },
      read: [{ title: "LangSmith observability", by: "LangChain docs", url: "https://docs.langchain.com/langsmith/observability", checked: c, why: "The starting point for tracing, monitoring and evaluation." }, { title: "Tracing quickstart", by: "LangChain docs", url: "https://docs.langchain.com/langsmith/observability-quickstart.md", checked: c, why: "The exact settings needed to send your first trace." }],
      build: { task: "Create a dataset of 30 examples, at least 10 from real failures, and compare two versions of your app.", done: ["At least two checks are plain code", "Your LLM judge agrees with you on 80% or more of 50 labelled cases", "The report lists which examples got better and which got worse"] },
      quiz: [
        { q: "You find a bad answer in a trace. What is the best next step?", options: ["Delete the trace", "Add it to your test dataset, then fix it", "Switch models straight away"], answer: 1, why: "The failure becomes a permanent test, so it cannot quietly return." },
        { q: "What must you do before relying on an LLM judge?", options: ["Compare its verdicts with human ones", "Give it a persona", "Make it the same model as your app"], answer: 0, why: "Until you check agreement, its scores are just another opinion." },
        { q: "Why score the route an agent took?", options: ["Routes are easier to read", "The final answer never matters", "A right answer can hide waste or risky steps"], answer: 2, why: "Extra or wrong tool calls cost money and may cause harm next time." },
      ],
    },
    {
      slug: "introduction-to-mlops",
      title: "Introduction to MLOps",
      hours: 6,
      outcome: "Ship AI changes through a repeatable, reversible process.",
      keys: [
        { term: "Versioning", def: "Knowing exactly what produced an answer." },
        { term: "Release gate", def: "A check that can stop a bad version." },
        { term: "Rollback", def: "One step back to the last good version." },
        { term: "Drift", def: "Real inputs slowly moving away from what you tested." },
      ],
      lesson: [
        { title: "More things can change", text: "Software changes when you change the code. **An AI system also changes when the data, the model, the prompt or the users change.** MLOps is the set of habits that keeps this under control." },
        { title: "Three levels", text: "Google describes three levels. At level 0 everything is done by hand. At level 1 the training pipeline runs automatically. At level 2 changes to the pipeline itself are tested and released automatically. Most teams get plenty of value from level 1, so **do not build level 2 for a project with ten users**." },
        { title: "Version everything", text: "Version everything that affects the answer: code, data, model name, prompt and settings. **If you cannot say exactly what produced last Tuesday's answer, you cannot fix it.**" },
        { title: "A gate and a way back", text: "Put a gate in front of release. The sample refuses a more accurate version because it costs 40% more. Then release to a small share of users, watch, and **keep a one-step way back**. After launch, watch for drift, which means that real inputs slowly stop looking like the ones you tested." },
      ],
      mistake: "Changing the model, the prompt and the data in one release. When quality moves, you will not know why.",
      watch: { title: "An introduction to MLOps on Google Cloud", by: "Google Cloud Tech", url: "https://www.youtube.com/watch?v=6gdrwFMaEZ0", why: "The full lifecycle in one talk. The ideas apply to any cloud." },
      read: [{ title: "MLOps: continuous delivery and automation pipelines", by: "Google Cloud", url: "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning", checked: c, why: "The source of the three levels, and a good checklist for your own project." }],
      build: { task: "Run your evaluation set automatically on every pull request and block the merge when it gets worse.", done: ["A deliberately worse prompt is blocked", "Every answer in production can be traced to a version", "You practised a rollback and timed it"] },
      quiz: [
        { q: "What is drift?", options: ["Slow network connections", "Real inputs moving away from what you tested on", "Rounding errors in weights"], answer: 1, why: "Quality can fall even though nothing in your code has changed." },
        { q: "What should be versioned?", options: ["Only the code", "Only the model", "Code, data, model, prompt and settings"], answer: 2, why: "Any of them can change the answer." },
        { q: "Why change one thing per release?", options: ["So you know what caused a change in quality", "Because deployments are slow", "To keep the model small"], answer: 0, why: "If three things change together, you cannot tell which one to undo." },
      ],
    },
  ],
};
