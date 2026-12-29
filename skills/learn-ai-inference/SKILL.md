---
name: learn-ai-inference
description: Teaches the skills of the job "ai inference engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# AI inference engineer

Make models answer faster and cost less. A normal day: Measure where the time and memory go, change one thing, and measure again.

From FreeSkills, free and open source: https://thefreeskills.com/tech/ai-inference/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. How LLM serving works, Vizuara, YouTube: https://www.youtube.com/watch?v=vM3kzJIPvvw
   About 1 day, two hours a day. Must take: What a serving engine does; Why batching matters.
2. How inference really works, Arthur Muradyan, YouTube: https://www.youtube.com/watch?v=fuqxKaJ6GhY
   About 1 day, two hours a day. Must take: Prefill and decode; The KV cache.
3. How to scale your model, Google DeepMind authors: https://jax-ml.github.io/scaling-book/
   About 6 days, two hours a day. Must take: Rooflines; Transformer maths; The inference chapter. Leave for later: TPU details, until you need them.

## What to read in the documentation

### vLLM
- Quickstart (https://docs.vllm.ai/en/latest/getting_started/quickstart/): Serve one model
- Architecture overview (https://docs.vllm.ai/en/latest/design/arch_overview/): What happens to a request
- Optimisation and tuning (https://docs.vllm.ai/en/latest/configuration/optimization/): The settings that matter
- Quantization (https://docs.vllm.ai/en/latest/features/quantization/): Less memory
- Benchmarking (https://docs.vllm.ai/en/latest/benchmarking/): Measure before you change
- Skip for now: Developer pages about adding a model

### SGLang
- Install, then send one request: See it work first
- Prefix reuse: Its best idea: finished beginnings are used again
- Structured outputs: Answers in a fixed shape
- Skip for now: Settings for hundreds of GPUs

### llama.cpp
- The quick start in the README (https://github.com/ggml-org/llama.cpp): A model on your laptop
- The server example: An API of your own
- Quantization notes: What you give up for size
- Skip for now: Building for rare chips

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what are you serving], for [who reads the answers]. The main thing it does: [what must feel quick]. It works with: [what comes in]. The hardest moment: [what is the hardest hour]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what are you serving] with vLLM, one small open model, Python and one GPU.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what must feel quick]. Use vLLM, one small open model, Python and one GPU.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what are you serving]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what are you serving] at its hardest moment: [what is the hardest hour]. Send realistic questions with 1, 10, 50 and 200 readers. Record first word, words per second, the slowest one in a hundred, and cost for a million words.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what are you serving] for real use by [who reads the answers].

1. Automatic checks on each change.
2. Watch waiting requests, memory of the cache, first-word time and the cost of each day, with a limit that switches it off.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- SGLang (https://github.com/sgl-project/sglang): Fast serving for language models. Improve one example or test.
- vLLM (https://github.com/vllm-project/vllm): Serves open models to many people. Reproduce one report and add a test.
- llama.cpp (https://github.com/ggml-org/llama.cpp): Models on ordinary computers. Measure one setting on your laptop.

## Practice, 15 minutes a day

- Work out by hand how much memory a model's cache needs.
- Profile one run and name the slowest part.
- Read one closed performance issue in vLLM.
- Change one serving flag and record what happens.
- Explain one term from this page without using jargon.
