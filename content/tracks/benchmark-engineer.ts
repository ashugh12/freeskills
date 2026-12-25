import type { Track } from "../types";

const c = "2026-12-25";
const abc = { title: "Best practices for building rigorous agentic benchmarks", by: "Zhu et al., arXiv", url: "https://arxiv.org/abs/2507.02825", checked: c };
const swe = { title: "Introducing SWE-bench Verified", by: "OpenAI", url: "https://openai.com/index/introducing-swe-bench-verified/", checked: c };
const bars = { title: "Adding error bars to evals", by: "Evan Miller, arXiv", url: "https://arxiv.org/pdf/2411.00640" };
const stats = { title: "A statistical approach to model evaluations", by: "Anthropic", url: "https://www.anthropic.com/engineering/statistical-approach-to-model-evals", checked: c };
const terminal = { title: "Terminal-Bench", by: "arXiv, 2026", url: "https://arxiv.org/html/2601.11868v1" };

export const benchmarks: Track = {
  slug: "benchmark-engineer",
  title: "Benchmark engineer",
  short: "Benchmarks",
  job: "Build the shared tests that the whole field uses to compare models.",
  basics: ["agentic-ai", "introduction-to-mlops"],
  keys: [
    { term: "Benchmark", def: "A fixed set of tasks and rules, so different systems can be compared fairly." },
    { term: "Validity", def: "Whether the score measures the skill you say it measures." },
    { term: "Baseline", def: "The score of something simple or lazy. Every result is read against it." },
    { term: "Reference solution", def: "A known answer that passes. It proves the task can be solved." },
    { term: "Fail-to-pass", def: "Tests that fail before the fix and pass after it. They prove the problem was solved." },
    { term: "Pass-to-pass", def: "Tests that pass before and after. They prove nothing else was broken." },
    { term: "Contamination", def: "Test content the model saw in training. The score then measures memory." },
    { term: "Held-out set", def: "Tasks kept private, so nobody can train or tune on them." },
    { term: "Saturation", def: "When top systems score so high that the benchmark can no longer separate them." },
    { term: "Confidence interval", def: "The range the true score probably lies in. Small benchmarks have wide ones." },
    { term: "Scaffold", def: "The harness around the model. Change it and the score changes too." },
    { term: "Leaderboard", def: "A ranking of results. It is only useful when everyone ran the same setup." },
  ],
  lessons: [
    {
      slug: "what-it-measures",
      title: "What does it really measure?",
      gist: "A benchmark is a claim about a skill. Your job is to make the claim true.",
      outcome: "State what a score means, and rule out easier explanations.",
      lesson: [
        { title: "Write the claim first", text: "Finish this sentence before collecting any data: **'a system that scores higher is better at …'** If the ending is vague, such as 'reasoning', make it narrower until two people would pick the same tasks." },
        { title: "Try to win by cheating", text: "Run lazy strategies: always answer yes, return nothing, copy the question. In the sample, always saying yes scores 78%. **A score of 80% there means almost nothing.** Always publish these baselines." },
        { title: "Look for shortcuts", text: "Models use clues you did not notice: the longest option is right, or file names give away the answer. **Remove the question and see if the answer can still be guessed.**" },
        { title: "Leave room at the top", text: "If today's best system scores 95%, the benchmark is **already finished**. Aim for tasks that experts solve reliably and current systems mostly do not." },
      ],
      mistake: "Making tasks hard by making them unclear. Hard and confusing are different things.",
      read: [{ ...abc, why: "Shows that setup and reward flaws can distort results by up to 100% in relative terms, and gives a checklist." }],
      build: { task: "Pick a public benchmark and check whether its claim holds up.", done: ["You wrote its claim in one sentence", "You ran at least two lazy baselines", "You read 25 tasks and listed the flawed ones"] },
      quiz: [
        { q: "A trivial strategy scores 78%. A new model scores 80%. What can you say?", options: ["The model is excellent", "Very little about its skill", "The strategy is a good model"], answer: 1, why: "Most of that score can be had without any skill at all." },
        { q: "What makes a task good and hard?", options: ["Experts succeed and current systems struggle", "Nobody can agree on the answer", "The wording is confusing"], answer: 0, why: "Disagreement between experts means the task is broken, not hard." },
      ],
    },
    {
      slug: "building-tasks",
      title: "Building tasks that hold up",
      gist: "Every task needs proof that it can be solved, and proof that wrong answers fail.",
      outcome: "Build a task and check it from both sides.",
      lesson: [
        { title: "The parts of a task", text: "An instruction, a starting environment, a grader and a reference solution. **If the reference solution does not pass, the task is not ready.**" },
        { title: "Fail before, pass after", text: "Coding benchmarks such as SWE-bench use this rule. Some tests must **fail before the fix and pass after it**. Others must pass both times, to show that nothing else broke. Run each several times to catch unreliable tests." },
        { title: "Say what you test", text: "The grader may only check **what the instruction asks for**. In a review of SWE-bench samples, 61% were flagged for tests that could reject correct solutions, and 38% for unclear descriptions." },
        { title: "Get other people to try", text: "Ask two experts to solve and judge each task without talking. **If they disagree, rewrite it.** SWE-bench Verified had three developers label every sample." },
      ],
      mistake: "Writing the grader from your own solution. It will reject every correct answer that looks different.",
      read: [{ ...swe, why: "An honest account of what was wrong with a famous benchmark and how it was cleaned up." }, { ...terminal, why: "Look at section 2 for how a newer agent benchmark builds and verifies tasks." }],
      build: { task: "Create 10 tasks from real bugs in an open source project.", done: ["Each has fail-to-pass and pass-to-pass tests, run five times", "Two people solved each one from the instruction alone", "A second, different correct solution also passes"] },
      quiz: [
        { q: "A test passes before the fix as well as after it. What does it show?", options: ["The fix works", "Nothing about the fix, but it can catch new breakage", "The task is invalid"], answer: 1, why: "It is a pass-to-pass test. You also need one that fails first." },
        { q: "A correct solution fails because it uses a different function name that was never specified. What is wrong?", options: ["The solution", "The model", "The task, because it tests something it did not ask for"], answer: 2, why: "Either say it in the instruction or stop testing for it." },
      ],
    },
    {
      slug: "error-bars",
      title: "Scores with error bars",
      gist: "A score without its uncertainty is half a result.",
      outcome: "Say whether one system is really better than another.",
      lesson: [
        { title: "Your tasks are a sample", text: "You tested 200 tasks out of the thousands you could have written. Another 200 would give a different score. **The interval shows how different it could be.**" },
        { title: "Size matters more than you think", text: "To halve the uncertainty you need **four times as many tasks**. At 50 tasks, 70% and 74% cannot be told apart. Decide what difference you care about first, then choose the size." },
        { title: "Compare on the same tasks", text: "Both systems find the same tasks hard, so look at **the difference on each task**. This cancels much of the noise and can show a real gap that two separate intervals hide." },
        { title: "Beware of groups", text: "Ten questions about one document are not ten independent facts. If you treat them that way, **your error bars come out too small**. Group them by document when you calculate." },
      ],
      mistake: "Ranking systems by a tenth of a point. If the intervals overlap heavily, do a paired comparison before you claim a winner.",
      read: [{ ...stats, why: "A short summary of the five main recommendations." }, { ...bars, why: "The full paper with formulas, for when you need them." }],
      build: { task: "Take results from two systems and report the comparison properly.", done: ["Both scores have a 95% interval", "The difference is calculated task by task", "You state how many tasks would detect a 3-point gap"] },
      quiz: [
        { q: "You have 100 tasks and want half the uncertainty. How many do you need?", options: ["400", "200", "150"], answer: 0, why: "Uncertainty shrinks with the square root of the number of tasks." },
        { q: "Why compare two systems on the same tasks?", options: ["It costs less", "It makes both scores higher", "It cancels noise caused by some tasks being harder"], answer: 2, why: "Differences on each task are less noisy than two separate averages." },
      ],
    },
    {
      slug: "contamination",
      title: "Keeping a benchmark alive",
      gist: "A public benchmark starts to age the day you release it.",
      outcome: "Protect a benchmark from leaks, gaming and old age.",
      lesson: [
        { title: "Leaks happen", text: "Public tasks end up in training data. The model may then **remember the answer instead of working it out**. Word overlap, as in the sample, catches direct copies but not rewrites or translations." },
        { title: "Slow it down", text: "Keep part of the set private and compare it with the public part. **A large gap between the two is a warning.** Add new tasks over time, and record the date each was written." },
        { title: "Report the whole setup", text: "For agents, you measure the model **and the scaffold around it**. Publish the model version, prompts, tools, step limits, attempts and cost. Without them, nobody can compare results fairly." },
        { title: "Version it and retire it", text: "You will find broken tasks after release. Fix them, raise the version, and **never mix scores from different versions**. When the top systems bunch together, say so and build the next one." },
      ],
      mistake: "Quietly fixing tasks after release. Every earlier score is now wrong and nobody knows.",
      read: [{ ...abc, why: "Use its checklist on your own benchmark before release." }],
      build: { task: "Write the release page for the tasks you built earlier.", done: ["It states the claim, baselines, known flaws and version", "At least 20% of tasks are private", "Someone else reproduced one of your scores from the page alone"] },
      quiz: [
        { q: "A model scores 90% on public tasks and 60% on private ones of the same difficulty. What is likely?", options: ["It saw the public tasks in training", "The private tasks are broken", "Random noise"], answer: 0, why: "A large gap at equal difficulty points to contamination." },
        { q: "Two teams ran the same model with different scaffolds. Can you compare the scores as model scores?", options: ["Yes, the model is the same", "No, the scaffold is part of what was measured", "Only if both are above 50%"], answer: 1, why: "Tools, prompts and limits can change the result a lot." },
      ],
    },
  ],
  opportunity: {
    titles: ["Research engineer, benchmarks", "AI benchmark engineer", "Research engineer, evaluation", "AI data or task engineer"],
    asks: ["Designing tasks with subject experts", "Reliable systems for running many models", "Careful grading and quality control", "Clear writing about what a score means"],
    waysIn: ["Release a small benchmark on a subject you know better than most", "Find and report broken tasks in a public benchmark", "Contract work writing and reviewing tasks teaches the craft"],
    example: { title: "Research Engineer, Benchmarks", by: "HUD", url: "https://jobs.ashbyhq.com/hud/c5252f0e-fd1d-41cf-b803-b0ce1fe4cea1", checked: c, note: "Work with experts to define tasks, and build the system that runs them." },
  },
  project: {
    task: "Release a small benchmark for one narrow agent skill that you know well.",
    done: ["50 or more tasks, each solved by a reference solution", "Lazy baselines and at least three real systems, all with error bars", "A private set that is compared with the public one", "A page of known limits, written by you"],
  },
};
