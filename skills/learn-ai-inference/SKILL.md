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
4. Use the words from references/keywords.md in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page named in this skill, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## Open a file only when you need it

- [references/reading.md](references/reading.md): When they need a page, a video or a tool for one topic.
- [references/keywords.md](references/keywords.md): Before you explain a term, or to practise words. Every word has a short meaning.
- [references/build.md](references/build.md): When they want to make something, step by step.

## The path

1. How LLM serving works, Vizuara, YouTube: https://www.youtube.com/watch?v=vM3kzJIPvvw
   About 1 day, two hours a day. Must take: What a serving engine does; Why batching matters.
2. How inference really works, Arthur Muradyan, YouTube: https://www.youtube.com/watch?v=fuqxKaJ6GhY
   About 1 day, two hours a day. Must take: Prefill and decode; The KV cache.
3. How to scale your model, Google DeepMind authors: https://jax-ml.github.io/scaling-book/
   About 6 days, two hours a day. Must take: Rooflines; Transformer maths; The inference chapter. Leave for later: TPU details, until you need them.

## Practice, 15 minutes a day

- Work out by hand how much memory a model's cache needs.
- Profile one run and name the slowest part.
- Read one closed performance issue in vLLM.
- Change one serving flag and record what happens.
- Explain one term from this page without using jargon.
