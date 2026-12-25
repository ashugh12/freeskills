import type { Track } from "../types";

const c = "2026-12-25";
const effective = { title: "Building effective agents", by: "Anthropic", url: "https://www.anthropic.com/research/building-effective-agents", checked: c };
const tools = { title: "Writing effective tools for agents", by: "Anthropic", url: "https://anthropic.com/engineering/writing-tools-for-agents", checked: c };
const long = { title: "Effective harnesses for long-running agents", by: "Anthropic", url: "https://anthropic.com/engineering/effective-harnesses-for-long-running-agents", checked: c };
const context = { title: "Effective context engineering for AI agents", by: "Anthropic", url: "https://anthropic.com/engineering/effective-context-engineering-for-ai-agents", checked: c };
const mcp = { title: "MCP security best practices", by: "Official MCP docs", url: "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices.md", checked: c };

export const harness: Track = {
  slug: "agent-harness-engineer",
  title: "Agent harness engineer",
  short: "Agent harnesses",
  job: "Build everything around the model: the loop, tools, memory and safety limits.",
  basics: ["agentic-ai", "agent-knowledge-base"],
  keys: [
    { term: "Harness", def: "All the code around the model that lets it act. Also called a scaffold." },
    { term: "Agent loop", def: "Ask the model, run its tool call, return the result, repeat." },
    { term: "Tool", def: "A function the model can ask for. The name and description are its instructions." },
    { term: "Context window", def: "Everything the model can see at once. It is limited, so treat it as a budget." },
    { term: "Compaction", def: "Replacing a long history with a short summary so work can continue." },
    { term: "Just-in-time context", def: "Giving the agent links or paths, and loading the content only when needed." },
    { term: "Progress file", def: "Notes on disk that tell the next session what is done and what is left." },
    { term: "Subagent", def: "A separate agent with its own clean context that returns only a short result." },
    { term: "Stop condition", def: "The rule that ends the loop: done, out of budget, or stuck." },
    { term: "Approval gate", def: "A pause where a person must agree before a risky action." },
    { term: "Idempotent", def: "Safe to run twice. The second run changes nothing." },
    { term: "Prompt injection", def: "Instructions hidden in content the agent reads, trying to take control of it." },
  ],
  lessons: [
    {
      slug: "the-loop",
      title: "The loop and its limits",
      gist: "The loop is ten lines. Knowing when to stop is the real work.",
      outcome: "Write a loop that always ends, and says why.",
      lesson: [
        { title: "The core", text: "Send the history, get a tool call, run it, add the result, repeat. **Everything else in a harness protects this loop** or feeds it better information." },
        { title: "Four ways to stop", text: "The task is done, the budget is spent, the agent is stuck, or a person is needed. **Return the reason every time.** 'Stopped: repeating itself' is something you can fix. A silent timeout is not." },
        { title: "Notice when it is stuck", text: "Agents repeat a failing call, or swap between two of them. Compare each call with recent ones, and **step in with new information** before you give up, such as 'this returned nothing twice, try another word'." },
        { title: "Do not believe 'done'", text: "Models often stop early and say all is well. **Let a check decide**: run the tests, look at the file, compare with the goal. If it fails, send the failure back into the loop." },
      ],
      mistake: "Fixing every problem with a longer prompt. If the loop allows a bad action, change the loop.",
      read: [{ ...effective, why: "Start here for the patterns, and for reasons to keep the design simple." }],
      build: { task: "Write a harness of under 150 lines for one real task, with no framework.", done: ["Each stop reason is returned and tested", "A repeated call is noticed", "'Done' is only accepted after a check passes"] },
      quiz: [
        { q: "The agent says the bug is fixed. What should the harness do?", options: ["Stop and report success", "Run the tests before accepting it", "Ask the agent if it is sure"], answer: 1, why: "A check is evidence. A claim is not." },
        { q: "Why return the reason for stopping?", options: ["You can see what to fix", "The model needs it to learn", "It saves tokens"], answer: 0, why: "Each reason points to a different repair." },
      ],
    },
    {
      slug: "tools",
      title: "Tools an agent can use well",
      gist: "Design tools for a reader who sees only the name, description and result.",
      outcome: "Turn an API into a few tools that an agent rarely misuses.",
      lesson: [
        { title: "Fewer and larger", text: "Do not wrap every endpoint. **Build tools around jobs**, such as 'schedule a meeting', instead of three tools for users, calendars and events." },
        { title: "Return less", text: "Every result takes up space in the context window. Give names instead of long IDs, limit the number of rows, and **say how to get more**, as the sample does." },
        { title: "Errors are instructions", text: "The agent reads the error and tries again. 'Invalid input' leads nowhere. **'Use one of: late, sent'** gets it right on the next attempt." },
        { title: "Test tools like products", text: "Give an agent 20 realistic tasks and read where it picks the wrong tool. **Rewrite the description and run it again.** Small wording changes can make a big difference." },
      ],
      mistake: "Two tools with overlapping jobs. If you hesitate over which to use, the agent will too.",
      read: [{ ...tools, why: "Practical rules for naming, results and descriptions, with examples." }],
      build: { task: "Take an API with at least 10 endpoints and expose it as four tools or fewer.", done: ["An agent picks the right tool in 18 of 20 tasks", "No result is longer than a limit you set", "Every error says what to do next"] },
      quiz: [
        { q: "Which error message helps an agent most?", options: ["Error 400", "Something went wrong", "Unknown status. Use one of: late, sent"], answer: 2, why: "It tells the agent exactly how to correct the call." },
        { q: "A search returns 5,000 rows. What should the tool do?", options: ["Return all of them", "Return a few, the total, and how to narrow the search", "Return an error"], answer: 1, why: "The agent gets what it needs without flooding its context." },
      ],
    },
    {
      slug: "long-tasks",
      title: "Work that outlasts the context window",
      gist: "Keep progress outside the model, so any session can pick it up.",
      outcome: "Run a task over many sessions without losing the thread.",
      lesson: [
        { title: "Sessions forget", text: "A long job will not fit in one context window. Each new session begins knowing nothing, like **a new colleague on every shift**. Leave proper handover notes." },
        { title: "Three things to save", text: "A list of what must work and its status, a short progress log, and clean commits. **Files survive when the context does not.** Anthropic used JSON for the list, because models were less likely to overwrite it by accident." },
        { title: "One thing at a time", text: "Agents try to do everything at once and leave it half finished. Make each session **pick one item, finish it, test it and save it**." },
        { title: "Compact or start again", text: "Compaction keeps the conversation going but loses detail. A fresh session with good notes is cleaner. Subagents help with research, since **only the summary comes back**." },
      ],
      mistake: "Letting an agent mark its own work as passing without running it. The list becomes fiction.",
      read: [{ ...long, why: "The source of the feature list and progress log approach." }, { ...context, why: "Explains compaction, note-taking and subagents." }],
      build: { task: "Have an agent build a small app over at least five separate sessions.", done: ["Each session starts by reading the saved state", "You stopped one halfway and the next recovered", "Every item marked as passing has a test"] },
      quiz: [
        { q: "What should a new session do first?", options: ["Read the progress notes and check that things still work", "Start the next feature", "Rewrite the plan"], answer: 0, why: "Otherwise it may repeat work or build on something broken." },
        { q: "What is the main benefit of a subagent?", options: ["It is always cheaper", "Its reading stays out of the main context", "It cannot make mistakes"], answer: 1, why: "Only its short result comes back to the main agent." },
      ],
    },
    {
      slug: "permissions",
      title: "Permissions and recovery",
      gist: "Assume the agent will be tricked one day. Limit what happens next.",
      outcome: "Make an agent safe by design, not by polite request.",
      lesson: [
        { title: "Sort actions by risk", text: "Reading is usually fine. Sending or spending needs approval. Deleting may never be allowed. **Refuse anything you have not listed.**" },
        { title: "Injection is not solved", text: "A web page or email can carry instructions, and no prompt stops every one. The dangerous mix is **private data, untrusted content and a way to send things out**. Remove one of the three." },
        { title: "Ask less, but better", text: "People who see fifty approvals stop reading them. Ask only when it matters, and **show exactly what will happen**: who gets the email and what it says." },
        { title: "Make retries harmless", text: "Networks fail after the action but before the reply. Give each action a key and **check whether it was already done**. In the sample, the second attempt to send does nothing." },
      ],
      mistake: "Giving the agent your own account. Give it a separate one with only the access it needs.",
      read: [{ ...mcp, why: "Real attacks on tool-using systems, with the fix for each." }],
      build: { task: "Attack your own agent, then fix what you find.", done: ["Ten injection attempts hidden in files or pages all fail to cause an action", "Every risky action shows its full effect before approval", "Cutting the network halfway never causes a double action"] },
      quiz: [
        { q: "Your agent reads private email and browses the web. What is the most important limit?", options: ["A shorter prompt", "A faster model", "Control over how it can send data out"], answer: 2, why: "Without a way out, stolen data cannot leave." },
        { q: "What should happen when the agent calls a tool that is not on your list?", options: ["Refuse it", "Allow it once", "Ask the model whether it is safe"], answer: 0, why: "Refusing by default means that a forgotten rule fails safely." },
      ],
    },
  ],
  opportunity: {
    titles: ["Agent harness engineer", "Agent infrastructure engineer", "Software engineer, agents", "AI engineer"],
    asks: ["Building or changing an agent harness", "Prompts, tools and memory working together", "Running evals and fixing regressions", "Sandboxes and safe execution"],
    waysIn: ["Publish a small harness with results, not just a demo", "Contribute to an open source agent project", "Automate one real job at work and measure the time saved"],
    example: { title: "Agent Harness Engineer", by: "Viktor.com", url: "https://dynamitejobs.com/company/viktorcom/remote-job/agent-harness-engineer", checked: c, note: "This listing is closed. It is kept here to show what the job involves." },
  },
  project: {
    task: "Build a harness that finishes a real job of at least one hour without your help.",
    done: ["It survives being stopped at a random moment", "A log explains every stop, retry and approval", "Results on 20 tasks, compared with a simple loop", "A page listing the attacks you tried"],
  },
};
