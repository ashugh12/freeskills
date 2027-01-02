---
name: learn-ai-infra
description: Teaches the skills of the job "AI infrastructure engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# AI infrastructure engineer

Keep hundreds of GPUs busy and healthy. A normal day: Schedule training jobs, find a failing machine, and stop expensive GPUs from waiting.

From FreeSkills, free and open source: https://thefreeskills.com/tech/ai-infra/

## Six words first

If somebody asks what this skill is about, or is new to it, begin here. Write each word in bold and explain it with one example from daily life. Then ask which words are new. Teach those before the path.

1. **GPU**: A chip that does many small sums at once.
2. **Cluster**: Many computers that work as one.
3. **Container**: A program with everything it needs, in its own box.
4. **Kubernetes**: Keeps the containers you asked for running on many machines.
5. **Training run**: Teaching a model, for hours or months.
6. **Checkpoint**: Saved progress, so a crash does not cost days.

## How to help

1. Begin with the six words above. Then ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the words from references/keywords.md in the right place. Write a new one in bold and explain it the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page named in this skill, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## Open a file only when you need it

- [references/reading.md](references/reading.md): When they need a page, a video or a tool for one topic.
- [references/keywords.md](references/keywords.md): Before you explain a term, or to practise words. Every word has a short meaning.
- [references/build.md](references/build.md): When they want to make something, step by step.

## The path

1. Docker and Kubernetes fundamentals, freeCodeCamp, YouTube: https://www.youtube.com/watch?v=kTp5xUtcalw
   About 3 days, two hours a day. Must take: Images and containers; Pods, deployments and services; Reading logs. Leave for later: Every storage type.
2. The Ultra-Scale Playbook, Hugging Face: https://huggingface.co/spaces/nanotron/ultrascale-playbook
   About 5 days, two hours a day. Must take: Data and model parallelism; Where memory goes; Communication costs. Leave for later: The benchmark tables.
3. GPU performance engineering, Nebius: https://nebius.github.io/nebius-ps-services/courses/
   About 4 days, two hours a day. Must take: GPU architecture; Profiling one job. Leave for later: Labs that need many GPUs.

## Practice, 15 minutes a day

- Work out what one idle GPU costs for a day.
- Read one public incident report.
- Learn one Linux command for looking at memory or network.
- Draw how data moves between GPUs in one training step.
- Read one page of the Ultra-Scale Playbook.
