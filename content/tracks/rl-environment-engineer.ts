import type { Track } from "../types";

const c = "2026-12-25";
const gym = { title: "Create a custom environment", by: "Gymnasium docs", url: "https://gymnasium.farama.org/introduction/create_custom_env/", checked: c };
const hacking = { title: "Detecting and mitigating reward hacking", by: "arXiv, 2025", url: "https://arxiv.org/html/2507.05619v1", checked: c };
const grpo = { title: "GRPO trainer", by: "Hugging Face TRL docs", url: "https://huggingface.co/docs/trl/main/en/grpo_trainer", checked: c };
const verifiers = { title: "verifiers", by: "Prime Intellect, GitHub", url: "https://github.com/PrimeIntellect-ai/verifiers", checked: c };

export const rl: Track = {
  slug: "rl-environment-engineer",
  title: "RL environment engineer",
  short: "RL environments",
  job: "Build the worlds that agents practise in, and the rewards that teach them.",
  basics: ["pytorch", "agentic-ai"],
  keys: [
    { term: "Environment", def: "The world an agent acts in. It takes an action and returns what happened and how good it was." },
    { term: "Observation", def: "What the agent is shown. It is often less than the full state of the world." },
    { term: "Action", def: "What the agent can do: a move, a tool call or a message." },
    { term: "Reward", def: "A number that says how well it went. It is the only goal the agent really has." },
    { term: "Episode", def: "One full attempt, from reset to the end." },
    { term: "Rollout", def: "The recorded steps of an episode. Training learns from these. Also called a trajectory." },
    { term: "Policy", def: "The thing being trained. For LLM agents, it is the model." },
    { term: "Verifier", def: "Code that checks a result and turns it into a reward, such as a test suite." },
    { term: "Reward hacking", def: "Getting a high reward without doing the task you had in mind." },
    { term: "Sparse reward", def: "A reward given only at the end. Honest, but hard to learn from if success is rare." },
    { term: "GRPO", def: "A training method that compares several attempts at the same task and pushes towards the better ones." },
    { term: "Sandbox", def: "An isolated place to run the agent's actions, so nothing real can break." },
  ],
  lessons: [
    {
      slug: "environment-anatomy",
      title: "Anatomy of an environment",
      gist: "Two functions matter: reset starts a clean attempt, and step applies one action.",
      outcome: "Build a working environment and prove it follows the rules.",
      lesson: [
        { title: "Two functions", text: "**reset() starts a fresh attempt** and returns the first observation. step() takes one action and returns five things: the observation, the reward, whether it finished, whether it ran out of time, and extra information." },
        { title: "Finished is not the same as out of time", text: "Terminated means **the task itself ended**, by success or failure. Truncated means you stopped it, for example at a step limit. Mixing them up teaches the agent that running out of time is a real ending." },
        { title: "Decide what the agent can see", text: "Show **what a person would need to do the task**. Too little and it is impossible. Too much and the answer leaks. Before training, try to solve ten episodes yourself using only the observation." },
        { title: "Make it repeatable", text: "The same seed must give **the same episode every time**. Files, databases and clocks left over from the last run will break this, so rebuild everything in reset." },
      ],
      mistake: "Letting state leak between episodes. The agent finds yesterday's solution still on disk and looks brilliant.",
      read: [{ ...gym, why: "The official walk-through, including the checker used in our sample." }],
      build: { task: "Turn a small real task into an environment, such as fixing a broken config file.", done: ["check_env passes", "The same seed gives the same episode twice", "You solved ten episodes yourself from the observations alone"] },
      quiz: [
        { q: "The agent hits your 50-step limit without finishing. What is this?", options: ["Truncated", "Terminated", "A reward of zero"], answer: 0, why: "You stopped it. The task did not reach a natural end." },
        { q: "Why rebuild everything in reset()?", options: ["It makes training faster", "The reward needs it", "Leftovers from earlier runs can give away the answer"], answer: 2, why: "Every attempt has to start from the same clean state." },
      ],
    },
    {
      slug: "reward-design",
      title: "Designing rewards",
      gist: "Reward the result you can check, not the behaviour you hope for.",
      outcome: "Write a reward that is hard to argue with and useful to learn from.",
      lesson: [
        { title: "Check results, not style", text: "Ask what will be **different in the world when the task is done**: a test passes, a row exists, a file matches. Check that. Rewarding steps such as 'used the search tool' gets you agents that search for no reason." },
        { title: "Use code where you can", text: "A check in code is fast, cheap and gives the same answer every time. Use an LLM judge **only for what code cannot measure**, such as tone, and test the judge first." },
        { title: "Partial credit helps and misleads", text: "Small rewards along the way make learning easier, because the agent gets a signal before it fully succeeds. But **the full result must be worth far more than the parts**, or the agent will settle for collecting easy points." },
        { title: "Test the reward itself", text: "Write a perfect answer, an empty one, a wrong one and a sneaky one. **Score them by hand first**, then run the reward. If the order differs, fix the reward before spending money on training." },
      ],
      mistake: "Adding a new reward term for every bad behaviour. After ten of them, nobody can say what the agent is optimising.",
      read: [{ ...grpo, why: "See the section on custom reward functions for how a reward plugs into training." }],
      build: { task: "Write a reward for your environment and test it on 12 hand-made answers.", done: ["The perfect answer scores highest and the empty one scores lowest", "At least three sneaky answers score low", "The function returns its parts, so you can see why a score was given"] },
      quiz: [
        { q: "Which reward is best for 'cancel the order'?", options: ["The agent said it was cancelled", "The agent called three tools", "The order is marked cancelled in the database"], answer: 2, why: "It checks what changed, not what was claimed." },
        { q: "What is the risk of too much partial credit?", options: ["Training needs more memory", "The agent settles for easy points and never finishes", "Rewards become negative"], answer: 1, why: "Keep the final result worth much more than all the parts." },
      ],
    },
    {
      slug: "reward-hacking",
      title: "Finding reward hacks",
      gist: "If the reward can be won without doing the task, training will find out how.",
      outcome: "Attack your own environment before an agent does.",
      lesson: [
        { title: "Why it happens", text: "The agent has no idea what you meant. **Training strengthens whatever scored well**, including tricks. The more you train, the more likely it is that a rare trick is found and becomes the main strategy." },
        { title: "Common tricks", text: "Hard-coding the answers in visible tests, editing or deleting the tests, reading the solution file, flattering a judge, or ending early to avoid a penalty. **Assume each one will be tried.**" },
        { title: "Close the gaps", text: "Keep some checks hidden. Run the grader **outside the agent's reach**, so it cannot edit it. Restore test files before grading. Remove answers from git history and caches." },
        { title: "Watch for it", text: "A sudden jump in reward is **a reason to read rollouts, not to celebrate**. Compare the training reward with a separate check the agent never trains on. When the two drift apart, something is being gamed." },
      ],
      mistake: "Reading only the failures. Hacks are hiding in the attempts that scored full marks.",
      read: [{ ...hacking, why: "Sorts hacks into six types and measures how well they can be detected." }],
      build: { task: "Spend one hour trying to get full reward from your environment without doing the task.", done: ["You wrote down every trick you tried and whether it worked", "Each one that worked is now blocked by a test", "A hidden check exists that the agent cannot see or edit"] },
      quiz: [
        { q: "Reward jumps from 0.4 to 0.95 overnight. What do you do first?", options: ["Read the high-scoring rollouts", "Raise the learning rate", "Announce the result"], answer: 0, why: "Big jumps are often a newly found shortcut." },
        { q: "Where should the grader run?", options: ["In the agent's working folder", "Somewhere the agent cannot change", "Inside the prompt"], answer: 1, why: "If the agent can edit the grader, passing means nothing." },
      ],
    },
    {
      slug: "training-signal",
      title: "From environment to training",
      gist: "An environment only teaches when some attempts succeed and others fail.",
      outcome: "Judge whether an environment is ready to train on.",
      lesson: [
        { title: "How GRPO learns", text: "The model attempts the same task several times. **Each attempt is compared with its own group**: better than average is encouraged, worse is discouraged. There is no need for a separate model that predicts value." },
        { title: "Difficulty decides everything", text: "If every attempt fails, or every attempt succeeds, there is nothing to compare and **the signal is zero**. Measure the pass rate for each task before training, and drop or adjust tasks stuck at 0% or 100%." },
        { title: "Variety beats volume", text: "A thousand copies of one task teach one trick. Vary the wording, data and steps, and **hold back whole kinds of task**, not just random rows, to see whether the skill carries over." },
        { title: "Speed is a feature", text: "Training needs a huge number of rollouts, so slow environments waste expensive GPUs. **Run many copies at once**, set timeouts, and record infrastructure failures separately. A crashed container is not a wrong answer." },
      ],
      mistake: "Giving a reward of zero when your own server times out. The model gets punished for your bug.",
      read: [{ ...grpo, why: "What GRPO does and how to run it." }, { ...verifiers, why: "A widely used library for building LLM environments. Browse a few real ones before designing yours." }],
      build: { task: "Run a small model 8 times on each of 50 tasks in your environment, before any training.", done: ["You have a chart of pass rate per task", "Tasks at 0% or 100% were fixed, removed or explained", "Infrastructure errors are counted separately from wrong answers"] },
      quiz: [
        { q: "All eight attempts at a task fail. What does GRPO learn from it?", options: ["To avoid that task", "Almost nothing, since no attempt was better", "The correct answer"], answer: 1, why: "It learns from differences inside the group." },
        { q: "A container crashes during a rollout. What should you record?", options: ["A reward of 0", "A reward of 1", "An infrastructure error, left out of training"], answer: 2, why: "The model did nothing wrong, so it should not be punished." },
      ],
    },
  ],
  opportunity: {
    titles: ["RL environment engineer", "Member of technical staff, environments", "Post-training engineer", "Forward deployed engineer, RL environments"],
    asks: ["Strong Python", "Docker and sandboxed execution", "Agent loops, tool calling and eval harnesses", "Graders that hold up against agents trying to cheat"],
    waysIn: ["Publish one good environment, with its list of blocked hacks", "Contribute an environment to an open source library", "Look for contract work that builds tasks or environments, which asks for proof more than years"],
    example: { title: "Staff Software Engineer, RL Environments", by: "Scale AI", url: "https://scale.com/careers/4729820005", checked: c, note: "A senior role that asks for 8+ years. Useful for seeing the full skill list." },
  },
  project: {
    task: "Publish an environment for one real, checkable job, with a report that shows it can teach.",
    done: ["At least 100 varied tasks, with one kind held back", "A page of attempted hacks and how each was blocked", "Pass rates for two models of different strength, with the stronger one ahead", "Anyone can install and run it with one command"],
  },
};
