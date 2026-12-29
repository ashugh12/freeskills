---
name: learn-ai-infra
description: Teaches the skills of the job "ai infrastructure engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# AI infrastructure engineer

Keep hundreds of GPUs busy and healthy. A normal day: Schedule training jobs, find a failing machine, and stop expensive GPUs from waiting.

From FreeSkills, free and open source: https://thefreeskills.com/tech/ai-infra/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Docker and Kubernetes fundamentals, freeCodeCamp, YouTube: https://www.youtube.com/watch?v=kTp5xUtcalw
   About 3 days, two hours a day. Must take: Images and containers; Pods, deployments and services; Reading logs. Leave for later: Every storage type.
2. The Ultra-Scale Playbook, Hugging Face: https://huggingface.co/spaces/nanotron/ultrascale-playbook
   About 5 days, two hours a day. Must take: Data and model parallelism; Where memory goes; Communication costs. Leave for later: The benchmark tables.
3. GPU performance engineering, Nebius: https://nebius.github.io/nebius-ps-services/courses/
   About 4 days, two hours a day. Must take: GPU architecture; Profiling one job. Leave for later: Labs that need many GPUs.

## What to read in the documentation

### Kubernetes
- Create a cluster (https://kubernetes.io/docs/tutorials/kubernetes-basics/create-cluster/): A small one on your laptop
- Deploy an app (https://kubernetes.io/docs/tutorials/kubernetes-basics/deploy-app/): Say what should run
- Explore your app (https://kubernetes.io/docs/tutorials/kubernetes-basics/explore/): Look inside when it fails
- Expose your app (https://kubernetes.io/docs/tutorials/kubernetes-basics/expose/): Let others reach it
- Scale and update (https://kubernetes.io/docs/tutorials/kubernetes-basics/scale/): More copies, then a new version
- Skip for now: Building a cluster by hand

### PyTorch Distributed
- Overview (https://docs.pytorch.org/tutorials/beginner/dist_overview.html): Which way fits your model
- Distributed data parallel (https://docs.pytorch.org/tutorials/intermediate/ddp_tutorial.html): Same model, more data
- Fully sharded data parallel (https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html): When the model does not fit
- Skip for now: Remote procedure calls

### Ray
- A gentle walkthrough (https://docs.ray.io/en/latest/core/examples/gentle_walkthrough.html): Functions on many machines
- Key concepts (https://docs.ray.io/en/latest/core/key-concepts.html): Tasks, actors and objects
- Ray Train overview (https://docs.ray.io/en/latest/train/overview.html): Training across machines
- Skip for now: The reinforcement learning library

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what are you building], for [who uses it]. The main thing it does: [what is the main thing it does]. It works with: [what runs on it]. The hardest moment: [what is the hardest moment]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what are you building] with Docker, Kubernetes on one laptop, PyTorch, Prometheus and Grafana.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is the main thing it does]. Use Docker, Kubernetes on one laptop, PyTorch, Prometheus and Grafana.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what are you building]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what are you building] at its hardest moment: [what is the hardest moment]. Send 30 jobs at once and kill a machine in the middle. Measure waiting time, useful time and how many minutes of work were lost.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what are you building] for real use by [who uses it].

1. Automatic checks on each change.
2. Watch useful time, waiting time, heat and memory errors of each card, and the price of each job.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- PyTorch (https://github.com/pytorch/pytorch): The library behind most AI research. Better error messages and docs are welcome.
- Kubernetes (https://github.com/kubernetes/kubernetes): Runs containers for most of the internet. Start with the contributor guide, then a test.
- SGLang (https://github.com/sgl-project/sglang): Fast serving for language models. Improve one example or test.

## Practice, 15 minutes a day

- Work out what one idle GPU costs for a day.
- Read one public incident report.
- Learn one Linux command for looking at memory or network.
- Draw how data moves between GPUs in one training step.
- Read one page of the Ultra-Scale Playbook.
