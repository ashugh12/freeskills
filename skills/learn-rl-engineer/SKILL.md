---
name: learn-rl-engineer
description: Teaches the skills of the job "rl environment engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# RL environment engineer

Build the worlds where models practise. A normal day: Design a task, a reward and a check, then find how the model cheats.

From FreeSkills, free and open source: https://thefreeskills.com/tech/rl-engineer/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Deep RL Course, Hugging Face: https://huggingface.co/learn/deep-rl-course/unit0/introduction
   About 5 days, two hours a day. Must take: Units 1 to 4; Rewards and value; One agent you trained. Leave for later: The bonus games.
2. Spinning Up in Deep RL, OpenAI: https://spinningup.openai.com/en/latest/
   About 3 days, two hours a day. Must take: Key concepts; Policy gradients; One algorithm you can explain. Leave for later: Running every experiment.
3. Introduction to reinforcement learning, DeepMind and UCL, YouTube: https://www.youtube.com/playlist?list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ
   About 6 days, two hours a day. Must take: Lectures 1 to 5; Exploration. Leave for later: Full proofs on the first pass.

## What to read in the documentation

### Gymnasium
- Basic usage (https://gymnasium.farama.org/introduction/basic_usage/): Reset and step
- Training an agent (https://gymnasium.farama.org/introduction/train_agent/): Q-learning you can see
- Create a custom environment (https://gymnasium.farama.org/introduction/create_custom_env/): Your own small world
- Speeding up training (https://gymnasium.farama.org/introduction/speed_up_env/): Many copies at once
- Skip for now: The migration guide

### TRL
- Quickstart (https://huggingface.co/docs/trl/quickstart): Train something small
- Dataset formats (https://huggingface.co/docs/trl/dataset_formats): Most errors start here
- Reward functions (https://huggingface.co/docs/trl/rewards): Say what good means, in code
- GRPO (https://huggingface.co/docs/trl/grpo_trainer): Reward the better answers
- Skip for now: Every trainer. One is enough

### Docker
- What is a container? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/): The idea in ten minutes
- What is an image? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/): What a container starts from
- Writing a Dockerfile (https://docs.docker.com/get-started/docker-concepts/building-images/writing-a-dockerfile/): Your own recipe
- What is Docker Compose? (https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-docker-compose/): Several containers together
- Skip for now: Swarm, and every networking option

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [which skill should the model learn], for [whose work is it]. The main thing it does: [what is the finished result]. It works with: [what is in the room]. The hardest moment: [what makes it hard]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [which skill should the model learn] with Python, Docker, pytest and Harbor.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is the finished result]. Use Python, Docker, pytest and Harbor.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [which skill should the model learn]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [which skill should the model learn] at its hardest moment: [what makes it hard]. Run the perfect solution 20 times, an empty solution, and five attempts to cheat. Then run two models ten times each and count.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [which skill should the model learn] for real use by [whose work is it].

1. Automatic checks on each change.
2. Keep every attempt with its files and reward, and read the quickest winners each week.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- Gymnasium (https://github.com/Farama-Foundation/Gymnasium): The standard shape of an RL environment. Improve one tutorial.
- Stable-Baselines3 (https://github.com/DLR-RM/stable-baselines3): Clear, tested RL algorithms. Read PPO, then a small issue.
- PyTorch (https://github.com/pytorch/pytorch): The library behind most AI research. Better error messages and docs are welcome.

## Practice, 15 minutes a day

- Look at one environment on GitHub. How would you cheat it?
- Write one reward in words before you write it in code.
- Read ten rollouts and look for the laziest win.
- Make one task a little harder without making it unclear.
- Read one page of a recent RL paper and explain its reward.
