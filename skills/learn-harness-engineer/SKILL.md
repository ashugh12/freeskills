---
name: learn-harness-engineer
description: Teaches the skills of the job "harness engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Harness engineer

Build the machine around the model. A normal day: Improve the loop, tools, memory and permissions, so the same model does better work.

From FreeSkills, free and open source: https://thefreeskills.com/tech/harness-engineer/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Building effective agents, Anthropic: https://www.anthropic.com/engineering/building-effective-agents
   About 1 day, two hours a day. Must take: The loop; Workflows and agents; Tool design.
2. Harness engineering and context curation, Google Cloud Tech, YouTube: https://www.youtube.com/watch?v=NcHnt6ItJPM
   About 1 day, two hours a day. Must take: What a harness adds; Choosing context.
3. Build a coding agent harness from an empty loop, AI Engineer, YouTube: https://www.youtube.com/watch?v=hUCn9ZnXujQ
   About 1 day, two hours a day. Must take: Rebuild it yourself while watching; Read one real run.

## What to read in the documentation

### Langfuse
- Get started with tracing (https://langfuse.com/docs/observability/get-started): See each step of one run
- Evaluation overview (https://langfuse.com/docs/evaluation/overview): The ways to score
- Datasets (https://langfuse.com/docs/evaluation/features/datasets): Keep your test cases
- Skip for now: Hosting it yourself

### Docker
- What is a container? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/): The idea in ten minutes
- What is an image? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/): What a container starts from
- Writing a Dockerfile (https://docs.docker.com/get-started/docker-concepts/building-images/writing-a-dockerfile/): Your own recipe
- What is Docker Compose? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-docker-compose/): Several containers together
- Skip for now: Swarm, and every networking option

### mini-swe-agent
- The README (https://github.com/SWE-agent/mini-swe-agent): What it leaves out, and why
- The agent loop in the source: It is short. Read all of it
- One finished run: Follow each command and its result
- Skip for now: The batch scripts, on the first day

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what are you making], for [who uses it]. The main thing it does: [what is one finished task]. It works with: [what can it touch]. The hardest moment: [what is the hardest case]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what are you making] with Python, one model API, Docker and SQLite for the session log.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is one finished task]. Use Python, one model API, Docker and SQLite for the session log.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what are you making]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what are you making] at its hardest moment: [what is the hardest case]. Prepare 20 small broken projects with a test each. Run every task three times. Measure success, steps, cost and time.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what are you making] for real use by [who uses it].

1. Automatic checks on each change.
2. Write every step to a log before the next one starts, so a session can be replayed.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- OpenHands (https://github.com/OpenHands/OpenHands): An open coding agent. Run it on a small issue and fix what annoyed you.
- Inspect (https://github.com/UKGovernmentBEIS/inspect_ai): A framework for testing AI, by the UK's AI Security Institute. Run the tutorial, then take one small issue.
- llama.cpp (https://github.com/ggml-org/llama.cpp): Models on ordinary computers. Its server is a good place to start.

## Practice, 15 minutes a day

- Read one trace from start to end. Where was time wasted?
- Cut ten lines from your system prompt and test again.
- Read 100 lines of an open source harness.
- Make one tool's error message tell the model what to do next.
- List what your agent can break. Close one gap.
