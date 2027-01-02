# AI system design: map

## The map

### 1. Ask first: Before you draw one box

- Say what it must do. Most weak designs answer a question that nobody asked. Write who uses it, what they want to finish, and what happens when the answer is wrong. A wrong film tip is funny. A wrong dose is not. Who is it for, and what do they do today? What does a wrong answer cost? What will it not do?
  Do it: Pick an AI feature in an app that you use. Write its job in one sentence, and one thing that it should refuse. 
  Sources: How to answer AI system design questions, KDnuggets (https://www.kdnuggets.com/how-to-answer-ai-system-design-interview-questions)
- Do the sums on paper. How many people, how many questions each, how many words in and out, at what price. You get a cost for a day and the load at the busiest hour. Rough is fine. Missing is not. Questions a day, times words, times price. The busiest hour is several times the average. How long will a person wait for the first word?
  Do it: 10,000 people ask 5 questions a day. Each has 2,000 tokens in and 300 out. Look up the price of one model, and work out the cost of a month. 
  Sources: Service level objectives, Google SRE book (https://sre.google/sre-book/service-level-objectives/)
- Start with the smallest thing. Try the cheap ideas first: a rule, a search box, one good prompt. Each step up costs money, time and ways to fail. Go up only when a test shows that the lower step is not enough. A rule, then one prompt, then search, then a fixed chain, then an agent. Say what the lower step could not do. Steps that never change need no agent.
  Do it: Take the feature from the first stop. Design it without any model. Where exactly does it break? 
  Sources: Building effective agents, Anthropic (https://www.anthropic.com/engineering/building-effective-agents)

### 2. Draw the parts: The boxes that keep coming back

- Bring the right text. The model does not know your documents. So you find a few fitting pieces and put them beside the question. When answers are bad, the search is often to blame, and not the model. Cut documents where the meaning ends. Search by words and by meaning, then sort again. Show where each answer comes from.
  Do it: Take ten questions about one document. For each, mark the paragraph that holds the answer. That is your first test for the search. 
  Sources: Contextual retrieval, Anthropic (https://www.anthropic.com/engineering/contextual-retrieval); Watch: RAG explained, Stanford, 77 min (https://www.youtube.com/watch?v=psLc-46GqY0)
- One door to all models. Put one small service between your app and the models. It holds the keys, counts the cost, sets limits and tries a second model when the first one is down. Without it, each part of your app does that alone, and differently. Keys live in one place. Every call is counted and has a limit. A second model is ready, and tested.
  Do it: Draw your app with the door and without it. Now the provider is down for an hour. What do people see in each picture? 
  Sources: Building a generative AI platform, Chip Huyen (https://huyenchip.com/2024/07/25/genai-platform.html)
- Send easy work to a small model. A router looks at the question and picks the way: a small model, a big one, a search, or a person. It saves money only if it is right, so test the router itself. Start with plain rules. Measure how often it picks wrong. When it is unsure, take the stronger way.
  Do it: Sort 20 real questions into easy and hard. Ask a small model all 20. How many easy ones did it get right? 
  Sources: RouteLLM, sending questions to the right model, the paper (https://arxiv.org/abs/2406.18665); Routers and gateways, part of Chip Huyen's guide (https://huyenchip.com/2024/07/25/genai-platform.html)
- Decide what it remembers. There is the talk of today, facts about a person, and the work in progress. Each lives somewhere else and for a different time. Long work must be saved after each step, so that a crash does not begin it again. What is kept, where, and for how long? Can a person see it and delete it? After a crash, where does it go on?
  Do it: List everything your app would store about one person. Cross out what you cannot explain to them in one sentence. 
  Sources: Watch: how AI agent memory works, Stanford, 79 min (https://www.youtube.com/watch?v=qh5tP6PBZ6U)

### 3. Make it hold: Fast, cheap and still standing

- Make the wait feel short. A model first reads everything, then writes word by word. Long input delays the first word. Long output delays the last. Show words as they come, cut the input, and run steps side by side. Measure the first word and the last word apart. Shorter input, quicker start. Look at the slowest 5 in 100, not at the average.
  Do it: Time an AI app with a one-line question, then with five pages of text. Write both times to the first word. 
  Sources: Continuous batching, Anyscale (https://www.anyscale.com/blog/continuous-batching-llm-inference); Watch: how KV cache speeds up LLMs, 11 min (https://www.youtube.com/watch?v=o0gkdZBtwEg)
- Do not pay twice. If many calls begin with the same long text, the provider can keep that part ready. If people ask the same thing, you can keep the answer. The second one is risky: two questions can look alike and mean something else. Put the part that never changes first. Never share an answer that holds private facts. Every kept answer needs an end date.
  Do it: Write two questions that look nearly the same and need different answers. Would a cache mix them up? 
  Sources: Prompt caching, Claude docs (https://platform.claude.com/docs/en/build-with-claude/prompt-caching); Watch: what is a semantic cache?, Redis, 3 min (https://www.youtube.com/watch?v=AtVTT_s8AGc)
- Plan the bad day. Each box needs an answer to one question: what happens when it does not answer? Set a time limit, try again with a pause, then show something smaller and honest. Trying again at once makes a crowd worse. A time limit on every call. Try again with growing, uneven pauses. An action such as a payment must not happen twice.
  Do it: Point at each box of your drawing and switch it off in your mind. Write what the person sees. 
  Sources: Timeouts, retries and backoff, Amazon (https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter); Handling overload, Google SRE book (https://sre.google/sre-book/handling-overload/)

### 4. Make it safe: Strangers will write to it

- Treat all text as a stranger. A model cannot reliably tell your instructions from instructions inside an email or a page. So do not count on the prompt to stop it. Limit what the system is able to do. Dangerous together: private data, text from strangers, and a way to send things out. Take one of the three away. A person says yes before anything that cannot be undone.
  Do it: Look at your drawing. Does any one part have all three dangerous things? Which one can you take away? 
  Sources: The lethal trifecta, Simon Willison (https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/); Top ten risks for LLM apps, OWASP (https://genai.owasp.org/llm-top-10/)
- Check what goes in and out. Before the model: private data, abuse, wrong topic. After it: wrong format, facts without a source, words that must not appear. Each guard is slower and sometimes stops good people, so measure both. Use plain code where code is enough. Count what it stops by mistake. Decide what happens next: ask again, hand over, or say no.
  Do it: Write five messages that a guard should stop, and five harmless ones that look similar. That is its test. 
  Sources: Guardrails, part of Chip Huyen's guide (https://huyenchip.com/2024/07/25/genai-platform.html); Patterns for LLM systems, with guardrails, Eugene Yan (https://eugeneyan.com/writing/llm-patterns/)

### 5. Prove it: A drawing is a guess

- Test each part alone. One score for the whole system tells you that it is bad, and not why. Test the search, the router, the answer and the final result apart. Then you know which box to repair. Search: was the right text found? Answer: is each fact in that text? Result: did the person get what they came for?
  Do it: Take five bad answers from any AI that uses documents. For each one, was the search wrong, or the writing? 
  Sources: Demystifying evals for AI agents, Anthropic (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents); Watch: RAG evaluation, Logical Lenses, 12 min (https://www.youtube.com/watch?v=7_LTU0LA374)
- See inside while it runs. Keep a trail for each request: what was asked, what was found, which model, how long, what it cost, what came out. Remove private details first. When somebody complains, you open that one trail. One number follows the request through all boxes. Cost, time and errors on one page. Read some trails every week, also good ones.
  Do it: Write down the ten things you would want to see when a person says "it gave me nonsense yesterday". 
  Sources: Names for AI traces, OpenTelemetry (https://github.com/open-telemetry/semantic-conventions-genai)
- Defend your design. Begin with the job and the sums. Draw the simplest design that works. Then name its weakest point yourself, and say what you would change at ten times the size. Say what each choice costs. Questions first, boxes second. One reason and one price for each box. Say what you would measure to learn that you were wrong.
  Do it: Set a clock to 35 minutes. Design a helper that answers customers of a phone company. Record yourself, and listen for the first box without a reason. Common mistake: Naming ten tools in the first minute. The tools are the easy part, and everybody notices. 
  Sources: Machine learning systems design, Stanford course notes (https://stanford-cs329s.github.io/); Watch: AI system design tutorial, codebasics, 43 min (https://www.youtube.com/watch?v=S6jy0T85DFs)
