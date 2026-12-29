---
name: learn-eval-engineer
description: Teaches the skills of the job "eval engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Eval engineer

Find out whether the AI really works. A normal day: Read failures, turn them into tests, and stop a bad version before users see it.

From FreeSkills, free and open source: https://thefreeskills.com/tech/eval-engineer/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Demystifying evals for AI agents, Anthropic: https://anthropic.com/engineering/demystifying-evals-for-ai-agents
   About 1 day, two hours a day. Must take: Kinds of graders; Tasks, trials and results; Where to start.
2. Your AI product needs evals, Hamel Husain: https://hamel.dev/blog/posts/evals/
   About 1 day, two hours a day. Must take: Look at data first; Three levels of tests.
3. How to evaluate LLM applications, CampusX, YouTube: https://www.youtube.com/watch?v=Pv4mkG2K_s8
   About 1 day, two hours a day. Must take: The workflow from data to decision. Leave for later: Tool-specific setup.

## What to read in the documentation

### Inspect
- Tutorial (https://inspect.aisi.org.uk/tutorial.html): Five small evals
- Datasets (https://inspect.aisi.org.uk/datasets.html): Where cases come from
- Scorers (https://inspect.aisi.org.uk/scorers.html): How an answer is judged
- Log viewer (https://inspect.aisi.org.uk/log-viewer.html): Read the failures
- Sandboxing (https://inspect.aisi.org.uk/sandboxing.html): Let agents run safely
- Skip for now: Writing extensions

### promptfoo
- Getting started (https://www.promptfoo.dev/docs/getting-started/): A table of results today
- Assertions and metrics (https://www.promptfoo.dev/docs/configuration/expected-outputs/): Say what good means
- Red team quickstart (https://www.promptfoo.dev/docs/red-team/quickstart/): Attack your own prompt
- Skip for now: The long list of providers

### Langfuse
- Get started with tracing (https://langfuse.com/docs/observability/get-started): See each step of one run
- Evaluation overview (https://langfuse.com/docs/evaluation/overview): The ways to score
- Datasets (https://langfuse.com/docs/evaluation/features/datasets): Keep your test cases
- Skip for now: Hosting it yourself

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what do you want to measure], for [who needs the result]. The main thing it does: [what is the one question]. It works with: [which cases do you have]. The hardest moment: [what is the hardest case]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what do you want to measure] with Python, a file of cases, graders as functions and one model as judge.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is the one question]. Use Python, a file of cases, graders as functions and one model as judge.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what do you want to measure]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what do you want to measure] at its hardest moment: [what is the hardest case]. Plant 20 bad answers that you know are bad, and see how many the graders catch. Run the same version five times and show the range.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what do you want to measure] for real use by [who needs the result].

1. Automatic checks on each change.
2. Grade a small random sample of real use every week, and compare the judge with a person.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- Inspect (https://github.com/UKGovernmentBEIS/inspect_ai): A framework for testing AI, by the UK's AI Security Institute. Run the tutorial, then take one small issue.
- Lighteval (https://github.com/huggingface/lighteval): Tests for language models. Add or repair one test.
- LM Evaluation Harness (https://github.com/EleutherAI/lm-evaluation-harness): Used in many research papers. Check one task against its paper.

## Practice, 15 minutes a day

- Read ten answers and label them. No code.
- Find one test case that is wrong, and fix it.
- Grade five answers twice, a day apart. Do you agree with yourself?
- Write one case that a lazy model would pass by luck.
- Explain one score to a friend who is not technical.
