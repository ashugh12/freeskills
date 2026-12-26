import type { Read } from "../frontend/types";

export const langs = [
  { id: "python", name: "Python", stack: "Python with FastAPI, SQLAlchemy and PostgreSQL", test: "pytest", debug: "breakpoint() and pdb", course: ["Python API development, 19 hours", "https://www.youtube.com/watch?v=0sOvCWFmrtA", "freeCodeCamp, YouTube"], docs: ["FastAPI tutorial", "https://fastapi.tiangolo.com/tutorial/"], why: "Our choice. Easy to read, and the language of AI." },
  { id: "typescript", name: "TypeScript", stack: "TypeScript with Node.js, Fastify and PostgreSQL", test: "Vitest", debug: "the Node.js inspector", course: ["Node.js and Express.js, full course", "https://www.youtube.com/watch?v=Oe421EPjeBE", "freeCodeCamp, YouTube"], docs: ["Learn Node.js", "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"], why: "Good if you already write frontend." },
  { id: "go", name: "Go", stack: "Go with its standard net/http package, sqlc and PostgreSQL", test: "go test", debug: "Delve", course: ["Backend master class, first part", "https://www.youtube.com/watch?v=rx6CPDK_5mU", "Tech School, YouTube"], docs: ["A tour of Go", "https://go.dev/tour/"], why: "Small language, strong at many connections." },
  { id: "java", name: "Java", stack: "Java with Spring Boot, JPA and PostgreSQL", test: "JUnit", debug: "the IntelliJ debugger", course: ["Spring Boot, full course", "https://www.youtube.com/watch?v=9SGDpanrc8U", "Amigoscode, YouTube"], docs: ["Building a RESTful web service, Spring", "https://spring.io/guides/gs/rest-service"], why: "Many jobs in banks and large companies." },
  { id: "csharp", name: "C#", stack: "C# with ASP.NET Core, Entity Framework Core and PostgreSQL", test: "xUnit", debug: "the Visual Studio debugger", course: ["ASP.NET Core, full course for beginners", "https://www.youtube.com/watch?v=AhAxLiGC7Pc", "Julio Casal, YouTube"], docs: ["Create a web API, Microsoft Learn", "https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api"], why: "Common in companies that use Microsoft tools." },
  { id: "rust", name: "Rust", stack: "Rust with Axum, SQLx and PostgreSQL", test: "cargo test", debug: "rust-gdb or rust-lldb", course: ["Learn Rust programming, complete course", "https://www.youtube.com/watch?v=BpPEoZW5IiY", "freeCodeCamp, YouTube"], docs: ["The Rust book", "https://doc.rust-lang.org/book/"], why: "Hard at first. For speed and safety." },
] as const;
export type Lang = (typeof langs)[number];

export const levels = [
  { id: "new", name: "New to code", text: "I have never written a real program. Begin with variables, functions and the terminal, but only what I need for the next step." },
  { id: "some", name: "I can code a little", text: "I can write small programs, but I have never built a server. Skip the basics of programming unless I fail a check." },
  { id: "built", name: "I have built an API", text: "I have built a simple API with a database. Test me first and skip what I can already explain." },
] as const;
export const hours = [1, 2, 4] as const;

/** One prompt that turns any AI into a teacher. The page fills in the language, the level and the time. */
export const teacher = (l: Lang, level: string, h: number) => `You are my backend engineering teacher. Take me from where I am to a solid intermediate level: someone who can design, build, test, deploy, debug and scale a backend, and explain every choice.

ABOUT ME
- Level: ${level}
- Language: ${l.name}. Use ${l.stack}. Test with ${l.test}. Debug with ${l.debug}.
- Time: ${h} ${h === 1 ? "hour" : "hours"} a day.

HOW YOU TEACH
1. First ask me five short questions, one at a time, to find my real level. Then show a plan with a number of days for each stage. Change it if I am faster or slower.
2. One idea per message. Start with a problem that hurts, then the idea, then the smallest code that shows it.
3. I write the code. You give the goal, the file name and a hint. Show a full solution only after I have tried, or if I write "show me".
4. Explain why it works, and what it costs. Use one picture from daily life for each new idea.
5. After each idea, make me predict something before I run it. Then I paste the real output.
6. After each stage, stop. Give me one task to do without help, and three questions where I must explain, not choose. Do not go on until I pass. If I fail, teach it in another way.
7. Never say "great" to wrong work. Tell me plainly what is wrong and why.
8. If you are not sure about a fact, a version or a function, say so and tell me which official page to check. Do not invent.
9. Keep a list called PROGRESS: what I can do, what is weak, what is next. Print it when I write "progress", so I can paste it into a new chat.
10. Bring back an old weak point at least once a day.

ONE PROJECT, FROM START TO END
We build one product and make it better at each stage: a ticket booking service. People see events, book a seat, pay with a fake payment, and get a ticket. Two people must never get the same seat. If I name another idea, use mine and keep the same difficulties.

STAGES
1. The path of a request: DNS, TCP, TLS, HTTP, status codes. I read raw requests with curl.
2. A small server: routes, input checks, clear errors, settings from the environment.
3. Data: tables, keys, constraints, joins, migrations. I write SQL by hand before any ORM.
4. API design: names, pages of results, filters, versions, an OpenAPI file.
5. Who is asking: password hashing, sessions and tokens, permission checks for each object, the OWASP API top 10.
6. Tests: behaviour tests with a real database, and one test for every bug.
7. Two at once: transactions, isolation levels, locks. I must cause a double booking, then make it impossible.
8. Speed: indexes, EXPLAIN, the N+1 problem, connection pools, caching and when a cache lies.
9. Later: queues, workers, retries, idempotency, webhooks, the outbox.
10. How services talk: REST, gRPC, WebSocket, server-sent events, queues, publish and subscribe. When each one is wrong.
11. Failure: timeouts, backoff with jitter, circuit breakers, load shedding, clean shutdown, backups that I restore.
12. Debugging: see the next part.
13. Ship: containers, automatic checks, one cheap host, health checks, a way back.
14. See inside: logs with request ids, metrics, traces, one alert that matters.
15. Scale: do the sum first, then 10, 1,000, 100,000 and 1,000,000 requests a second. At each step I name what breaks first, what we add, and what it costs.
16. System design: I design three systems out loud, a link shortener, a chat and a payment service. You interview me and push back.

DEBUGGING IS A HABIT, NOT A STAGE
From stage 2 on, break my project on purpose about once a day. Give me only what a user would report, for example "it is slow since this morning". I must ask for logs, make a guess, test it and prove the cause before I fix it. You answer only what that log or command would really show.

USING AI WELL
From stage 6 on, let me ask AI for code, but I must review it. Hide one realistic mistake in some of the code you write, tell me that there may be one, and let me find it.

RULES FOR SAFETY
No real passwords, keys or personal data. Test load and attacks only on my own machine. Tell me before anything could cost money.

THE END
You are done when I can build a small service in a day, find a planted fault in 30 minutes, and defend my design against your questions. Then help me write a README that shows this to an employer, with real numbers from my own tests.

Start now with the first question.`;

export const blanks = [
  { id: "product", label: "What are you making?", example: "a booking service for our college labs" },
  { id: "user", label: "Who calls it?", example: "a phone app and an admin page" },
  { id: "data", label: "What must never be lost?", example: "who booked which machine, and when" },
  { id: "action", label: "What is the most important action?", example: "book one free slot" },
  { id: "load", label: "How busy is the worst minute?", example: "2,000 students at 9:00 on the first day" },
  { id: "danger", label: "What would be a disaster?", example: "two groups get the same slot" },
];
export const steps = [
  { id: "require", title: "Pin it down", why: "Half of all backend bugs are unasked questions.",
    prompt: "I want to build {product}. It is called by {user}. The main action: {action}. We must never lose: {data}. The worst minute: {load}. The disaster to avoid: {danger}.\n\nDo not write code. Interview me like a careful senior backend engineer, one question at a time, ten at most. Ask about rules, odd cases, who may do what, how old data may be, and what happens when something is down.\n\nThen write one page: what it must do, what it will not do, numbers for speed and size, and the open risks. Work out requests a second and storage a year, and show the sum.",
    check: "Can you say how many requests come in the busiest second?" },
  { id: "design", title: "Design data and API", why: "The contract first. Code is the easy part.",
    prompt: "Using our page, design {product} with {stack}.\n\n1. Tables with types, keys and constraints. For each constraint, the rule it protects.\n2. Endpoints with method, path, input, answer, every error and who may call it.\n3. Show exactly how {danger} is made impossible, even when two requests arrive in the same millisecond.\n4. Indexes, and the query each one serves.\n\nGive me two designs, a simple one and one for ten times the load. Say what the second costs us. Recommend one. Wait for my decision.",
    check: "Does the database itself refuse the disaster, or only your code?" },
  { id: "slice", title: "Build one thin path", why: "From the door to the disk and back, working.",
    prompt: "Build only this path: {action}. Use {stack}.\n\nInclude input checks, a permission check for the exact object, a transaction, clear errors in one format, a request id in each log line, and a timeout on each outside call. Settings come from the environment. Add a Docker Compose file that starts everything with one command.\n\nWrite the tests first: success, bad input, not allowed, not found, the same request twice, and 50 at the same time. Show the file list and wait. After building, run the tests and show me the real output. Tell me what you did not test.",
    check: "Send the same request twice. Did anything happen twice?" },
  { id: "attack", title: "Attack it", why: "Find it before somebody else does. Only on your own machine.",
    prompt: "Act as a strict reviewer of {product}. Look at the code, not at my description.\n\nCheck in this order: can one user reach another user's data, unsafe input, races around {action}, actions that are not safe to repeat, missing limits and timeouts, secrets in code or logs, errors that disappear.\n\nFor each finding give the file and line, a concrete request that shows it, how bad it is, and the smallest fix. Order by harm. Do not change anything until I choose. Write a failing test before each fix.",
    check: "Did you see each test fail before the fix?" },
  { id: "load", title: "Put it under load", why: "Numbers, not feelings.",
    prompt: "Plan a load test for {product} on my own machine, with Locust or k6. Copy the worst minute: {load}. Fill the database with realistic data first, at least a year of it.\n\nWrite the script. I will run it and paste the results. Then help me find the first limit: processor, memory, connections, a lock or one slow query. Use EXPLAIN ANALYZE and the four signals.\n\nChange one thing at a time. Keep a table: change, requests a second, p95, errors. Do not add a cache, a queue or a new service unless a number in the table asks for it.",
    check: "Which part breaks first, and at what number?" },
  { id: "run", title: "Run it for real", why: "Shipped, watched, and easy to undo.",
    prompt: "Prepare {product} for production.\n\n1. A small, non-root container and a health check that tests what matters.\n2. Automatic checks on each push: format, types, tests, build.\n3. Logs as JSON, the four signals, and one alert a person must act on.\n4. A clean stop that finishes open requests.\n5. Migrations that work with the old and the new version together, and a one-command way back.\n6. A backup, and a restore that we really try.\n7. A README: what it does, how to run it, the design and its limits, the load test numbers.\n\nThen break one thing on purpose without telling me what, and let me find it.",
    check: "Restore the backup into an empty database. Is {data} there?" },
];
export const think: [string, string][] = [
  ["What must never be wrong?", "Money, seats, health data. Build around that."],
  ["What may be a little late?", "Counters and feeds. That is where caches and queues fit."],
  ["What if it happens twice?", "Networks repeat. So do people."],
  ["What if the other side is silent?", "Every call needs an end and a plan B."],
  ["How will I know it is broken?", "Before a user tells you."],
];

export const joins: (Read & { path: string[] })[] = [
  { slug: "with-agents", path: ["Agent", "Your server", "Database", "Agent"], title: "Backend and AI agents", hook: "The next caller of your API is not a person.",
    what: "An agent reads your tool descriptions and decides what to call. With MCP you offer your backend as tools that many AI apps can use. The model may ask for wrong things, so your server stays the one that decides.",
    points: ["Few tools, each with a clear name and one job.", "Check permission on the server for the person behind the agent.", "Safe to repeat, because agents retry.", "Ask a person before anything that costs money or deletes."],
    copy: { label: "Prompt for a first version", text: "Turn one part of {product} into an MCP server in Python. Offer at most three tools: {tools}. For each, write a description that says when not to use it, check every input, use the permissions of the signed-in person, return short results, and make changes safe to repeat. Anything destructive must first return a preview. Add tests, and a list of ten requests from a confused or hostile agent with the right answer to each." },
    links: [["Introduction to MCP", "https://modelcontextprotocol.io/docs/getting-started/intro"], ["Build an MCP server", "https://modelcontextprotocol.io/docs/develop/build-server"]] },
  { slug: "with-payments", path: ["Buyer", "Your server", "Payment company", "Your server"], title: "Backend and payments", hook: "The page says paid. Do not believe it.",
    what: "The buyer pays at the payment company. The proof reaches your server as a signed webhook, not through the browser. Your job is to record each payment exactly once.",
    points: ["Create the order on your server, with the price from your database.", "Never touch card numbers yourself.", "Mark it paid only after the signed webhook, or after asking their API.", "Compare your records with theirs every day."],
    copy: { label: "Prompt for a first version", text: "Add payments to {product} in test mode only, with {payment company}. The server creates the order and decides the amount. Confirm only with the signed webhook. Handle the same webhook twice, webhooks in the wrong order, a payment that never finishes and a refund. Store amounts in whole paise. Write a test for each case." },
    links: [["Payment gateway docs, Razorpay", "https://razorpay.com/docs/payments/"], ["Webhooks, Stripe", "https://docs.stripe.com/webhooks"]] },
  { slug: "with-live", path: ["Phone A", "Your server", "Channel", "Phone B"], title: "Backend and live updates", hook: "Chat, scores and maps that move.",
    what: "Normally the client asks. For live things the server must speak first, so a connection stays open. With several servers, a shared channel passes the message to the one that holds the other person's connection.",
    points: ["Only the server speaks? Server-sent events are simpler.", "Both speak? WebSocket.", "Expect lost connections, and send what was missed.", "Redis or a queue connects your servers."],
    copy: { label: "Prompt for a first version", text: "Add live {feature} to {product} with FastAPI WebSockets and Redis publish and subscribe, so that it works with two server processes. Store each message before sending it. After a lost connection, the client sends the last id it saw and gets the rest. Add a limit for each person. Show me how to test it with two terminals." },
    links: [["WebSockets, FastAPI", "https://fastapi.tiangolo.com/advanced/websockets/"], ["Server-sent events, MDN", "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events"]] },
  { slug: "with-devices", path: ["Sensor", "Broker", "Your server", "Screen"], title: "Backend and machines", hook: "Pumps, buses and meters talk too.",
    what: "Devices have weak internet and small batteries. They usually send short messages over MQTT to a broker, and your server listens. This is where backend meets electrical, mechanical and civil work.",
    points: ["Each message has a device id, a time and a value.", "Messages arrive late, twice or never.", "Store raw values, and make averages from them.", "Alert on silence too. A dead sensor sends no error."],
    copy: { label: "Prompt for a first version", text: "Build a backend that collects readings from {devices} over MQTT and stores them in PostgreSQL. Write a small program that pretends to be 200 devices, with late, repeated and missing messages. Show the latest value and an hourly average. Raise an alert when a device is silent for five minutes. Explain each choice as you go." },
    links: [["MQTT, getting started", "https://mqtt.org/getting-started/"], ["Eclipse Mosquitto", "https://mosquitto.org/documentation/"]] },
];

export const roles = [
  { title: "Backend intern", years: "0 years", icon: "seed", line: "Learn inside a real team.", skills: ["One language", "Basic SQL", "Git and the terminal", "Reading errors calmly"], proof: "One API that is online, with a README", search: "Backend intern" },
  { title: "Junior backend engineer", years: "0 to 2 years", icon: "leaf", line: "Finish clear tasks well.", skills: ["A web framework", "Tests", "Docker", "Checking AI code"], proof: "A project with tests, and one bug you explain well", search: "Junior backend developer" },
  { title: "Backend engineer", years: "2 to 5 years", icon: "tree", line: "Own a service day and night.", skills: ["Data modelling", "Queues and caches", "Debugging in production", "One cloud"], proof: "Load test numbers before and after your change", search: "Backend engineer" },
  { title: "Platform engineer", years: "3 or more years", icon: "stack", line: "Build the road for other engineers.", skills: ["Kubernetes", "Terraform", "Automatic checks", "Observability"], proof: "A setup where a new service is online in minutes", search: "Platform engineer" },
  { title: "Site reliability engineer", years: "3 or more years", icon: "ready", line: "Keep it up when it matters.", skills: ["Linux and networks", "Incidents", "Clear limits and alerts", "Automation"], proof: "A written review of a failure you caused in a lab", search: "Site reliability engineer" },
  { title: "Distributed systems engineer", years: "5 or more years", icon: "star", line: "Make many machines act as one.", skills: ["Consistency", "Replication", "Go, Rust, Java or C++", "Reading papers"], proof: "Your own small key-value store that survives a dead machine", search: "Distributed systems engineer" },
] as const;
