/** One skill, from the first lesson to getting better at it every day. Outside sources only; we choose and order them. */
export type Src = { title: string; by: string; url: string; line: string; note?: string };
export type Skill = {
  slug: string; name: string; line: string;
  /** What a normal day in this work looks like. */
  day: string;
  foundations: Src[];
  ideas: [name: string, meaning: string][];
  tools: { name: string; url: string; use: string; how: string }[];
  build: { title: string; text: string };
  /** Our own course on this skill, if there is one. */
  ours?: { href: string; title: string };
  compete: Src;
  /** Hackathons from content/cards.ts that suit this skill. */
  hackathons?: string[];
  jobs: { titles: string[]; ask: string[]; more?: Src[] };
  certificates: Src[];
  next: [slug: string, why: string][];
  people: [name: string, handle: string, why: string][];
  letters: Src[];
  /** Five short exercises. The page shows one a day. */
  daily: [string, string, string, string, string];
};
type S = [title: string, by: string, url: string, line: string, note?: string];
const s = (...[title, by, url, line, note]: S): Src => ({ title, by, url, line, note });
const ocw = (path: string) => `https://ocw.mit.edu/courses/${path}/`;

const pragmatic = s("The Pragmatic Engineer", "Gergely Orosz", "https://newsletter.pragmaticengineer.com/", "What is changing in software jobs and big companies.", "Some issues are for paying readers.");
const bytebytego = s("ByteByteGo", "Alex Xu", "https://blog.bytebytego.com/", "One system explained with a drawing.", "Some issues are for paying readers.");
const latent = s("Latent Space", "swyx and Alessio", "https://www.latent.space/", "Interviews and analysis for people who build with AI.");
const simon = s("Simon Willison's newsletter", "Simon Willison", "https://simonw.substack.com/", "He tests new models and tools, and shows exactly what happened.");
const kaggle = s("Kaggle competitions", "Kaggle", "https://www.kaggle.com/competitions", "Start with the ones marked Getting Started.");
const fcc = (title: string, line: string): Src => s(title, "freeCodeCamp", "https://www.freecodecamp.org/learn/", line);
const claudeApi = s("Building with the Claude API", "Anthropic Academy", "https://anthropic.skilljar.com/", "Tools, agents and evaluation, with a certificate at the end.", "Look for the course by name on this page. Free with an email sign-up.");
const hfAgents = s("AI Agents Course", "Hugging Face", "https://huggingface.co/learn/agents-course/unit0/introduction", "Ends with an agent that has to pass a test.");
const zero = s("Neural Networks: Zero to Hero", "Andrej Karpathy, YouTube", "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", "Build a small GPT from nothing, line by line.");
const cs336 = s("Language Modeling from Scratch, CS336", "Stanford, YouTube", "https://www.youtube.com/playlist?list=PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_", "From tokens to training on many GPUs. Hard and very complete.");
const effective = s("Building effective agents", "Anthropic", "https://www.anthropic.com/engineering/building-effective-agents", "The clearest short guide to when an agent helps, and when it does not.");
const simonW: [string, string, string] = ["Simon Willison", "simonw", "Careful tests of what AI tools really do"];
const swyx: [string, string, string] = ["swyx", "swyx", "Follows the whole field of AI engineering"];
const orosz: [string, string, string] = ["Gergely Orosz", "GergelyOrosz", "How engineering teams and hiring work"];

export const skills: Skill[] = [
  {
    slug: "frontend", name: "Frontend engineer", line: "Build the part that people see and touch.",
    day: "Turn a design into a page that is fast, works on every screen and is easy to use.",
    foundations: [
      s("HTML and CSS for beginners", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=dX8396ZmSPk", "Make your first page while you watch."),
      s("Learn CSS", "Google, web.dev", "https://web.dev/learn/css", "Short modules with small tests. Made by the Chrome team."),
      s("The modern JavaScript tutorial", "javascript.info", "https://javascript.info/", "The language, from the first line to the hard parts."),
    ],
    ideas: [["Component", "A piece of the screen with its own look and behaviour, used again and again."], ["State", "What the page remembers right now, such as an open menu."], ["Rendering", "Turning code and data into what you see. It can happen on the server or in the browser."], ["Responsive layout", "One page that rearranges itself for any screen."], ["Accessibility", "It works with a keyboard and a screen reader too."], ["Core Web Vitals", "Three measures of how fast and steady a page feels."]],
    tools: [
      { name: "React", url: "https://react.dev/learn", use: "Interfaces made of components. The most requested choice.", how: "You describe the screen for each state. React works out what changed and updates only that." },
      { name: "Next.js", url: "https://nextjs.org/learn", use: "Whole sites with React, including pages and data.", how: "It can prepare pages on a server or at build time, so the browser has less to do." },
      { name: "Tailwind CSS", url: "https://tailwindcss.com/docs", use: "Styling without leaving your markup.", how: "Small classes do one thing each. Only the classes you use end up in the final file." },
    ],
    build: { title: "Rebuild one screen you use every day", text: "Pick a page from an app you like. Rebuild it in React for phone and laptop, make it work with the keyboard only, and publish it." },
    compete: s("Frontend Mentor challenges", "Frontend Mentor", "https://www.frontendmentor.io/", "Real designs to rebuild, with feedback from others.", "Some challenges are paid."), hackathons: ["ghw-beginners", "developerweek"],
    jobs: { titles: ["Frontend engineer", "React developer", "UI engineer"], ask: ["JavaScript and TypeScript", "React, and often Next.js", "CSS without fear", "Testing", "Speed and accessibility"] },
    certificates: [fcc("Responsive web design and front end certifications", "Free. You earn them by building projects.")],
    next: [["backend", "Finish a feature on your own"], ["agentic-engineer", "Put AI inside the interface"]],
    people: [["Addy Osmani", "addyosmani", "Page speed and coding with AI"], ["Kent C. Dodds", "kentcdodds", "React and testing"], ["Wes Bos", "wesbos", "JavaScript and CSS tips"]],
    letters: [s("Frontend Focus", "Cooperpress", "https://frontendfoc.us/", "A short weekly list of the best links."), s("This Week in React", "Sébastien Lorber", "https://thisweekinreact.com/", "Everything new in React, once a week.")],
    daily: ["Copy one small detail from a site you like: a button, a menu, a card.", "Use a page with the keyboard only. Note what breaks and why.", "Read one MDN page about a CSS property you never use, and try it.", "Run Lighthouse on any site and fix or explain one warning.", "Rebuild a component you made last week in half the code."],
  },
  {
    slug: "backend", name: "Backend engineer", line: "Build what happens after the click.",
    day: "Design an API, store data safely and find out why a request is slow.",
    foundations: [
      s("CS50x", "Harvard", "https://cs50.harvard.edu/x/", "How computers, memory and data work, from zero."),
      s("SQL for beginners", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=HXV3zeQKqGY", "Every backend stores something. Start here."),
      s("Python API development", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=0sOvCWFmrtA", "A complete API with a database, tests and deployment."),
    ],
    ideas: [["API", "The agreed way for programs to ask each other for something."], ["Index", "A shortcut that lets a database find rows without reading them all."], ["Transaction", "Several changes that all happen, or none do."], ["Cache", "A nearby copy of an answer, so you do not work it out twice."], ["Queue", "A waiting line for work that does not have to finish now."], ["Idempotency", "Doing it twice has the same effect as once. Payments need this."]],
    tools: [
      { name: "FastAPI", url: "https://fastapi.tiangolo.com/tutorial/", use: "APIs in Python, quickly.", how: "It reads your type hints, checks every request against them and writes the documentation for you." },
      { name: "PostgreSQL", url: "https://www.postgresql.org/docs/current/tutorial.html", use: "The database to learn first.", how: "Readers and writers do not block each other, because it keeps versions of each row." },
      { name: "Redis", url: "https://redis.io/docs/latest/develop/", use: "Caches, counters and queues.", how: "It keeps data in memory, so answers come back very fast." },
    ],
    build: { title: "A link shortener that survives", text: "Shorten links, count clicks and limit abuse. Load test it, find the slowest query with EXPLAIN, fix it, and write down the before and after." },
    compete: s("Coding Challenges", "John Crickett", "https://codingchallenges.fyi/", "Build your own Redis, web server or load balancer, step by step."), hackathons: ["ghw-beginners", "developerweek"],
    jobs: { titles: ["Backend engineer", "API developer", "Python or Go developer"], ask: ["One language in depth", "SQL and schema design", "REST or gRPC", "Docker and one cloud", "Debugging in production"] },
    certificates: [s("Introduction to Databases with SQL", "Harvard, CS50", "https://cs50.harvard.edu/sql/", "Seven weeks of SQL with real problems.", "The certificate from CS50 is free. The one from edX costs money."), s("Skills verification", "HackerRank", "https://www.hackerrank.com/skills-verification", "Free timed tests in SQL, Python and problem solving."), s("Postman Academy", "Postman", "https://academy.postman.com/", "Free badges on designing and testing APIs.")],
    next: [["cloud", "Run what you build"], ["ai-inference", "Serving models is backend work with GPUs"]],
    people: [["Arpit Bhayani", "arpit_bhayani", "Databases from the inside"], ["Hussein Nasser", "hnasr", "Networks and databases, explained slowly"], orosz, ["Mitchell Hashimoto", "mitchellh", "Builds serious systems in public"]],
    letters: [bytebytego, pragmatic],
    daily: ["Run EXPLAIN on one query and say in words what it does.", "Read one engineering blog post about an outage. What was the first cause?", "Solve one SQL exercise without looking anything up.", "Add one test for a case that would embarrass you.", "Draw the path of one request, from the browser to the database and back."],
  },
  {
    slug: "full-stack", name: "Full stack engineer", line: "Take an idea to a working product on your own.",
    day: "Change the database, the API and the screen for one feature, then ship it.",
    foundations: [
      s("The Odin Project", "Open source community", "https://www.theodinproject.com/", "A full path from zero, built around projects."),
      s("Full Stack Open", "University of Helsinki", "https://fullstackopen.com/en/", "React, Node, databases and testing, at university level."),
      s("Git and GitHub crash course", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=mAFoROnOfHs", "Save your work and share it like a team does."),
    ],
    ideas: [["Vertical slice", "Build one small feature through every layer, before the next one."], ["Authentication", "Proving who someone is. Use a trusted library, never your own."], ["Authorisation", "What that person is allowed to do. Check it on the server."], ["Validation", "Never trust input, even from your own form."], ["Migration", "A recorded change to the database that you can repeat."], ["Deployment", "Putting it where others can use it, again and again, safely."]],
    tools: [
      { name: "Next.js", url: "https://nextjs.org/learn", use: "Screen and server code in one project.", how: "Each file is a page or an API. You choose what runs on the server and what runs in the browser." },
      { name: "Supabase", url: "https://supabase.com/docs", use: "A database, sign-in and storage, ready to use.", how: "It is PostgreSQL with rules on each row that decide who can read or change it." },
      { name: "Playwright", url: "https://playwright.dev/docs/intro", use: "Tests that click through your app.", how: "It drives a real browser and waits until things are ready, as a person would." },
    ],
    build: { title: "Something one real person needs", text: "Ask a shop, a teacher or a club what they still do by hand. Build the smallest version, put it online and watch them use it." }, ours: { href: "/earn/", title: "Turn it into your first paying customer" },
    compete: s("Global Hack Week", "Major League Hacking", "https://ghw.mlh.com/", "A week of small challenges, online and free."), hackathons: ["ghw-beginners", "hackground", "developerweek"],
    jobs: { titles: ["Full stack engineer", "Product engineer", "Founding engineer"], ask: ["React and one backend", "A database you know well", "Shipping alone", "Good judgement about what to skip", "Using AI tools with care"] },
    certificates: [s("Full Stack Open certificate", "University of Helsinki", "https://fullstackopen.com/en/", "Free certificate for the parts you complete."), fcc("Developer certifications", "Free, and based on projects.")],
    next: [["agentic-engineer", "The most asked-for addition to a product"], ["cloud", "Keep it running when people arrive"]],
    people: [["Guillermo Rauch", "rauchg", "Where web products are going"], ["Kent C. Dodds", "kentcdodds", "Full stack React"], orosz],
    letters: [pragmatic, s("Bytes", "ui.dev", "https://bytes.dev/", "JavaScript news that is actually fun to read.")],
    daily: ["Ship one tiny improvement. Really ship it.", "Remove one thing from your project that nobody uses.", "Read one pull request in a project you use.", "Write down one thing that confused a user, and fix its words.", "Break your own app on purpose for ten minutes."],
  },
  {
    slug: "agentic-engineer", name: "Agentic engineer", line: "Build AI that does tasks, not only answers.",
    day: "Give a model tools and limits, read where it went wrong, and fix the cause.",
    foundations: [
      s("Python course, CS50P", "Harvard, YouTube", "https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V", "Enough Python to build everything below."),
      effective, hfAgents,
    ],
    ideas: [["Agent loop", "The model picks an action, sees the result, and repeats until it is done."], ["Tool call", "The model asks your code to do something, such as search or send."], ["Context", "Everything the model can see now. Space is limited, so choose well."], ["MCP", "A common plug between AI apps and outside tools."], ["Prompt injection", "Text from outside that tries to give your agent orders."], ["Human approval", "A stop before anything that cannot be undone."]],
    tools: [
      { name: "Model Context Protocol", url: "https://modelcontextprotocol.io/", use: "Connecting any AI app to your tools and data.", how: "A small server lists its tools. The AI app asks for them by name and gets results back." },
      { name: "LangGraph", url: "https://docs.langchain.com/oss/python/langgraph/overview", use: "Agents with several steps and branches.", how: "You draw the steps as a graph. The state is saved after each one, so it can stop and continue." },
      { name: "OpenAI Agents SDK", url: "https://openai.github.io/openai-agents-python/", use: "A small library for agents and handoffs.", how: "It runs the loop for you, and records every step so you can read it later." },
    ],
    build: { title: "An agent for one boring job", text: "Choose a job you do each week. Give the agent three tools at most, make it ask before it changes anything, and test it on 20 real cases." }, ours: { href: "/roles/agent-harness-engineer/", title: "Build the loop yourself, in four lessons" },
    compete: s("Hack a week with agents", "Major League Hacking", "https://ghw.mlh.com/", "Global Hack Week has a week on agents."), hackathons: ["ghw-agents", "open-agentic-web", "speed-demon", "twilio-voice"],
    jobs: { titles: ["AI engineer", "Agent engineer", "Applied AI engineer"], ask: ["Python or TypeScript", "Building with model APIs", "Evals", "Retrieval and tools", "A live demo they can try"] },
    certificates: [claudeApi, hfAgents],
    next: [["eval-engineer", "Prove that your agent works"], ["harness-engineer", "Go one level deeper"]],
    people: [simonW, swyx, ["Boris Cherny", "bcherny", "Created Claude Code"]],
    letters: [latent, simon],
    daily: ["Read one full agent transcript. Mark the first wrong step.", "Remove one tool from your agent and see if anyone would notice.", "Rewrite one tool description so a stranger would use it right.", "Try to trick your own agent with text in a web page or file.", "Do one task by hand first, and write the steps down."],
  },
  {
    slug: "harness-engineer", name: "Harness engineer", line: "Build the machine around the model.",
    day: "Improve the loop, tools, memory and permissions, so the same model does better work.",
    foundations: [
      effective,
      s("Harness engineering and context curation", "Google Cloud Tech, YouTube", "https://www.youtube.com/watch?v=NcHnt6ItJPM", "What a harness is and why it matters."),
      s("Build a coding agent harness from an empty loop", "AI Engineer, YouTube", "https://www.youtube.com/watch?v=hUCn9ZnXujQ", "Starts with nothing and ends with a working agent."),
    ],
    ideas: [["Harness", "All the code around the model: loop, tools, memory, limits."], ["Compaction", "Summing up old steps, so a long task still fits."], ["Sandbox", "A closed place where mistakes cannot hurt anything."], ["Permission", "What it may do alone, and what it must ask about."], ["Subagent", "A helper with a clean context and one clear job."], ["Trace", "The full record of a run. Your most useful debugging tool."]],
    tools: [
      { name: "mini-swe-agent", url: "https://github.com/SWE-agent/mini-swe-agent", use: "Reading a complete harness in one sitting.", how: "The model writes one shell command at a time. The harness runs it and returns the output." },
      { name: "Harbor", url: "https://github.com/harbor-framework/harbor", use: "Testing agents on real tasks.", how: "Each task runs in its own container, and a script checks the result at the end." },
      { name: "Langfuse", url: "https://langfuse.com/docs", use: "Seeing every step of a run.", how: "It records each model and tool call with its time and cost, so you can compare runs." },
    ],
    build: { title: "The same model, a better harness", text: "Write a loop with one tool. Score it on ten tasks. Change one thing at a time, and keep only the changes that raise the score." }, ours: { href: "/roles/agent-harness-engineer/", title: "Our four lessons, with code that runs" },
    compete: s("Terminal-Bench", "Stanford and Laude Institute", "https://www.tbench.ai/", "A public ranking of agents on terminal tasks."), hackathons: ["speed-demon", "ghw-agents"],
    jobs: { titles: ["Agent infrastructure engineer", "AI engineer, coding agents", "Software engineer, agents"], ask: ["Strong software engineering", "Reading long traces", "Sandboxes and security", "Evals", "Taste for simple tools"] },
    certificates: [s("Claude Code and MCP courses", "Anthropic Academy", "https://anthropic.skilljar.com/", "Free courses on Claude Code, subagents and MCP, with certificates."), hfAgents],
    next: [["eval-engineer", "You cannot improve what you do not measure"], ["rl-engineer", "The same skills, used to train models"]],
    people: [["Boris Cherny", "bcherny", "Created Claude Code"], simonW, ["Hamel Husain", "HamelHusain", "Finds out why AI products fail"]],
    letters: [latent, simon],
    daily: ["Read one trace from start to end. Where was time wasted?", "Cut ten lines from your system prompt and test again.", "Read 100 lines of an open source harness.", "Make one tool's error message tell the model what to do next.", "List what your agent can break. Close one gap."],
  },
  {
    slug: "eval-engineer", name: "Eval engineer", line: "Find out whether the AI really works.",
    day: "Read failures, turn them into tests, and stop a bad version before users see it.",
    foundations: [
      s("Demystifying evals for AI agents", "Anthropic", "https://anthropic.com/engineering/demystifying-evals-for-ai-agents", "The clearest long read on testing agents."),
      s("Your AI product needs evals", "Hamel Husain", "https://hamel.dev/blog/posts/evals/", "Where to start, with a real product as the example."),
      s("How to evaluate LLM applications", "CampusX, YouTube", "https://www.youtube.com/watch?v=Pv4mkG2K_s8", "The whole workflow in one video."),
    ],
    ideas: [["Error analysis", "Read real failures and sort them, before writing any metric."], ["Golden set", "Cases with answers you trust."], ["Grader", "Code, a person or a model that decides if an answer is good."], ["LLM as judge", "A model that grades another. Check it against people first."], ["Regression", "Something that worked before and is now broken."], ["Contamination", "The model has already seen the test."]],
    tools: [
      { name: "Inspect", url: "https://inspect.aisi.org.uk/", use: "Serious evals in Python.", how: "A task joins a dataset, a solver and a scorer. Every run is saved, so you can read it later." },
      { name: "promptfoo", url: "https://www.promptfoo.dev/docs/intro/", use: "Fast comparisons of prompts and models.", how: "You list cases and checks in one file, and it fills in a table of results." },
      { name: "Langfuse", url: "https://langfuse.com/docs", use: "Scoring what happens with real users.", how: "It stores real conversations, so you can grade a sample of them." },
    ],
    build: { title: "Grade a product you did not make", text: "Collect 50 real questions for a public AI assistant. Read the failures, name the three main kinds, and write a grader that catches them." }, ours: { href: "/roles/eval-engineer/", title: "Our four lessons, with code that runs" },
    compete: kaggle, hackathons: ["ghw-agents"],
    jobs: { titles: ["Evals engineer", "AI quality engineer", "Applied scientist, evaluation"], ask: ["Python and data work", "Statistics you can explain", "Careful reading", "Knowledge of one field", "Clear writing"] },
    certificates: [s("Evaluating and debugging generative AI", "DeepLearning.AI", "https://www.deeplearning.ai/short-courses/evaluating-debugging-generative-ai/", "A short free course.", "Certificate terms change. Check the course page.")],
    next: [["rl-engineer", "A good grader is half of an environment"], ["agentic-engineer", "Fix what you find"]],
    people: [["Hamel Husain", "HamelHusain", "Practical evals"], ["Nathan Lambert", "natolambert", "What benchmarks really say"], simonW],
    letters: [s("Hamel's blog", "Hamel Husain", "https://hamel.dev/", "Field notes on evals."), latent],
    daily: ["Read ten answers and label them. No code.", "Find one test case that is wrong, and fix it.", "Grade five answers twice, a day apart. Do you agree with yourself?", "Write one case that a lazy model would pass by luck.", "Explain one score to a friend who is not technical."],
  },
  {
    slug: "rl-engineer", name: "RL environment engineer", line: "Build the worlds where models practise.",
    day: "Design a task, a reward and a check, then find how the model cheats.",
    foundations: [
      s("Deep RL Course", "Hugging Face", "https://huggingface.co/learn/deep-rl-course/unit0/introduction", "Theory and code, from the first agent."),
      s("Spinning Up in Deep RL", "OpenAI", "https://spinningup.openai.com/en/latest/", "The key ideas and papers, in order."),
      s("Introduction to reinforcement learning", "DeepMind and UCL, YouTube", "https://www.youtube.com/playlist?list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ", "University lectures by people who made the field."),
    ],
    ideas: [["Environment", "The world, the allowed actions and the rules."], ["Reward", "The number that says how well it went. It teaches exactly what you wrote."], ["Reward hacking", "A high score without doing the job."], ["Verifier", "Code that checks the result and cannot be fooled easily."], ["Rollout", "One full attempt, from start to finish."], ["GRPO", "Compare several attempts at one task and push towards the better ones."]],
    tools: [
      { name: "Gymnasium", url: "https://gymnasium.farama.org/", use: "The standard shape of an environment.", how: "Two calls do the work: reset starts a round, and step takes an action and returns a reward." },
      { name: "Verifiers", url: "https://github.com/PrimeIntellect-ai/verifiers", use: "Environments for language models.", how: "You join a dataset, a conversation rule and a scoring rubric in one Python module." },
      { name: "TRL", url: "https://huggingface.co/docs/trl/index", use: "Training models with your rewards.", how: "You pass in a model, data and a reward function. It runs methods such as GRPO." },
    ],
    build: { title: "One environment that is hard to cheat", text: "Choose a task with a checkable answer. Write the verifier, then spend an hour trying to get full marks without solving it. Close each hole." }, ours: { href: "/roles/rl-environment-engineer/", title: "Our four lessons, with code that runs" },
    compete: s("Environments Hub", "Prime Intellect", "https://app.primeintellect.ai/dashboard/environments", "Publish your environment where others can use it."), hackathons: ["ghw-agents"],
    jobs: { titles: ["RL environment engineer", "Research engineer, post-training", "RL engineer"], ask: ["Strong Python", "Containers", "Knowing a real field well", "Thinking like a cheater", "Public environments they can run"] },
    certificates: [s("Deep RL Course certificate", "Hugging Face", "https://huggingface.co/learn/deep-rl-course/unit0/introduction", "Free, for finishing the exercises.", "Check that the hands-on scoring is still open.")],
    next: [["ai-infra", "Training needs many machines"], ["eval-engineer", "The same craft, used for testing"]],
    people: [["Prime Intellect", "PrimeIntellect", "The team behind Verifiers"], ["Nathan Lambert", "natolambert", "Post-training, explained"], ["Andrej Karpathy", "karpathy", "Ideas before they are common"]],
    letters: [s("Interconnects", "Nathan Lambert", "https://www.interconnects.ai/", "How open models are trained."), latent],
    daily: ["Look at one environment on GitHub. How would you cheat it?", "Write one reward in words before you write it in code.", "Read ten rollouts and look for the laziest win.", "Make one task a little harder without making it unclear.", "Read one page of a recent RL paper and explain its reward."],
  },
  {
    slug: "ai-inference", name: "AI inference engineer", line: "Make models answer faster and cost less.",
    day: "Measure where the time and memory go, change one thing, and measure again.",
    foundations: [
      s("How LLM serving works", "Vizuara, YouTube", "https://www.youtube.com/watch?v=vM3kzJIPvvw", "A first look at vLLM and SGLang."),
      s("How inference really works", "Arthur Muradyan, YouTube", "https://www.youtube.com/watch?v=fuqxKaJ6GhY", "Prefill, decode and the KV cache."),
      s("How to scale your model", "Google DeepMind authors", "https://jax-ml.github.io/scaling-book/", "A free book on what limits speed, with exercises."),
    ],
    ideas: [["Prefill and decode", "Reading the prompt, then writing one token at a time. They have different limits."], ["KV cache", "Saved work from earlier tokens. It eats most of the memory."], ["Continuous batching", "New requests join as others finish, so the GPU never waits."], ["Quantisation", "Smaller numbers: less memory, a little less accuracy."], ["Speculative decoding", "A small model guesses, and the big one checks many guesses at once."], ["Time to first token", "How long a person waits before anything appears."]],
    tools: [
      { name: "vLLM", url: "https://docs.vllm.ai/en/latest/", use: "Serving open models to many users.", how: "It stores the cache in small pages, as an operating system does, so little memory is wasted." },
      { name: "SGLang", url: "https://docs.sglang.ai/", use: "Fast serving when prompts share a beginning.", how: "It keeps finished prefixes in a tree and reuses them for the next request." },
      { name: "llama.cpp", url: "https://github.com/ggml-org/llama.cpp", use: "Running models on a laptop or phone.", how: "Plain C and C++ with heavily reduced number sizes, so no big GPU is needed." },
    ],
    build: { title: "Twice as fast, with proof", text: "Serve a small open model. Measure time to first token and tokens per second. Double one of them, and publish the settings and the numbers." },
    compete: s("GPU MODE", "GPU MODE community", "https://github.com/gpu-mode/lectures", "Lectures and a community that runs kernel contests."), hackathons: ["developerweek"],
    jobs: { titles: ["Inference engineer", "ML systems engineer", "Performance engineer, AI"], ask: ["Python and C++", "PyTorch from the inside", "GPU memory and profiling", "vLLM or similar", "Numbers from your own benchmarks"] },
    certificates: [s("Deploying a model for inference at production scale", "NVIDIA", "https://developer.nvidia.com/join-nvidia-developer-program", "One of NVIDIA's own short courses.", "Members of its free developer programme can choose a free course. Check which ones are included.")],
    next: [["ai-infra", "From one machine to many"], ["embedded", "Models on small devices"]],
    people: [["Horace He", "cHHillee", "Why GPUs are fast or slow"], ["Lianmin Zheng", "lm_zheng", "Works on SGLang"], ["Georgi Gerganov", "ggerganov", "Created llama.cpp"]],
    letters: [s("vLLM blog", "vLLM project", "https://vllm.ai/blog", "New serving ideas from the people who build them."), s("Ahead of AI", "Sebastian Raschka", "https://magazine.sebastianraschka.com/", "How models work, with drawings and code.")],
    daily: ["Work out by hand how much memory a model's cache needs.", "Profile one run and name the slowest part.", "Read one closed performance issue in vLLM.", "Change one serving flag and record what happens.", "Explain one term from this page without using jargon."],
  },
  {
    slug: "ai-infra", name: "AI infrastructure engineer", line: "Keep hundreds of GPUs busy and healthy.",
    day: "Schedule training jobs, find a failing machine, and stop expensive GPUs from waiting.",
    foundations: [
      s("Docker and Kubernetes fundamentals", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=kTp5xUtcalw", "The base that most AI clusters stand on."),
      s("The Ultra-Scale Playbook", "Hugging Face", "https://huggingface.co/spaces/nanotron/ultrascale-playbook", "How to train on many GPUs, from thousands of experiments."),
      s("GPU performance engineering", "Nebius", "https://nebius.github.io/nebius-ps-services/courses/", "Free labs, from the hardware up.", "The first parts need no GPU. The last ones need many."),
    ],
    ideas: [["Data parallelism", "Each GPU has the whole model and part of the data."], ["Model parallelism", "The model itself is split, because it does not fit."], ["Collective", "GPUs adding up their results together. Often the slowest part."], ["Checkpoint", "A saved state, so a crash costs minutes and not days."], ["Utilisation", "How much of the paid time is real work."], ["Scheduler", "Decides which job gets which machines, and when."]],
    tools: [
      { name: "Kubernetes", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/", use: "Running services and jobs on many machines.", how: "You say what should be running. It keeps comparing that with reality and fixes the difference." },
      { name: "Ray", url: "https://docs.ray.io/en/latest/ray-overview/getting-started.html", use: "Spreading Python work over a cluster.", how: "Normal functions become tasks. Ray places them where there is room." },
      { name: "PyTorch Distributed", url: "https://docs.pytorch.org/tutorials/beginner/dist_overview.html", use: "Training one model on many GPUs.", how: "Every process does its share, and they average their gradients after each step." },
    ],
    build: { title: "Train, crash and continue", text: "Train a small model in two processes. Kill one halfway through. Make it continue from the last checkpoint with no help, and measure the time lost." },
    compete: cs336,
    jobs: { titles: ["AI infrastructure engineer", "ML platform engineer", "GPU cluster engineer"], ask: ["Linux and networks", "Kubernetes or Slurm", "Python and Go", "Distributed training basics", "Calm during incidents"] },
    certificates: [s("Introduction to DevOps and SRE, LFS162", "Linux Foundation", "https://training.linuxfoundation.org/training/introduction-to-devops-and-site-reliability-engineering-lfs162/", "Free course on running systems well."), s("AWS Educate badges", "Amazon Web Services", "https://aws.amazon.com/education/awseducate/", "Free cloud labs with digital badges.")],
    next: [["ai-inference", "Use the same machines to serve"], ["cloud", "The wider set of skills"]],
    people: [["Horace He", "cHHillee", "Performance of large models"], ["vLLM", "vllm_project", "What large deployments learn"], ["Andrej Karpathy", "karpathy", "Training from scratch"]],
    letters: [s("SemiAnalysis", "Dylan Patel and team", "https://newsletter.semianalysis.com/", "Chips, clusters and what they cost.", "Many articles are for paying readers."), s("SRE Weekly", "Lex Neva", "https://sreweekly.com/", "What teams learn from real outages.")],
    daily: ["Work out what one idle GPU costs for a day.", "Read one public incident report.", "Learn one Linux command for looking at memory or network.", "Draw how data moves between GPUs in one training step.", "Read one page of the Ultra-Scale Playbook."],
  },
  {
    slug: "cloud", name: "Cloud and DevOps engineer", line: "Ship often and sleep well.",
    day: "Automate a release, watch the system and make the next failure smaller.",
    foundations: [
      s("Cloud computing and AWS", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=jWdEM6XLKqI", "What the cloud is, before any product names."),
      s("Introduction to Linux, LFS101", "Linux Foundation", "https://training.linuxfoundation.org/training/introduction-to-linux/", "Almost everything runs on Linux. Free course."),
      s("The SRE books", "Google", "https://sre.google/books/", "How Google keeps large systems reliable. Free online."),
    ],
    ideas: [["Infrastructure as code", "Machines described in files, so you can review and repeat them."], ["CI/CD", "Every change is tested and released the same way."], ["Container", "An app packed with everything it needs."], ["Observability", "Being able to ask new questions about a live system."], ["Error budget", "How much failure is acceptable. It decides when to slow down."], ["Least privilege", "Give each thing only the access it needs."]],
    tools: [
      { name: "Docker", url: "https://docs.docker.com/get-started/", use: "Running the same app anywhere.", how: "An image is built in layers. A container is that image, running in its own corner of the machine." },
      { name: "Terraform", url: "https://developer.hashicorp.com/terraform/tutorials", use: "Creating cloud resources from files.", how: "It compares your files with what exists, shows the plan, and changes only the difference." },
      { name: "Prometheus", url: "https://prometheus.io/docs/introduction/overview/", use: "Measuring systems and sending alerts.", how: "It collects numbers from every service at regular times and keeps them as series." },
    ],
    build: { title: "From commit to live in ten minutes", text: "Take any small app. Test, pack and release it automatically. Then break it on purpose and go back to the last good version in one step." },
    compete: s("SadServers", "SadServers", "https://sadservers.com/", "Broken Linux servers for you to repair, in the browser."), hackathons: ["developerweek"],
    jobs: { titles: ["DevOps engineer", "Site reliability engineer", "Platform engineer"], ask: ["Linux", "One cloud in depth", "Terraform", "Kubernetes", "Scripting in Python or Bash"] },
    certificates: [s("AWS Educate badges", "Amazon Web Services", "https://aws.amazon.com/education/awseducate/", "Free labs and digital badges."), s("Introduction to DevOps and SRE, LFS162", "Linux Foundation", "https://training.linuxfoundation.org/training/introduction-to-devops-and-site-reliability-engineering-lfs162/", "A free first course.")],
    next: [["security", "Safe systems are reliable systems"], ["ai-infra", "The same work, with GPUs"]],
    people: [["Kelsey Hightower", "kelseyhightower", "Kubernetes and good judgement"], ["Mitchell Hashimoto", "mitchellh", "Created Terraform"], ["Charity Majors", "mipsytipsy", "Observability and teams"]],
    letters: [s("Last Week in AWS", "Corey Quinn", "https://www.lastweekinaws.com/", "Cloud news with jokes, once a week."), s("SRE Weekly", "Lex Neva", "https://sreweekly.com/", "What teams learn from real outages.")],
    daily: ["Automate one thing that you did by hand yesterday.", "Fix one broken server on SadServers.", "Read one outage report and find the missing alarm.", "Delete one cloud resource or permission nobody needs.", "Explain what happens when you type a web address."],
  },
  {
    slug: "data-engineer", name: "Data engineer", line: "Bring clean data to the people who decide.",
    day: "Build a pipeline, catch bad data early and make a slow query fast.",
    foundations: [
      s("SQL for beginners", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=HXV3zeQKqGY", "The language of every data job."),
      s("Data engineering for beginners", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=PHsC_t0j1dU", "The main parts in one course."),
      s("Data Engineering Zoomcamp", "DataTalks.Club, GitHub", "https://github.com/DataTalksClub/data-engineering-zoomcamp", "Real pipelines and a final project."),
    ],
    ideas: [["Pipeline", "Steps that move and clean data on a schedule."], ["Data model", "How tables fit together, so questions are easy to answer."], ["Batch and stream", "All at once each night, or bit by bit as it happens."], ["Partition", "Data stored in parts, so a query reads only what it needs."], ["Data quality test", "A check that stops wrong numbers early."], ["Lineage", "Where a number came from, step by step."]],
    tools: [
      { name: "DuckDB", url: "https://duckdb.org/docs/stable/", use: "Big queries on your own laptop.", how: "It stores and reads data by column, so sums over millions of rows stay fast." },
      { name: "dbt", url: "https://docs.getdbt.com/docs/introduction", use: "Turning raw tables into useful ones.", how: "Each table is a SQL file. dbt works out the right order, runs them and tests the results." },
      { name: "Apache Airflow", url: "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html", use: "Running pipelines on time.", how: "You write steps and their order in Python. It starts them, retries failures and shows what broke." },
    ],
    build: { title: "A public dataset that updates itself", text: "Pick something useful near you: prices, buses, air quality. Collect it daily, test it, and publish one clear chart that stays up to date." },
    compete: kaggle, hackathons: ["ghw-beginners"],
    jobs: { titles: ["Data engineer", "Analytics engineer", "Data platform engineer"], ask: ["Very good SQL", "Python", "One warehouse", "Airflow or dbt", "Explaining data to others"] },
    certificates: [s("Data Engineering Zoomcamp certificate", "DataTalks.Club", "https://github.com/DataTalksClub/data-engineering-zoomcamp", "Free, if you join a live group and finish the project."), s("SQL skills verification", "HackerRank", "https://www.hackerrank.com/skills-verification", "A free timed test.")],
    next: [["quant", "Markets run on clean data"], ["eval-engineer", "Your data habits are what AI teams lack"]],
    people: [["Seattle Data Guy", "SeattleDataGuy", "Data teams in real companies"], simonW],
    letters: [s("Data Engineering Weekly", "Ananth Packkildurai", "https://www.dataengineeringweekly.com/", "The best articles of the week, with short notes."), s("SeattleDataGuy's newsletter", "Ben Rogojan", "https://seattledataguy.substack.com/", "How data work goes in practice.", "Some issues are for paying readers.")],
    daily: ["Answer one question about a dataset with a single query.", "Find one wrong or missing value in a table, and its cause.", "Rewrite a slow query and compare the times.", "Draw the tables for an app you use.", "Explain one chart in two plain sentences."],
  },
  {
    slug: "security", name: "Security engineer", line: "Find the hole before someone else does.",
    day: "Review a design, test it like an attacker and help the team fix what you find.",
    foundations: [
      s("Security+ video course", "Professor Messer", "https://www.professormesser.com/", "Free videos on the whole field."),
      s("Web Security Academy", "PortSwigger", "https://portswigger.net/web-security", "Free lessons and labs from the makers of Burp Suite."),
      s("Computer Systems Security, 6.858", "MIT OpenCourseWare", ocw("6-858-computer-systems-security-fall-2014"), "How secure systems are designed, and how they fail."),
    ],
    ideas: [["Threat model", "What you protect, from whom, and how they would try."], ["Injection", "Input that your program runs as a command by mistake."], ["Broken access control", "Seeing or changing what is not yours."], ["Secret", "A key or password. It never belongs in code."], ["Supply chain", "The risk inside the packages you install."], ["Defence in depth", "Several layers, because one will fail."]],
    tools: [
      { name: "Burp Suite", url: "https://portswigger.net/burp/documentation/desktop/getting-started", use: "Looking inside web requests.", how: "It sits between your browser and a site, so you can read and change each request." },
      { name: "Semgrep", url: "https://semgrep.dev/docs/getting-started/quickstart", use: "Finding risky code.", how: "It matches patterns in the structure of code, not only in its text." },
      { name: "Wireshark", url: "https://www.wireshark.org/docs/", use: "Seeing what travels on a network.", how: "It records packets and explains each layer of them." },
    ],
    build: { title: "Attack your own app, then write it up", text: "Take an app you built. Write its threat model, find three weak points, fix them, and publish a clear report. Only ever test systems you own or have permission to test." },
    compete: s("CyLab Security Academy", "Carnegie Mellon University", "https://picoctf.org/", "Free challenges for beginners. It used to be called picoCTF."),
    jobs: { titles: ["Application security engineer", "Security analyst", "Product security engineer"], ask: ["How the web works", "Reading code", "One scripting language", "Clear reports", "Proof of practice, such as labs or reports"] },
    certificates: [s("Introduction to Cybersecurity", "Cisco Networking Academy", "https://www.netacad.com/courses/introduction-to-cybersecurity", "A free first course with a badge.")],
    next: [["cloud", "Most systems to protect live there"], ["agentic-engineer", "Agents create new kinds of holes"]],
    people: [["Clint Gibler", "clintgibler", "Security that developers will accept"], ["Troy Hunt", "troyhunt", "Runs Have I Been Pwned"], ["Brian Krebs", "briankrebs", "Investigates online crime"]],
    letters: [s("tl;dr sec", "Clint Gibler", "https://tldrsec.com/", "The best security links, once a week."), s("Krebs on Security", "Brian Krebs", "https://krebsonsecurity.com/", "Real cases, reported carefully.")],
    daily: ["Finish one lab in Web Security Academy.", "Read one public bug report. Which check was missing?", "Look at one app you use. What would you attack first?", "Check a project for old packages and update one.", "Explain one attack to someone who is not technical."],
  },
  {
    slug: "quant", name: "Quant", line: "Use maths and code to understand markets. This is about the job, not trading tips.",
    day: "Test an idea on past data, try hard to prove it wrong, and turn it into code.",
    foundations: [
      s("Statistics 110: Probability", "Harvard", "https://stat110.hsites.harvard.edu/", "Free lectures and problems. The base of everything here."),
      s("Mathematics with applications in finance, 18.S096", "MIT OpenCourseWare", ocw("18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013"), "The maths, with lectures by people from the industry."),
      s("Python, Pandas and more", "Kaggle Learn", "https://www.kaggle.com/learn", "The code side, in the browser."),
    ],
    ideas: [["Expected value", "The average result if you could repeat a bet many times."], ["Volatility", "How much a price moves around."], ["Backtest", "Trying an idea on old data. It almost always looks too good."], ["Overfitting", "Learning the noise. It fails as soon as the data is new."], ["Order book", "The list of who wants to buy and sell, and at what price."], ["Risk", "What happens when you are wrong. It comes before profit."]],
    tools: [
      { name: "QuantConnect", url: "https://www.quantconnect.com/learning", use: "Testing ideas on market data.", how: "Your code gets data in the order it happened, so it cannot look into the future by accident." },
      { name: "pandas", url: "https://pandas.pydata.org/docs/getting_started/index.html", use: "Working with tables and time series.", how: "Operations run on whole columns at once, so they are short to write and fast." },
      { name: "statsmodels", url: "https://www.statsmodels.org/stable/index.html", use: "Regressions and time series tests.", how: "It gives you the estimate and also how unsure you should be about it." },
    ],
    build: { title: "Prove an idea wrong", text: "Take a famous strategy. Test it with costs included, on years you did not use to design it. Write an honest report, even if it fails. No real money needed." },
    compete: s("Prosperity", "IMC", "https://prosperity.imc.com/", "A yearly trading simulation for students, with Python and no real money.", "The 2026 round was in April. The 2027 dates are not confirmed yet."),
    jobs: { titles: ["Quantitative researcher", "Quantitative developer", "Quantitative trader"], ask: ["Probability under pressure", "Python, and C++ for developers", "Statistics", "Honesty about results", "Contests or research"], more: [s("Open roles", "Jane Street", "https://www.janestreet.com/join-jane-street/open-roles/", "Internships and full-time roles."), s("Students and graduates", "IMC", "https://www.imc.com/in/careers/students-graduates", "Roles and programmes, India page.")] },
    certificates: [s("Applied labs and MSc in financial engineering", "WorldQuant University", "https://www.wqu.edu/", "Free. The labs give a digital certificate, and the MSc is an accredited degree.")],
    next: [["data-engineer", "Good research needs good data"], ["ai-inference", "The same love of speed"]],
    people: [["Giuseppe Paleologo", "__paleologo", "Risk and research at hedge funds"], ["Corey Hoffstein", "choffstein", "How strategies really behave"], ["Quant Seeker", "quantseeker", "New papers, summed up"]],
    letters: [s("Quant Seeker", "Quant Seeker", "https://www.quantseeker.com/", "Weekly recaps of new research.", "Longer posts are for paying readers."), s("Jane Street puzzles", "Jane Street", "https://www.janestreet.com/puzzles/", "One hard puzzle a month.")],
    daily: ["Solve one probability question on paper.", "Guess a number you do not know, with a range you are 90% sure of. Check it.", "Read one summary of a finance paper. What could make it false?", "Do ten minutes of mental arithmetic.", "Plot one time series and describe it without predicting it."],
  },
  {
    slug: "embedded", name: "Embedded engineer", line: "Write software that lives inside things.",
    day: "Read a chip's manual, talk to a sensor and save a few milliamps.",
    foundations: [
      s("Embedded systems: Shape the World", "UT Austin, on edX", "https://www.edx.org/learn/embedded-systems", "The well-known university course.", "Free to follow. The certificate costs money."),
      s("Build an 8-bit computer", "Ben Eater, YouTube", "https://www.youtube.com/@BenEater", "See every wire of a computer."),
      s("Nand to Tetris", "Nisan and Schocken", "https://www.nand2tetris.org/", "From one logic gate to a working computer."),
    ],
    ideas: [["Microcontroller", "A tiny computer with memory and pins on one chip."], ["Register", "An address in memory that controls hardware when you write to it."], ["Interrupt", "The hardware taps your program on the shoulder."], ["RTOS", "A small system that runs tasks on time, every time."], ["Bus", "Shared wires for talking to sensors, such as I2C and SPI."], ["Power budget", "How long the battery lasts. It shapes every choice."]],
    tools: [
      { name: "Wokwi", url: "https://docs.wokwi.com/", use: "Starting today with no hardware.", how: "It simulates boards and sensors in the browser and runs your real code on them." },
      { name: "Zephyr", url: "https://docs.zephyrproject.org/latest/develop/getting_started/index.html", use: "Products that need a real operating system.", how: "The hardware is described in files, so one app can move to another board." },
      { name: "ESP-IDF", url: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/index.html", use: "Cheap boards with Wi-Fi and Bluetooth.", how: "It is built on FreeRTOS. Your code runs as tasks with priorities." },
    ],
    build: { title: "A sensor that lasts a month", text: "Measure something at home and send it to a page. Start in the simulator. Then work out how long a battery would last, and double it." },
    compete: s("e-Yantra Robotics Competition", "IIT Bombay", "https://portal.e-yantra.org/", "Six months of real robot work for college students in India.", "Registration for 2026-27 is closed. The last one opened in August."), hackathons: ["hackground"],
    jobs: { titles: ["Embedded software engineer", "Firmware engineer", "IoT engineer"], ask: ["Good C", "Reading datasheets", "RTOS basics", "Debugging with hardware tools", "Something you built that works"] },
    certificates: [s("Modern Embedded Systems Programming", "Quantum Leaps, YouTube", "https://www.youtube.com/playlist?list=PLPW8O6W-1chwyTzI3BHwBLbGQoPFxPAPM", "No certificate. Follow it, put your code online, and that is your proof."), s("NPTEL certification courses", "IITs and IISc, on SWAYAM", "https://onlinecourses.nptel.ac.in/", "Search for embedded systems. Free to join.", "Only the optional exam for the certificate costs money.")],
    next: [["ai-inference", "Small models on small chips"], ["robotics", "Make it move"]],
    people: [["Georgi Gerganov", "ggerganov", "Runs AI on small machines"]],
    letters: [s("Interrupt", "Memfault", "https://interrupt.memfault.com/", "Deep, practical articles on firmware, with a community.")],
    daily: ["Read one page of a datasheet and find one number that matters.", "Make a small Wokwi circuit do one new thing.", "Write one register access without a library.", "Find the largest thing in your program's memory.", "Open a broken device and name five parts."],
  },
];

export const skill = (slug: string) => skills.find((x) => x.slug === slug);
/** The six steps on every skill page. */
export const stages = [["words", "Keywords"], ["foundations", "Foundations"], ["ideas", "Ideas"], ["tools", "Tools"], ["build", "Build"], ["hired", "Get hired"], ["grow", "Keep growing"]] as const;
export const stageId = (slug: string, stage: string) => `skill/${slug}/${stage}`;

/** What someone chooses first. Each entry is a skill here or a branch in branches.ts. */
export const areas: { id: string; name: string; line: string; items: string[] }[] = [
  { id: "web", name: "Websites and apps", line: "Things people open and use", items: ["frontend", "backend", "full-stack", "software"] },
  { id: "ai", name: "AI", line: "Agents, models and the machines behind them", items: ["ai", "agentic-engineer", "harness-engineer", "eval-engineer", "rl-engineer", "ai-inference", "ai-infra"] },
  { id: "systems", name: "Data, cloud and security", line: "What keeps everything running", items: ["data-engineer", "cloud", "security"] },
  { id: "overlooked", name: "Often overlooked", line: "Good work that fewer people talk about", items: ["quant", "embedded", "blockchain"] },
  { id: "physical", name: "Things you can touch", line: "Civil, mechanical, electrical and more", items: ["civil", "mechanical", "electrical", "electronics", "robotics", "aerospace", "chemical", "biotech", "energy"] },
];
