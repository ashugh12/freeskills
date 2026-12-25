import type { Track } from "../types";

const c = "2026-12-25";
const prbench = { title: "PRBench: large-scale expert rubrics", by: "Scale AI, arXiv", url: "https://arxiv.org/pdf/2511.11562", checked: c };
const rar = { title: "Rubrics as rewards", by: "arXiv, 2025", url: "https://arxiv.org/html/2507.17746v2", checked: c };
const tb = { title: "Terminal-Bench contributing guide", by: "Harbor framework, GitHub", url: "https://github.com/harbor-framework/terminal-bench/blob/main/CONTRIBUTING.md", checked: c };
const harborGuide = { title: "Harbor: task overview", by: "Harbor docs", url: "https://docs.harborframework.com/tasks/overview", checked: c };
const judge = { title: "Judging LLM-as-a-judge", by: "Zheng et al., arXiv", url: "https://arxiv.org/pdf/2306.05685", checked: c };
const legit = { title: "Are AI training jobs legit?", by: "AI Training Pay", url: "https://www.aitrainingpay.com/guides/are-ai-training-jobs-legit", checked: c };
const outlier = { title: "Frequently asked questions", by: "Outlier", url: "https://outlier.ai/faq", checked: c };

export const trainer: Track = {
  slug: "ai-trainer",
  title: "AI trainer",
  short: "AI training",
  job: "Use what you know, in any profession, to teach and test AI models.",
  needs: "You need real knowledge of one field, such as law, medicine, finance, a language or code. Only lesson 5 needs coding.",
  basics: [],
  keys: [
    { term: "Human data", def: "Examples, ratings and tests made by people to improve a model." },
    { term: "Prompt", def: "The question or task given to the model." },
    { term: "Demonstration", def: "An ideal answer, written by you, for the model to copy." },
    { term: "Preference", def: "Choosing the better of two answers and saying why." },
    { term: "Rubric", def: "A checklist for scoring an answer. Each line is judged yes or no." },
    { term: "Weight", def: "How much a rubric line counts. Bad behaviour gets a minus." },
    { term: "Justification", def: "Your short, specific reason for a rating. Reviewers read this closely." },
    { term: "Ground truth", def: "The answer known to be right, with a source to prove it." },
    { term: "Atomic", def: "One line checks one thing. If it contains 'and', split it." },
    { term: "Agreement", def: "How often two experts reach the same verdict. Low agreement means unclear rules." },
    { term: "Harbor", def: "An open framework for building and running agent tasks with automatic checks." },
    { term: "Oracle and nop", def: "Two test runs in Harbor. The reference solution must pass, and doing nothing must fail." },
  ],
  lessons: [
    {
      slug: "how-models-learn",
      title: "How people teach models",
      gist: "Almost all AI training work is one of four things: show, compare, score or test.",
      outcome: "Recognise any project type within a minute of reading its guidelines.",
      lesson: [
        { title: "Show", text: "You write the ideal answer and the model learns to copy it. **Your answer becomes the standard**, so a small mistake is taught many times over." },
        { title: "Compare", text: "You see two answers, pick the better one and explain why. The reason matters as much as the choice, because **it shows that you judged the content and not the style**." },
        { title: "Score", text: "You write a rubric, and other people or models use it to grade thousands of answers. **Good rubrics are one of the most useful skills here**, since one rubric can be used again and again." },
        { title: "Test", text: "You build a task with an automatic check, often for agents that use a computer. This takes the most skill, and it leads towards **the RL environment and benchmark roles** on this site." },
      ],
      mistake: "Starting work before reading all of the guidelines. Each project has its own rules, and they beat your habits.",
      read: [{ ...rar, why: "Shows how rubrics written for one question become a training signal. Read the introduction." }],
      build: { task: "Take one question from your own field and turn it into all four kinds of data.", done: ["The ideal answer has a source for each fact", "The comparison has a reason of two sentences or fewer", "Someone in your field agrees with your choices"] },
      quiz: [
        { q: "You must pick the better of two answers and explain it. What kind of work is this?", options: ["Compare", "Show", "Test"], answer: 0, why: "This is preference data." },
        { q: "A project's guidelines disagree with how you normally work. What do you follow?", options: ["Your habits", "Whatever is faster", "The guidelines"], answer: 2, why: "The data is only useful if everyone follows the same rules." },
      ],
    },
    {
      slug: "hard-prompts",
      title: "Writing prompts that test a model",
      gist: "A good prompt is hard for the model, fair to an expert, and has one right answer.",
      outcome: "Write questions from your field that current models get wrong for a real reason.",
      lesson: [
        { title: "Use real work", text: "The best prompts come from your week, not from a textbook. **Think of a mistake a junior colleague would make**, then build a question around it." },
        { title: "Hard, not tricky", text: "Difficulty should come from several steps, conflicting facts or a rule with exceptions. **Riddles and hidden information do not count.** If an expert would call it unfair, rewrite it." },
        { title: "Give everything needed", text: "Include the dates, place, numbers and format. Someone with the right knowledge should **reach one answer without asking you anything**." },
        { title: "Test it several times", text: "Models are not consistent, so one failure proves little. **Run it at least four times.** Then check that the model is wrong because of the skill you are testing, and not because your question was unclear." },
      ],
      mistake: "Copying questions from exams or websites. The model may have seen them, and you may not have the right to use them.",
      read: [{ ...tb, why: "A clear standard for good tasks: real, hard for the right reason, and checkable." }],
      build: { task: "Write five prompts from your field and test each one on two models, four times.", done: ["Another expert reaches the same answer to each prompt", "At least two fail more than half of the time", "For each failure, you can name the step that went wrong"] },
      quiz: [
        { q: "A model fails because you forgot to say which country's tax law applies. Is this a good hard prompt?", options: ["Yes, the model failed", "No, the prompt is unclear", "Yes, if it fails four times"], answer: 1, why: "The failure tests your wording, not the model's skill." },
        { q: "Where do the best prompts come from?", options: ["Exam websites", "Another AI model", "Real problems in your own work"], answer: 2, why: "They are new to the model and you know what a right answer looks like." },
      ],
    },
    {
      slug: "rubrics",
      title: "Writing rubrics",
      gist: "Each line checks one thing, and two strangers would mark it the same way.",
      outcome: "Write a rubric that another person can use without asking you a question.",
      lesson: [
        { title: "One line, one check", text: "'Accurate and well explained' is two checks. Split it. **Each line must have a yes or no answer.**" },
        { title: "Write it for a stranger", text: "'Gives the correct limit' forces the grader to know the limit. **'States that the limit is 30 days'** can be marked by anyone." },
        { title: "Weigh what matters", text: "In PRBench, experts gave each line a weight from +10 for critical to −10 for seriously harmful. **Facts and safety should outweigh politeness.** If everything is important, nothing is." },
        { title: "Punish real mistakes", text: "Add minus lines for errors that experts see often, such as inventing a rule. Then **test the rubric on a good answer and a bad one**. If their scores are close, the rubric is not doing its job." },
      ],
      mistake: "Describing your own answer line by line. A different but correct answer should also get full marks.",
      read: [{ ...prbench, why: "Read how 182 experts wrote and checked more than 19,000 rubric lines. The design rules are the useful part." }],
      build: { task: "Write a rubric of 10 to 15 lines for one of your prompts.", done: ["Two people score the same answer and agree on at least 9 of every 10 lines", "A strong and a weak answer score at least 40 points apart out of 100", "At least two lines carry a minus weight"] },
      quiz: [
        { q: "Which rubric line is best?", options: ["The answer is correct and clear", "States that notice must be given within 14 days", "Shows good legal knowledge"], answer: 1, why: "It checks one thing and needs no expert to mark it." },
        { q: "A polite answer with a dangerous error scores 80%. What is wrong?", options: ["The weights", "The model", "Nothing"], answer: 0, why: "A serious error should cost far more than politeness earns." },
      ],
    },
    {
      slug: "judging-answers",
      title: "Judging answers and explaining why",
      gist: "Pick the better answer for the reader, then prove it with one specific reason.",
      outcome: "Rate answers in a way that reviewers trust.",
      lesson: [
        { title: "Follow an order", text: "Check the instructions first, then facts, then safety, then clarity. **A well-written wrong answer is still wrong.**" },
        { title: "Watch your own bias", text: "Longer answers look better. So do confident ones, and the first one you read. **Read the second answer first sometimes**, and check facts before you form an opinion." },
        { title: "Be specific", text: "'A is more helpful' says nothing. **Quote the part that decided it**: 'B says the limit is 60 days. The policy says 30.' One precise sentence beats a paragraph." },
        { title: "Agreement can be luck", text: "If two people choose A most of the time, they will often agree by accident. Kappa removes that luck. **In the sample, 80% agreement is only a kappa of 0.52.** When it is low, fix the guidelines first." },
      ],
      mistake: "Rating from memory. Look up every fact that decides the result, even in your own field.",
      read: [{ ...judge, why: "Shows that AI judges prefer longer answers and earlier positions. People can share these habits." }],
      build: { task: "Compare 20 pairs of AI answers in your field and have a colleague do the same ones.", done: ["Every choice has a one-sentence reason that quotes the answer", "You calculated agreement and kappa", "You discussed each disagreement and wrote one new rule"] },
      quiz: [
        { q: "Which justification is strongest?", options: ["A feels more professional", "A is longer and more detailed", "B gives a dose above the label's maximum"], answer: 2, why: "It is specific, it can be checked and it decides the result." },
        { q: "Two raters agree 80% of the time, but kappa is low. What does that suggest?", options: ["Much of the agreement could be luck", "They cheated", "The task is finished"], answer: 0, why: "When one choice is very common, people agree often by chance." },
      ],
    },
    {
      slug: "harbor-tasks",
      title: "Building agent tasks with Harbor",
      gist: "A Harbor task is a folder: an instruction, an environment, a solution and a check.",
      outcome: "Build a task, prove it is fair, and run an agent on it.",
      lesson: [
        { title: "What is in the folder", text: "instruction.md is what the agent reads. environment/ holds the Dockerfile for its workspace. solution/ is your reference answer. tests/ writes the score. **task.toml joins them together.**" },
        { title: "The check writes the reward", text: "Your test script writes a number to a reward file: 1 for a pass, 0 for a fail, or something in between. **Check the result, not the method**, so other correct solutions pass too." },
        { title: "Keep the check out of reach", text: "New Harbor tasks run the check in a separate container. It only sees the files you list as artifacts. **The agent cannot read or edit your tests**, which blocks the simplest cheats." },
        { title: "Prove it from both sides", text: "Run the oracle agent, which applies your solution. It must score 1. Then run nop, which does nothing. **It must score 0.** Only then try a real agent, several times." },
      ],
      terminal: `pip install harbor

# 1. Make the folder
harbor task init yourname/my-first-task

# 2. Fill in the files, then look for common mistakes
harbor lint my-first-task

# 3. Prove it is fair (needs Docker)
harbor run -p my-first-task -a oracle    # must score 1
harbor run -p my-first-task -a nop       # must score 0`,
      example: "examples/harbor/fix-empty-average",
      mistake: "Testing something the instruction never mentioned. The instruction and the check must ask for the same thing.",
      read: [{ ...harborGuide, why: "The official page on task structure and the reward file." }, { ...tb, why: "Read the quality rules before you propose a task. Accepted tasks are credited to you by name." }],
      build: { task: "Turn one real computer task from your work into a Harbor task.", done: ["harbor lint reports no problems", "Oracle scores 1 and nop scores 0", "A real agent has tried it at least five times, and you read every failure"] },
      quiz: [
        { q: "The nop agent scores 1. What does that mean?", options: ["The task is easy", "The check passes even when nothing was done", "The oracle is broken"], answer: 1, why: "The verifier is not testing the work. Fix it before anything else." },
        { q: "Why run the check in a separate container?", options: ["So the agent cannot see or change it", "It is faster", "Docker requires it"], answer: 0, why: "Otherwise an agent could edit the tests and pass." },
      ],
    },
    {
      slug: "working-well",
      title: "Getting accepted and staying safe",
      gist: "Quality keeps you on projects. Reading the contract keeps you safe.",
      outcome: "Apply well, protect yourself and know what you really earn.",
      lesson: [
        { title: "Pass the test", text: "Most platforms ask for a profile, an ID check and a skills test or AI interview. **Some tests allow only one attempt**, so rest first, read the instructions twice and use only the help they allow." },
        { title: "Expect gaps", text: "This is project work. It can pause or end without warning, and being accepted does not mean there is work. **Join two or three platforms and keep another source of income.**" },
        { title: "Work out your real rate", text: "Tests, guidelines and waiting are often unpaid. In the sample, 30 an hour becomes about 19. **Track every hour for two weeks**, then decide which projects are worth it. Tax is usually your job too." },
        { title: "Protect yourself", text: "A real platform **never asks you to pay to join or to unlock work**. Sign in only at its own web address. Platforms hold your ID, and one large platform reported a data breach in 2026, so use a strong and unique password." },
      ],
      mistake: "Sharing project details in your portfolio or in chat groups. Most contracts forbid it. Show your own practice work instead.",
      read: [{ ...legit, why: "Warning signs and known legal disputes, platform by platform. The site earns from this industry, so treat it as a starting point." }, { ...outlier, why: "A typical example of how one platform explains sign-up, screening and payment." }],
      build: { task: "Prepare a portfolio and apply to two platforms that accept your country.", done: ["The portfolio has one prompt, one rubric and one comparison, all your own work", "You read both contracts and noted the rules on privacy, ownership and ending the work", "You have a sheet that tracks paid and unpaid hours"] },
      quiz: [
        { q: "A recruiter on Telegram asks for a small deposit to unlock paid tasks. What is it?", options: ["A normal training fee", "A scam", "A tax payment"], answer: 1, why: "Real platforms do not charge you to work." },
        { q: "How do you show your skill without breaking a contract?", options: ["Post screenshots of project tasks", "Name the client", "Create your own sample prompts and rubrics"], answer: 2, why: "Your own work proves the skill and shares nothing private." },
      ],
    },
  ],
  opportunity: {
    titles: ["AI trainer", "Subject expert, AI training", "LLM trainer", "AI data annotator, expert", "Rubric writer"],
    asks: ["Proven knowledge of one field", "Clear, exact writing", "Following long guidelines carefully", "For coding projects: Docker, tests and Git"],
    waysIn: ["Apply to platforms that accept your country", "Build a small portfolio of your own prompts and rubrics", "Contribute a task to Terminal-Bench, which gives public credit"],
    example: { title: "Join our expert community", by: "Snorkel AI", url: "https://snorkel.ai/expert-community/", checked: c, note: "Create, review and evaluate data in your field. Most projects ask for an advanced degree, and the approved countries vary by project." },
  },
  project: {
    task: "Publish a small, expert-level test set from your own field.",
    done: ["20 original prompts with sources for the right answers", "A rubric for each one, checked by a second expert", "Results for two models, with the most common mistakes explained", "Nothing taken from paid or confidential work"],
  },
};
