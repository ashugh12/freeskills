---
name: learn-agentic-engineer
description: Teaches the skills of the job "agentic engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Agentic engineer

Build AI that does tasks, not only answers. A normal day: Give a model tools and limits, read where it went wrong, and fix the cause.

From FreeSkills, free and open source: https://thefreeskills.com/tech/agentic-engineer/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Python course, CS50P, Harvard, YouTube: https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V
   About 6 days, two hours a day. Must take: Functions, files and errors; Libraries; Weeks 0 to 6. Leave for later: Object design in depth.
2. Building effective agents, Anthropic: https://www.anthropic.com/engineering/building-effective-agents
   About 1 day, two hours a day. Must take: When not to use an agent; The simple patterns; Clear tool descriptions.
3. AI Agents Course, Hugging Face: https://huggingface.co/learn/agents-course/unit0/introduction
   About 5 days, two hours a day. Must take: Units 1 and 2; One framework; The final test. Leave for later: Learning all three frameworks.

## What to read in the documentation

### Model Context Protocol
- Architecture (https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture): Who talks to whom
- Build a server (https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server): Offer one tool of your own
- Security best practices (https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices): Before anybody else uses it
- Skip for now: The full specification

### LangGraph
- Quickstart (https://docs.langchain.com/oss/python/langgraph/quickstart): One small graph
- Persistence (https://docs.langchain.com/oss/python/langgraph/persistence): Continue after a crash
- Interrupts (https://docs.langchain.com/oss/python/langgraph/interrupts): Ask a person first
- Skip for now: Hosting

### OpenAI Agents SDK
- Quickstart (https://openai.github.io/openai-agents-python/quickstart/): Your first agent
- Tools (https://openai.github.io/openai-agents-python/tools/): Give it hands
- Handoffs (https://openai.github.io/openai-agents-python/handoffs/): Pass the work on
- Guardrails (https://openai.github.io/openai-agents-python/guardrails/): Stop bad input and output
- Tracing (https://openai.github.io/openai-agents-python/tracing/): See each step
- Skip for now: Voice

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what should the agent do], for [for whom]. The main thing it does: [what is one finished task]. It works with: [what may it read and use]. The hardest moment: [what is the hardest case]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what should the agent do] with Python, one model API, plain functions as tools and a small web page.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is one finished task]. Use Python, one model API, plain functions as tools and a small web page.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what should the agent do]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what should the agent do] at its hardest moment: [what is the hardest case]. Collect 30 real or realistic cases, 10 of them ugly. Measure how many are finished correctly, the cost and the time for each.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what should the agent do] for real use by [for whom].

1. Automatic checks on each change.
2. Record every step, tool, cost and result. Stop alone at a limit of steps and money.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- OpenHands (https://github.com/OpenHands/OpenHands): An open coding agent. Run it on a small issue and fix what annoyed you.
- MCP Python SDK (https://github.com/modelcontextprotocol/python-sdk): The library behind many MCP servers. Build one server first, then report what was hard.
- Inspect (https://github.com/UKGovernmentBEIS/inspect_ai): A framework for testing AI, by the UK's AI Security Institute. Run the tutorial, then take one small issue.

## Practice, 15 minutes a day

- Read one full agent transcript. Mark the first wrong step.
- Remove one tool from your agent and see if anyone would notice.
- Rewrite one tool description so a stranger would use it right.
- Try to trick your own agent with text in a web page or file.
- Do one task by hand first, and write the steps down.
