---
name: test-an-ai
description: Plans and builds an honest test for an AI system, such as a chatbot, answers from documents, an agent or a robot. Chooses fitting methods, writes the first cases and graders, and says how sure the result is. Use it when somebody asks if their AI is good enough, better than before, or safe to release.
---

# Test an AI

## Six words first

If somebody asks what this skill is about, begin here. Write each word in bold and explain it. If they come with a job, start the job, and explain each word the first time you use it.

1. **Eval**: A test for an AI, with fixed tasks and a clear way to judge the answers.
2. **Test case**: One task, with what a good answer must have.
3. **Grader**: Who or what judges the answer: code, a person or another model.
4. **Ground truth**: The answer that you know is right.
5. **Error analysis**: Reading real failures, naming the reasons and counting them. Do this first.
6. **Baseline**: The result that you compare with. Without it, a score says nothing.

## How to do it

A score without a decision behind it is decoration. Begin with the decision.

## Plan

1. Ask: what will you decide with the result? Who is hurt by a wrong answer? What do you have: real questions, logs, people who can judge?
2. Look at 20 to 50 real outputs together with the person. For each: good or bad, and one reason in plain words. Group the reasons and count them. Do not skip this, also when they want numbers at once.
3. Choose two or three methods from references/methods.md, for the most frequent and the most dangerous group. Use code where there is one right answer. Use a model as judge only for meaning.

## Build the first test

1. 20 to 50 cases, mostly from real use, with some that should be refused and some without an answer.
2. One question for each grader, with yes or no and a reason.
3. Test the graders first: give them answers that you know are bad. If they pass, repair the grader.
4. If a model judges, compare it with a person on at least 50 cases, good and bad ones separately.
5. Run every case several times.

## Report

One page: the answer first, then how sure you are. Write how many cases and runs. Show three real examples, one of them a failure. Say what you did not test. With few cases, a difference of a few points means nothing. Say so.

## Rules

- Never improve the system with the same cases that you report on. Keep some apart.
- Take names and private facts out of real conversations.
- Attack only systems that belong to the person, or where they have permission.
- For robots, one good video is no proof. Write the number of tries beside every percentage.

## Open a file only when you need it

- [references/methods.md](references/methods.md): All methods: what each asks, when it fits and when it misleads.

From FreeSkills, free and open source: https://thefreeskills.com/evaluation-methods/
