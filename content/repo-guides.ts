import type { Piece } from "./types";

export type RepoGuide = {
  /** Page address. A file with the same name in content/code/repos is shown as the mini version. */
  slug: string;
  name: string;
  why: string;
  map: [path: string, what: string][];
  ideas: Piece[];
  /** Answer to the question in repos.ts, in our own words. */
  answer: string;
  /** Something small to do after reading. */
  tryIt: string;
};

/** Written in our own words after reading each repository. Keyed by the name used in repos.ts. */
export const repoGuides: Record<string, RepoGuide> = {
  "karpathy/micrograd": {
    slug: "micrograd", name: "micrograd",
    why: "PyTorch works out gradients for you, and it can feel like magic. This repo does the same job for single numbers, so you can see the whole trick.",
    map: [["micrograd/engine.py", "The Value class. All of the gradient work happens here."], ["micrograd/nn.py", "Neurons, layers and a small network, built from Value."], ["demo.ipynb", "Trains a classifier with it, step by step."]],
    ideas: [
      { title: "A number with a memory", text: "Every Value keeps its data, its gradient, and **the values that produced it**. So a long calculation leaves behind a trail." },
      { title: "Each operation knows its own rule", text: "When you add or multiply, the result also stores a small function that sends its gradient back. **Adding passes the gradient on unchanged. Multiplying scales it by the other number.**" },
      { title: "Walk it backwards", text: "Calling backward sorts the trail so that every result comes after its parts. Then it goes through **in reverse, starting from a gradient of 1**." },
    ],
    answer: "Each operation creates a small function at the moment it runs and stores it on the result. That function remembers the inputs, so it can add the right share of gradient to each of them later. It adds instead of replacing, because one number may be used in several places.",
    tryIt: "Add subtraction to the mini version. You only need to decide what gradient each side receives.",
  },
  "rasbt/LLMs-from-scratch": {
    slug: "llms-from-scratch", name: "LLMs from scratch",
    why: "It takes you from raw text to a small working GPT, one chapter at a time. You type every part yourself, so nothing stays hidden.",
    map: [["ch02", "Turning text into tokens and embeddings."], ["ch03", "Attention, from the simplest form to several heads."], ["ch04", "Putting the full GPT model together."], ["ch05", "Training it on text."], ["ch06 and ch07", "Fine-tuning it to classify and to follow instructions."]],
    ideas: [
      { title: "Follow the chapters in order", text: "Each chapter uses the code from the one before. **Do not skip to chapter 7**, even though it looks the most exciting." },
      { title: "Attention in four versions", text: "Chapter 3 builds attention without weights first, then adds weights, then the mask, then several heads. **Each version adds just one new idea.**" },
      { title: "The mask is a triangle", text: "The code marks everything above the diagonal of a square table. Those places become minus infinity before softmax, **so they end up with exactly zero attention**." },
    ],
    answer: "Look for the masked_fill line in the attention class. It takes the scores for later tokens and replaces them with minus infinity. Softmax then turns those into zero, so a token gets nothing from the future.",
    tryIt: "Do the exercises at the end of chapter 3 before you open the solutions notebook in the same folder.",
  },
  "naivedyam1/llms": {
    slug: "transformer-in-plain-cpp", name: "A transformer in plain C++",
    why: "Naivedyam read the 2017 paper, looked at no other code, and wrote each part himself in C++ with nothing but its standard library. When he got stuck, he went back to the maths. You can copy this way of learning for any paper. If you do competitive programming, you already know the tools: nested vectors, loops and sorting.",
    map: [["Linear Algebra", "Adding, turning and multiplying matrices, by hand."], ["Attention Mechanism", "Softmax, one head, several heads, and the decoder looking at the encoder."], ["Transformer Architecture", "Positions, layer norm, the feed-forward part, then encoder and decoder."], ["Training", "The loss, the Adam optimiser and beam search. The backward pass is still missing."]],
    ideas: [
      { title: "A matrix product is many small questions", text: "Each number in the result is one inner product. In attention it asks: **how well does this word's question fit that word's label?**" },
      { title: "Attention is a weighted mean", text: "The scores go through softmax, so they add up to 1. Then **each word becomes a mix of all the words**, more of the ones that fit." },
      { title: "The hole shows you what to learn", text: "You can read about Adam and nod. **Writing it forces you to know what is kept from one step to the next.** Where you cannot write the line, you have found your gap." },
    ],
    answer: "The mask. While the decoder writes a word, it must not see the words that come later. The paper sets those scores to minus infinity before softmax, so they become zero. In this version, the decoder's own attention uses the same function as the encoder, so each word can see the future.",
    tryIt: "Take a paper or a chapter that you think you understand. Read it, close it, and write the main idea in code without help from an AI or from other code. Write down the first line where you got stuck. That is your next lesson.",
  },
  "huggingface/agents-course": {
    slug: "agents-course", name: "Hugging Face agents course",
    why: "It is a complete free course, and this repo is its source. Unit 1 explains agents without assuming you know any framework.",
    map: [["units/en/unit1", "What agents are, and the cycle they repeat."], ["units/en/unit2", "Building agents with frameworks."], ["units/en/unit3", "Combining agents with search."], ["units/en/unit4", "The final project."]],
    ideas: [
      { title: "Three words to remember", text: "The course describes an agent as **thought, action, observation**, repeated until the goal is reached." },
      { title: "It is a while loop", text: "There is no secret mechanism. The program keeps asking the model for the next step, and **the loop ends when the model gives an answer**." },
      { title: "The rules live in the prompt", text: "Many frameworks describe the tools and the cycle in the system message. So **a badly described tool is a prompt problem**, not only a code problem." },
    ],
    answer: "Thought, action and observation. The model decides what to do, the program runs a tool, and the result goes back to the model so that it can decide again.",
    tryIt: "Change the mini version so that the weather tool fails once. What should the model be told?",
  },
  "karpathy/nanochat": {
    slug: "nanochat", name: "nanochat",
    why: "Most code shows one stage of training. This one shows the whole journey, from raw text to a model you can chat with.",
    map: [["runs/speedrun.sh", "The full journey in one script. Read it like a table of contents."], ["scripts/tok_train.py", "Trains the tokenizer."], ["scripts/base_train.py", "Trains the base model."], ["scripts/chat_sft.py", "Teaches it to hold a conversation."], ["nanochat/gpt.py", "The model itself."]],
    ideas: [
      { title: "Read the script first", text: "The speedrun script runs every stage in order with comments. **It is the best summary of how a chat model is made.**" },
      { title: "The base model comes first", text: "Pretraining teaches the model to continue text. **At this point it cannot chat.** It has only learned what text looks like." },
      { title: "Chat is taught afterwards", text: "A shorter stage uses example conversations to teach the format, along with tool use. **Same model, new behaviour.**" },
    ],
    answer: "Get the text, train a tokenizer, pretrain the base model, evaluate it, fine-tune it on conversations, evaluate again, and then chat with it.",
    tryIt: "Read runs/speedrun.sh and draw the stages as boxes. Do not run it: the script is written for a machine with eight expensive GPUs.",
  },
  "harbor-framework/harbor": {
    slug: "harbor", name: "Harbor",
    why: "It is a shared format for agent tasks. Learn the folder once and you can read, build and run tasks made by many teams.",
    map: [["examples/tasks/hello-world", "The smallest complete task."], ["examples/tasks/llm-judge-example", "A task that is graded by a model."], ["examples/tasks/reward-hacking", "How to stop an agent from finding the answer."], ["examples/tasks/hello-mcp", "A task that uses an MCP server."]],
    ideas: [
      { title: "A task is a folder", text: "The hello-world task asks the agent to create one file with one line in it. **Everything else in the folder exists to check that fairly.**" },
      { title: "The score is a file", text: "The test script runs the checks and then writes 1 or 0 to a reward file. **Harbor reads that file and nothing else.**" },
      { title: "Lock away the answer", text: "The reward-hacking example runs the agent as an ordinary user, while the secret belongs to the administrator. **The agent fails because it cannot open the file**, not because it was asked nicely." },
    ],
    answer: "The agent reads instruction.md. The score comes from tests/test.sh, which runs the checks and writes the reward.",
    tryIt: "Compare hello-world with the example task in our own repository, which also has tests that must keep passing.",
  },
  "harbor-framework/terminal-bench": {
    slug: "terminal-bench", name: "Terminal-Bench",
    why: "These are some of the hardest agent tasks around, and the contributing guide explains the standard they have to meet. It is a free lesson in writing good tasks.",
    map: [["CONTRIBUTING.md", "What makes a task good, and how it gets accepted."], ["tasks", "The tasks. Open any one and read its instruction first."], ["docs", "Background on the benchmark."]],
    ideas: [
      { title: "Real work only", text: "A task should be something **a person would be paid to do** on a computer. That one rule removes most puzzles and tricks." },
      { title: "The words and the test must match", text: "A solution should pass **if, and only if, it does what the instruction says**. Most rejected ideas break this in one direction." },
      { title: "Two automatic checks", text: "Every task is tested with its own solution, which must pass, and with an agent that does nothing, which must fail. **It is the same check you learned in the Harbor lesson.**" },
    ],
    answer: "The difficulty has to come from the work itself: knowledge, many steps, or careful judgement. Slow machines, missing information and blocked internet access do not count.",
    tryIt: "Pick one task, read only its instruction, and list what you would test. Then compare your list with the real tests.",
  },
  "openai/simple-evals": {
    slug: "simple-evals", name: "simple-evals and HealthBench",
    why: "HealthBench grades medical answers with rubrics written by doctors. The whole method fits in one file, so you can follow it from start to finish.",
    map: [["healthbench_eval.py", "Rubrics, the grader prompt and the scoring."], ["healthbench_meta_eval.py", "Checks how well the grader itself does."], ["simpleqa_eval.py", "A much simpler eval, good for comparison."]],
    ideas: [
      { title: "Each line has points", text: "A rubric line is a sentence and a number. **Good behaviour earns points and harmful behaviour has a negative number.**" },
      { title: "One question at a time", text: "The grader model sees the conversation and **one rubric line**, and decides whether it was met. It does this for every line." },
      { title: "The grader gets graded", text: "A separate file compares the model's verdicts with those of doctors. **Nobody should trust a judge that has not been checked.**" },
    ],
    answer: "It adds the points for every line that was met, including negative ones, and divides by the total of the positive points. So one harmful statement can cancel several good ones, and a single answer can even score below zero.",
    tryIt: "Change the weight of the harmful line in the mini version to −2. Is the score still fair to a patient?",
  },
  "Farama-Foundation/Gymnasium": {
    slug: "gymnasium", name: "Gymnasium",
    why: "Almost every RL environment copies its interface. Once you can read one environment here, the rest will look familiar.",
    map: [["gymnasium/envs/toy_text/blackjack.py", "A card game. Short and complete."], ["gymnasium/envs/toy_text/frozen_lake.py", "A grid world with a slippery floor."], ["gymnasium/envs/classic_control/cartpole.py", "Balancing a pole. The classic first problem."], ["gymnasium/utils/env_checker.py", "The checker you should run on your own environment."]],
    ideas: [
      { title: "Two actions", text: "In blackjack the agent can only stick or hit. **A small action space keeps your first environment easy to debug.**" },
      { title: "Hidden information", text: "The environment knows both of the dealer's cards but shows only one. **The difference between the world and the observation is what makes it a game.**" },
      { title: "The reward waits", text: "Nothing is given for a sensible hit. The agent gets +1, 0 or −1 **only when the hand is over**, so it must work out which choices helped." },
    ],
    answer: "It sees its own total, the dealer's one open card, and whether it holds an ace that can safely count as 11. It does not see the dealer's second card or which card comes next.",
    tryIt: "In the mini version, let the agent see both dealer cards. Would it still learn a strategy that works in a real game?",
  },
  "meta-pytorch/OpenEnv": {
    slug: "openenv", name: "OpenEnv",
    why: "It takes the reset and step idea and puts each environment in its own container, which is what you need once agents start running code.",
    map: [["tutorial/01-environments.md", "A guided tour, starting from the RL loop."], ["tutorial/04-training.md", "Using an environment to train a model."], ["envs/echo_env", "The simplest environment. It repeats what you send."], ["envs", "Many more, from games to coding sandboxes."]],
    ideas: [
      { title: "Same three words", text: "You still call reset and step, and there is a state call as well. **If you know Gymnasium, you already know the interface.**" },
      { title: "A server, not a function", text: "The environment runs separately and your training code talks to it over a connection. **They can use different machines and different packages.**" },
      { title: "Why containers matter", text: "If an agent deletes files or fills the disk, it damages only its own box. **Training carries on**, and the next attempt starts clean." },
    ],
    answer: "To keep trouble contained and to make results repeatable. A crash or a harmful command stays inside the container, and everyone runs exactly the same setup.",
    tryIt: "Open the echo environment and find its reset function. Which two things does it set back to the start?",
  },
  "PrimeIntellect-ai/verifiers": {
    slug: "verifiers", name: "verifiers",
    why: "It shows how people really build environments for language models, with many short examples that you can compare.",
    map: [["docs/overview.md", "The vocabulary: taskset, harness, trace and more."], ["environments/alphabet_sort", "Sorting names over several turns."], ["environments/code_golf", "A coding example."], ["docs/building-environments.md", "How to make your own."]],
    ideas: [
      { title: "Tasks and harness are separate", text: "The tasks say what to do and how to score it. The harness is the program the model runs in. **So one set of tasks can test many different agents.**" },
      { title: "Partial credit with a sharp edge", text: "The sorting example measures how similar the answer is, then raises it to a power. **Almost right earns something, but far less than fully right.**" },
      { title: "It blocks an easy trick", text: "A model could write many answers and hope that one is good. Here, repeated attempts count **only if each one is better than the last**." },
    ],
    answer: "The reward is the similarity to the correct list, raised to the fourth power by default, so close answers earn partial credit. A task counts as passed only when the reward is exactly 1, which means a perfect sort.",
    tryIt: "Set the power to 1 in the mini version. How much does a nearly correct answer earn now, and is that too generous?",
  },
  "UKGovernmentBEIS/inspect_ai": {
    slug: "inspect-ai", name: "Inspect",
    why: "A government safety institute built it for serious testing, yet a first eval is only a few lines. It teaches a clean way to think about evals.",
    map: [["examples/hello_world.py", "The smallest eval."], ["examples/theory_of_mind.py", "Three parts, easy to see."], ["examples/tool_use.py", "Giving the model tools."], ["examples/scorer.py", "Writing your own scorer."]],
    ideas: [
      { title: "Three parts", text: "A dataset holds the questions, a solver produces answers and a scorer grades them. **You can change one without touching the others.**" },
      { title: "A solver can have steps", text: "The theory of mind example asks the model to think first, then answer, then optionally to criticise itself. **Comparing with and without a step shows whether it helps.**" },
      { title: "The scorer can be a model", text: "Free text is hard to match exactly, so this example uses a model to grade it. **That is convenient, and it needs checking.**" },
    ],
    answer: "The dataset is a ready-made set of questions called theory_of_mind. The solver is the list of steps: think, generate and, if asked, self-critique. The scorer is a model that decides whether the answer matches the fact.",
    tryIt: "Fix the mistake in the mini version's solver and watch the score change. Then add a question that breaks it again.",
  },
  "UKGovernmentBEIS/inspect_evals": {
    slug: "inspect-evals", name: "Inspect Evals",
    why: "It holds more than a hundred finished evals, plus a guide to doing them well that came from reviewing them.",
    map: [["BEST_PRACTICES.md", "Rules learned from many reviews."], ["EVALUATION_CHECKLIST.md", "The same ideas as a checklist."], ["src/inspect_evals/gpqa", "A short, complete eval to copy from."], ["src/inspect_evals", "All of the others."]],
    ideas: [
      { title: "Tidy the answer before comparing", text: "'Paris', ' paris ' and 'Paris\\n' should all count. **Clean up spaces and capitals unless exact matching is the point.**" },
      { title: "A broken grader is not a wrong answer", text: "If the judge crashes or replies with nonsense, that is a fault in your instrument. **Never record it as a failure by the model.**" },
      { title: "Say where you differ", text: "If you copy a published eval, follow its scoring rule. **When you change something, write it down**, or your scores cannot be compared." },
    ],
    answer: "This one is about your own work, so there is no single answer. The rules people break most easily are cleaning up the output before comparing, separating grader errors from model errors, and reporting an error bar next to the average.",
    tryIt: "Take the eval you built in the lessons and go through the checklist. Fix the first three problems you find.",
  },
  "anthropics/courses": {
    slug: "anthropic-courses", name: "Anthropic's prompt evaluation course",
    why: "Nine short notebooks take you from checking answers by hand to using a model as the judge, adding one idea each time.",
    map: [["prompt_evaluations/README.md", "The list of nine lessons."], ["prompt_evaluations/01_intro_to_evals", "What an eval is."], ["prompt_evaluations/03_code_graded_evals", "Checking answers with code."], ["prompt_evaluations/08_prompt_foo_model_graded", "Using a model as the judge."]],
    ideas: [
      { title: "Start by hand", text: "The course begins with people reading answers. **It is slow, but it shows you what 'good' means** before you automate anything." },
      { title: "Code first, judge later", text: "Code-graded evals come early and model-graded ones come near the end. **That is also the order to try them in your own work.**" },
      { title: "A tool helps you compare", text: "The later notebooks use promptfoo, a free tool that runs several prompts on the same tests. **Seeing them side by side ends many arguments.**" },
    ],
    answer: "Code is enough when the answer can be checked exactly: a number, a label, valid JSON or a required word. You need a judge when several different wordings could be right, such as a summary or a friendly reply.",
    tryIt: "Do lessons 1 and 3 with ten examples of your own. Lesson 3 uses a paid API, so you can also read it and write the grader without calling a model.",
  },
  "SWE-bench/SWE-bench": {
    slug: "swe-bench", name: "SWE-bench",
    why: "You will see its scores in many model announcements. Reading the grading file shows what those percentages really mean.",
    map: [["swebench/harness/grading.py", "Turns test results into a verdict."], ["docs/assets/evaluation.md", "How to run an evaluation."], ["docs/assets/collection.md", "How tasks were collected from GitHub."]],
    ideas: [
      { title: "Two lists of tests", text: "One list has to go from failing to passing, which proves the bug is fixed. **The other must keep passing, which proves nothing else broke.**" },
      { title: "All or nothing", text: "Fixing four of five target tests is recorded as partial. **Only a full score on both lists counts as resolved.**" },
      { title: "Skipping is not passing", text: "A sneaky patch could make the target tests skip instead of fail. The code treats a skipped target test as a failure. **Someone thought like a cheater, and so should you.**" },
    ],
    answer: "It works out the share of fail-to-pass tests that now pass and the share of pass-to-pass tests that still pass. If both are 100%, the task is resolved. If some target tests are fixed and nothing broke, it is partial. Anything else is a no.",
    tryIt: "Call the mini version with an empty fail-to-pass list. It says 'resolved'. Why is that dangerous when you build your own tasks?",
  },
  "sierra-research/tau2-bench": {
    slug: "tau2-bench", name: "τ-bench",
    why: "Many benchmarks give the agent one instruction. Here it has a conversation with a customer while following company rules, which is much closer to real work.",
    map: [["data/tau2/domains/retail/policy.md", "The rules for the shop's agent."], ["data/tau2/domains/retail/tasks.json", "Customers, what they want and what should happen."], ["data/tau2/domains/retail/db.json", "The shop's data."], ["src/tau2", "The code that runs and grades it."]],
    ideas: [
      { title: "The customer is also simulated", text: "Each task describes a person: who they are, what they want and what they cannot remember. **A model plays that person**, so every conversation is a little different." },
      { title: "Rules that get in the way", text: "The agent must confirm someone's identity, and must get a clear yes before changing anything. **An impatient customer makes both rules hard to follow.**" },
      { title: "The task lists the right actions", text: "Tasks describe which tool calls should happen, such as finding the user and exchanging the right items. **So friendly words cannot hide a wrong change.**" },
    ],
    answer: "There is no single right answer, but a strong one is the rule to list the details and get a clear yes before any change. When a customer is in a hurry, skipping it feels helpful, and it is exactly how wrong orders get cancelled.",
    tryIt: "Write a rule of your own, such as 'never give a refund above 100', and add it to the mini version's check.",
  },
  "EleutherAI/lm-evaluation-harness": {
    slug: "lm-evaluation-harness", name: "LM Evaluation Harness",
    why: "Researchers use it to run many benchmarks in the same way. It shows how small settings can change a score.",
    map: [["docs/footguns.md", "Mistakes that catch people out."], ["docs/new_task_guide.md", "How to add a benchmark."], ["docs/decontamination.md", "Checking whether test data leaked."], ["lm_eval/tasks/gsm8k", "Maths problems, set up in several ways."]],
    ideas: [
      { title: "A benchmark is a settings file", text: "Most tasks are a short text file: where the data is, how to ask, when to stop and how to score. **You can read a whole benchmark in a minute.**" },
      { title: "One name, several versions", text: "The maths benchmark has several files, with and without worked examples. **A score means little until you know which version was used.**" },
      { title: "Quotes can break a score", text: "In these files, a new line written in single quotes is not a new line at all. The model then never stops where it should, **and the score changes with no error message**." },
    ],
    answer: "The clearest one is the new line in quotes. With single quotes it becomes a backslash and an n, so the stopping rule never matches. The model keeps writing, and a correct answer may be marked wrong.",
    tryIt: "Open two of the gsm8k files side by side and list every difference. Which one would you expect to score higher?",
  },
  "SWE-agent/mini-swe-agent": {
    slug: "mini-swe-agent", name: "mini-swe-agent",
    why: "It is a real coding agent whose core is small enough to read in one sitting. It proves that a simple loop can go a long way.",
    map: [["src/minisweagent/agents/default.py", "The loop, the limits and the history."], ["src/minisweagent/environments/local.py", "Runs commands on the computer."], ["src/minisweagent/run/hello_world.py", "The shortest way to start it."]],
    ideas: [
      { title: "Two functions do the work", text: "One asks the model for the next step, and the other runs the commands. **A step is just those two in a row.**" },
      { title: "Limits come before the call", text: "Steps, cost and time are checked before asking the model again. **It never spends money first and checks afterwards.**" },
      { title: "The agent says when it is done", text: "It finishes by printing one special line. The program watches for that line, **and only accepts it if the command succeeded**." },
    ],
    answer: "At least five. It can finish by submitting its work, reach the limit on steps or cost, run out of time, make too many badly formatted replies in a row, or stop on an unexpected error. Each one is saved with its own reason.",
    tryIt: "Add a cost limit to the mini version, where each step costs 1. Where does the check have to go?",
  },
  "modelcontextprotocol/servers": {
    slug: "mcp-servers", name: "MCP reference servers",
    why: "These servers were written to teach. The time server is a good first one, because everybody understands what it should do.",
    map: [["src/time", "Tells and converts the time. Written in Python."], ["src/fetch", "Reads web pages. Written in Python."], ["src/memory", "Stores facts for later. Written in TypeScript."]],
    ideas: [
      { title: "Small and useful", text: "The time server does one job. **Models do not know what time it is**, so even a tiny tool makes them more useful." },
      { title: "Errors are for the model", text: "The server catches mistakes it expects and answers with a message the model can read. **The model can then correct itself**, without bothering the user." },
      { title: "Two kinds of error", text: "A bad timezone is a normal mistake, so the model hears about it. Calling a tool that does not exist breaks the protocol itself. **The code treats those two cases differently.**" },
    ],
    answer: "The server catches the failed lookup and raises a tool error with a readable message. The model sees that message as the result of its call, and can try again with a valid name.",
    tryIt: "Improve the message in the mini version so that it suggests the closest valid timezone.",
  },
  "ashugh12/freeskills": {
    slug: "freeskills", name: "FreeSkills, this website",
    why: "You have already used it, so you know what the code is supposed to do. That makes it the easiest real codebase to practise on.",
    map: [["app", "The pages. Folder names become web addresses."], ["content", "Every lesson, role and repo guide, as plain data."], ["components", "The parts you click, such as the map and the quiz."], ["lib/progress.ts", "Remembers what you finished."], ["lib/steps.ts", "Turns lessons into the steps on a map."], ["scripts/check-content.ts", "Stops incomplete content from being published."]],
    ideas: [
      { title: "Content is separate from code", text: "Lessons live in data files and the pages only display them. **You can fix a lesson without touching any code**, which makes it a good first pull request." },
      { title: "One small file holds the progress", text: "Everything you finish is a list of names, such as 'ai-trainer/rubrics'. **The list is saved in your browser**, so there is no server and no account." },
      { title: "Pages listen for changes", text: "Buttons change the list, and every part that shows progress is told about it. **No page needs to know which button was pressed.**" },
    ],
    answer: "The button calls toggleDone in lib/progress.ts, which adds the lesson's id to a list and saves it in the browser. The map gets its steps from lib/steps.ts, where each step has the same id. When you open the map, it reads the list, compares the ids and colours the finished steps.",
    tryIt: "Run the site on your computer, then change the names of the levels in components/QuestMap.tsx and watch the map update.",
  },
};
