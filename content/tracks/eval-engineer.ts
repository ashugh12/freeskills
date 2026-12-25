import type { Track } from "../types";

const c = "2026-12-25";
const demystify = { title: "Demystifying evals for AI agents", by: "Anthropic", url: "https://anthropic.com/engineering/demystifying-evals-for-ai-agents", checked: c };
const faq = { title: "AI evals: everything you need to know", by: "Hamel Husain and Shreya Shankar", url: "https://hamel.dev/blog/posts/evals-faq/", checked: c };
const judge = { title: "Judging LLM-as-a-judge", by: "Zheng et al., arXiv", url: "https://arxiv.org/pdf/2306.05685", checked: c };
const inspect = { title: "Inspect: tasks", by: "UK AI Security Institute", url: "https://inspect.aisi.org.uk/tasks.html", checked: c };
const stats = { title: "A statistical approach to model evaluations", by: "Anthropic", url: "https://www.anthropic.com/engineering/statistical-approach-to-model-evals", checked: c };

export const evals: Track = {
  slug: "eval-engineer",
  title: "Eval engineer",
  short: "Evals",
  job: "Find out whether an AI product really works, and stop it getting worse.",
  basics: ["agentic-ai", "observability-with-langsmith"],
  keys: [
    { term: "Task", def: "One test case, with an input and a clear idea of success." },
    { term: "Trial", def: "One attempt at a task. Run several, because the output changes each time." },
    { term: "Grader", def: "The thing that gives the score. It can be code, a model or a person." },
    { term: "Transcript", def: "The full record of an attempt: messages, tool calls and results. Also called a trace." },
    { term: "Outcome", def: "What actually changed in the world, whatever the agent claims." },
    { term: "Error analysis", def: "Reading real transcripts, naming what went wrong and counting it." },
    { term: "LLM judge", def: "A model used as a grader. Useful for fuzzy qualities, once checked against people." },
    { term: "TPR and TNR", def: "How many real failures a judge catches, and how many good answers it lets pass." },
    { term: "Golden set", def: "Cases with trusted labels, used to check the graders and the system." },
    { term: "Capability eval", def: "A hard test that shows room to improve. It should start with a low score." },
    { term: "Regression eval", def: "A test of things that already work. It should stay close to 100%." },
    { term: "pass^k", def: "The chance that all k attempts succeed. It measures reliability." },
  ],
  lessons: [
    {
      slug: "error-analysis",
      title: "Start with real failures",
      gist: "Read transcripts before you write a single metric.",
      outcome: "Turn a pile of transcripts into a ranked list of what to fix.",
      lesson: [
        { title: "Reading comes first", text: "Generic scores such as 'helpfulness' tell you little about your product. **Your real failures are in your transcripts.** Husain and Shankar call this the most important activity in evals, and suggest reviewing at least 100." },
        { title: "Note the first mistake", text: "Write one plain sentence about each bad transcript. Focus on **the first thing that went wrong**, because later problems are often caused by it." },
        { title: "Group and count", text: "Sort your notes into five to ten named failures and count them. A few usually cause most of the trouble, so **the count is your to-do list**." },
        { title: "Then write tests", text: "Fix the obvious bugs right away. Build evals for **failures that are common, costly or likely to return**. Twenty to fifty tasks from real failures is a good start." },
      ],
      mistake: "Asking an LLM to sort the failures before you have read any. You will miss the problems it does not notice.",
      read: [{ ...faq, why: "A practical guide with a full section on error analysis." }],
      build: { task: "Review 100 transcripts from an AI product you use or built.", done: ["You labelled at least the first 30 without AI help", "Failures are grouped into no more than ten names, with counts", "You can say which one to fix first and why"] },
      quiz: [
        { q: "What do you record for a bad transcript?", options: ["Every problem in it", "Only the final answer", "The first thing that went wrong"], answer: 2, why: "Later errors often follow from the first one." },
        { q: "How many tasks do you need to begin?", options: ["20 to 50 from real failures", "At least 1,000", "One perfect task"], answer: 0, why: "Waiting for hundreds delays the feedback you need now." },
      ],
    },
    {
      slug: "graders",
      title: "Graders you can trust",
      gist: "Use code first, a model second, and check the model against people.",
      outcome: "Choose the right grader and prove that it agrees with experts.",
      lesson: [
        { title: "Three kinds", text: "Code is fast and exact, so use it for formats, facts and database checks. Models handle meaning and tone. People are slow and costly, so **use people to check the other two**." },
        { title: "Ask yes or no", text: "'Rate this from 1 to 5' gives you a cloud of 3s and 4s that nobody can explain. **Ask one clear question per grader**, such as 'does it promise a refund the policy does not allow?'" },
        { title: "Check the judge", text: "Label examples yourself and compare. Accuracy can fool you when failures are rare, so **track both rates**: real failures caught (TPR) and good answers left alone (TNR). Keep some labels aside for a final check." },
        { title: "Known weaknesses", text: "Judges can prefer **the first answer shown, or the longer one**. When comparing two answers, swap the order and ask again. Give the judge an 'unknown' option, so it does not have to guess." },
      ],
      mistake: "Changing the judge's prompt until it agrees with the same examples you wrote it from. Test on labels it has not seen.",
      read: [{ ...judge, why: "The study that measured position and length bias in LLM judges." }, { ...inspect, why: "An open source eval framework. See how it separates data, solver and scorer." }],
      build: { task: "Build one LLM judge for your most common failure and test it on 100 labelled examples.", done: ["The judge answers one yes or no question", "TPR and TNR are reported on examples you did not tune with", "You read every disagreement and decided who was right"] },
      quiz: [
        { q: "Only 5% of answers are bad. A judge that never complains is 95% accurate. What reveals the problem?", options: ["TPR, which is zero", "Its average score", "Its speed"], answer: 0, why: "It catches none of the real failures." },
        { q: "What is the best grader for 'is this valid JSON?'", options: ["An LLM judge", "Code", "A panel of experts"], answer: 1, why: "It is exact, instant and free." },
      ],
    },
    {
      slug: "agent-evals",
      title: "Evaluating agents",
      gist: "Grade what changed, over several attempts.",
      outcome: "Test an agent that takes different routes every time.",
      lesson: [
        { title: "Outcome before words", text: "An agent can say 'your flight is booked' when nothing was booked. **Check the database, not the message.** Read the transcript to learn why, but grade the outcome." },
        { title: "Do not grade the route", text: "Agents find valid paths you did not think of. Demanding an exact list of steps punishes good solutions. Only check the route for **things that must or must never happen**, such as asking before a payment." },
        { title: "Once is not enough", text: "pass@k is the chance that at least one of k attempts works, and it rises with k. pass^k is the chance that all of them work, and it falls. **For customers, pass^k is what they feel.**" },
        { title: "Start clean every time", text: "Each attempt needs its own fresh environment. Test both sides too: **cases where it should act, and cases where it should not**. Otherwise you train a system that always acts." },
      ],
      mistake: "Blaming the agent for a 0% task. When every attempt fails, suspect the task or the grader first.",
      read: [{ ...demystify, why: "Read this one first. It defines the words used in this track." }],
      build: { task: "Write 20 agent tasks that are graded on outcome, and run each one five times.", done: ["Every task has a reference solution that passes", "You report the average and pass^5", "At least five tasks check that the agent holds back"] },
      quiz: [
        { q: "An agent works 75% of the time. About how often do three attempts in a row all work?", options: ["75%", "42%", "98%"], answer: 1, why: "0.75 × 0.75 × 0.75 is about 0.42. That is pass^3." },
        { q: "The agent took an unusual route to the right result. How should you grade it?", options: ["Pass, if no rule was broken", "Fail, since the steps differ", "Half marks"], answer: 0, why: "Grade the outcome, plus any rules that truly matter." },
      ],
    },
    {
      slug: "evals-in-production",
      title: "Evals that run every day",
      gist: "An eval earns its place when it can stop a bad release.",
      outcome: "Use evals to decide what ships, and keep them honest over time.",
      lesson: [
        { title: "Two sets, two jobs", text: "Capability evals are hard and show where to improve. Regression evals are easy and **must stay near 100%**. When the agent masters a hard task, move it to the regression set." },
        { title: "Compare case by case", text: "Two averages can hide a lot. In the sample, the new version scores higher but breaks a case that must never fail. **Look at what was fixed and what broke**, not only the total." },
        { title: "Is it real or noise?", text: "With 50 tasks, a gain of three points may be luck. Run both versions on the same tasks, repeat them, and **report the uncertainty next to the score**." },
        { title: "Keep feeding it", text: "Users change, so yesterday's tests go stale. Sample live transcripts each week and **turn new failures into new tasks**. When a set reaches 100%, it can only warn you. It cannot guide you." },
      ],
      mistake: "Tuning the prompt on the eval set until it passes. Keep a separate set that nobody tunes on.",
      read: [{ ...stats, why: "Five simple habits that stop you from celebrating noise." }],
      build: { task: "Connect your evals to pull requests, with a rule for blocking a release.", done: ["A list of must-pass cases exists", "The report shows fixed and broken cases by name", "New failures from real use are added every week"] },
      quiz: [
        { q: "Your capability eval reaches 100%. What now?", options: ["Stop testing", "Move it to regression and find harder tasks", "Delete it"], answer: 1, why: "It still guards against slipping back, but no longer shows room to improve." },
        { q: "The average rises, but a must-pass case breaks. What do you do?", options: ["Ship it, the average is higher", "Remove the case", "Block the release"], answer: 2, why: "Some failures are not worth any gain in the average." },
      ],
    },
  ],
  opportunity: {
    titles: ["AI evaluation engineer", "Machine learning engineer, evals", "LLM evaluation engineer", "AI quality engineer"],
    asks: ["Solid Python, Git and Docker", "An LLM evaluation framework", "Judge calibration and failure analysis", "Basic statistics, such as confidence intervals"],
    waysIn: ["Publish an evaluation of a product people know", "Bring evals to the team you are already in, since few people own this", "Testing, data and support work all transfer well"],
    example: { title: "Machine Learning Engineer, Evals", by: "Nous Research", url: "https://nousresearch.com/careers/machine-learning-engineer-evals", checked: c, note: "Asks for 3+ years, including experience with evaluation." },
  },
  project: {
    task: "Run a full evaluation of a real AI product and publish what you found.",
    done: ["A failure list from at least 100 transcripts", "30 or more tasks with outcome graders", "One LLM judge with TPR and TNR on unseen labels", "One fix, with before and after results and their uncertainty"],
  },
};
