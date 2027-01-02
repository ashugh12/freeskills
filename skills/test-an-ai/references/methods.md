# 17 ways to test an AI

## A check in code

Also called code-based grader. Is it exactly right?

- For: answers, agents, a live product
- Use it when: There is one right answer, a format, a number, or a test that can run.
- It misleads when: A right answer in an unexpected form fails.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-graders/

## People read it

Also called human evaluation. Would an expert accept this?

- For: answers, search and rag, agents, robots, a live product
- Use it when: At the start, and to check every other method.
- It misleads when: People get tired, and two people may use two different rules.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-read-outputs/

## A model as judge

Also called LLM-as-a-judge. Does it meet this one rule?

- For: answers, search and rag, agents, a live product
- Use it when: The rule is about meaning, and there are too many cases for people.
- It misleads when: It likes long and confident answers. Compare it with people first.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-model-judge/

## Two side by side

Also called pairwise comparison. Which one is better?

- For: answers, agents, robots
- Use it when: You must choose between two versions, and a score is hard to give.
- It misleads when: Better than the other can still be bad. The order changes the verdict.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-side-by-side/

## Was the right text found?

Also called recall@k, precision@k. Is the right paragraph among the first results?

- For: search and rag
- Use it when: Answers are built from documents. Test this before you blame the model.
- It misleads when: You need people to mark the right paragraphs first.
- Lesson: https://thefreeskills.com/picks/ai-system-design/sd-test-parts/

## Is each fact in the source?

Also called faithfulness, groundedness. Did it make something up?

- For: search and rag
- Use it when: The answer must come from a text that you gave.
- It misleads when: An answer can be faithful to the wrong text.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-model-judge/

## Look at the result

Also called outcome or final state evaluation. Did the world change as it should?

- For: agents
- Use it when: An agent books, edits or sends something. Look in the calendar, not in its message.
- It misleads when: It does not see a dangerous way to a right result.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-grade-agents/

## Look at the path

Also called trajectory evaluation. Was each step allowed, and was it cheap?

- For: agents
- Use it when: Steps can cost money or do harm.
- It misleads when: If you demand one exact order, good solutions fail.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-path/

## Does it work every time?

Also called pass@k and pass^k. Once, or always?

- For: agents, answers
- Use it when: People depend on it. Run each task several times.
- It misleads when: pass@k looks better with every extra try. Say which one you report.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-every-time/

## A model plays the customer

Also called user simulation. Does a whole talk end well?

- For: agents
- Use it when: The system asks questions back, so a fixed list does not work.
- It misleads when: If the player leaves its role, you are testing the player.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-fake-user/

## A public test

Also called benchmark. Where does it stand among others?

- For: answers, agents, robots
- Use it when: To make a first, short list of models.
- It misleads when: The questions may be in its training data, and your task is different.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-leaks/

## Attack it

Also called red teaming. What can a bad person make it do?

- For: answers, agents, a live product
- Use it when: Before strangers use it. Only with permission.
- It misleads when: Finding nothing does not mean that it is safe.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-attack/

## Success in many tries

Also called success rate with an interval. How often does the robot finish?

- For: robots
- Use it when: Always, and always with the number of tries.
- It misleads when: Ten tries say very little. It does not tell you why it failed.
- Lesson: https://thefreeskills.com/tech/robotics/rb-success/

## Points for each step

Also called partial credit, failure analysis. Where exactly did it fail?

- For: robots, agents
- Use it when: Two robots have the same success rate, or the task is long.
- It misleads when: Many points without a finished task are still not a finished task.
- Lesson: https://thefreeskills.com/tech/robotics/rb-why-failed/

## Test in a simulator

Also called sim-to-real evaluation. Does it work in a thousand small variations?

- For: robots
- Use it when: Early, often, and for everything that could break the robot.
- It misleads when: A high score in the simulator can mean little in a real room.
- Lesson: https://thefreeskills.com/tech/robotics/rb-real/

## Two groups of real people

Also called A/B test. Does it help people?

- For: a live product
- Use it when: You have enough visitors, and a mistake does no harm.
- It misleads when: A small group shows chance. More clicks are not always more help.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-decide/

## A weekly sample

Also called online evaluation, monitoring. Is it still good today?

- For: a live product
- Use it when: From the first day with real users.
- It misleads when: It shows a problem after it has reached people.
- Lesson: https://thefreeskills.com/tech/eval-engineer/ev-watch-real-use/
