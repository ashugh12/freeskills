---
name: learn-backend
description: Teaches the skills of the job "backend engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Backend engineer

Build what happens after the click. A normal day: Design an API, store data safely and find out why a request is slow.

From FreeSkills, free and open source: https://thefreeskills.com/tech/backend/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. CS50x, Harvard: https://cs50.harvard.edu/x/
   About 6 days, two hours a day. Must take: Memory, arrays and how data is stored; Writing a small program in C and Python; Weeks 0 to 7. Leave for later: The last optional tracks.
2. SQL for beginners, freeCodeCamp, YouTube: https://www.youtube.com/watch?v=HXV3zeQKqGY
   About 2 days, two hours a day. Must take: Select, join and group; Keys and relations; Insert, update and delete safely. Leave for later: Admin commands.
3. Python API development, freeCodeCamp, YouTube: https://www.youtube.com/watch?v=0sOvCWFmrtA
   About 5 days, two hours a day. Must take: Routes and validation; Database models; Login with tokens; One test. Leave for later: Each deployment option. Choose one.

## What to read in the documentation

### FastAPI
- First steps (https://fastapi.tiangolo.com/tutorial/first-steps/): One route that answers
- Request body (https://fastapi.tiangolo.com/tutorial/body/): Checked input
- SQL databases (https://fastapi.tiangolo.com/tutorial/sql-databases/): Data that stays
- OAuth2 with JWT (https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/): Login, done properly
- Testing (https://fastapi.tiangolo.com/tutorial/testing/): Prove it works
- Skip for now: Extra data types and settings of the docs page

### PostgreSQL
- Querying a table (https://www.postgresql.org/docs/current/tutorial-select.html): Ask for rows
- Joins (https://www.postgresql.org/docs/current/tutorial-join.html): Two tables together
- Aggregate functions (https://www.postgresql.org/docs/current/tutorial-agg.html): One number from many rows
- Foreign keys (https://www.postgresql.org/docs/current/tutorial-fk.html): Links that cannot break
- Transactions (https://www.postgresql.org/docs/current/tutorial-transactions.html): All or nothing
- Window functions (https://www.postgresql.org/docs/current/tutorial-window.html): Asked in interviews
- Skip for now: Table inheritance

### Redis
- Get started (https://redis.io/docs/latest/develop/setup/): Run it on your laptop
- Data types (https://redis.io/docs/latest/develop/data-types/): Strings, hashes, lists and sorted sets are enough
- Skip for now: Clusters and modules

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what are you making]. It is called by [who calls it]. The main action: [what is the most important action]. We must never lose: [what must never be lost]. The worst minute: [how busy is the worst minute]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior backend engineer, one question at a time, ten at most. Ask about rules, odd cases, who may do what, how old data may be, and what happens when something is down.

Then write one page: what it must do, what it will not do, numbers for speed and size, and the open risks. Work out requests a second and storage a year, and show the sum.

Check: Can you say how many requests come in the busiest second?

### 2. Design data and API
Using our page, design [what are you making] with the tools we agreed on.

1. Tables with types, keys and constraints. For each constraint, the rule it protects.
2. Endpoints with method, path, input, answer, every error and who may call it.
3. Show exactly how [what would be a disaster] is made impossible, even when two requests arrive in the same millisecond.
4. Indexes, and the query each one serves.

Give me two designs, a simple one and one for ten times the load. Say what the second costs us. Recommend one. Wait for my decision.

Check: Does the database itself refuse the disaster, or only your code?

### 3. Build one thin path
Build only this path: [what is the most important action]. Use the tools we agreed on.

Include input checks, a permission check for the exact object, a transaction, clear errors in one format, a request id in each log line, and a timeout on each outside call. Settings come from the environment. Add a Docker Compose file that starts everything with one command.

Write the tests first: success, bad input, not allowed, not found, the same request twice, and 50 at the same time. Show the file list and wait. After building, run the tests and show me the real output. Tell me what you did not test.

Check: Send the same request twice. Did anything happen twice?

### 4. Attack it
Act as a strict reviewer of [what are you making]. Look at the code, not at my description.

Check in this order: can one user reach another user's data, unsafe input, races around [what is the most important action], actions that are not safe to repeat, missing limits and timeouts, secrets in code or logs, errors that disappear.

For each finding give the file and line, a concrete request that shows it, how bad it is, and the smallest fix. Order by harm. Do not change anything until I choose. Write a failing test before each fix.

Check: Did you see each test fail before the fix?

### 5. Put it under load
Plan a load test for [what are you making] on my own machine, with Locust or k6. Copy the worst minute: [how busy is the worst minute]. Fill the database with realistic data first, at least a year of it.

Write the script. I will run it and paste the results. Then help me find the first limit: processor, memory, connections, a lock or one slow query. Use EXPLAIN ANALYZE and the four signals.

Change one thing at a time. Keep a table: change, requests a second, p95, errors. Do not add a cache, a queue or a new service unless a number in the table asks for it.

Check: Which part breaks first, and at what number?

### 6. Run it for real
Prepare [what are you making] for production.

1. A small, non-root container and a health check that tests what matters.
2. Automatic checks on each push: format, types, tests, build.
3. Logs as JSON, the four signals, and one alert a person must act on.
4. A clean stop that finishes open requests.
5. Migrations that work with the old and the new version together, and a one-command way back.
6. A backup, and a restore that we really try.
7. A README: what it does, how to run it, the design and its limits, the load test numbers.

Then break one thing on purpose without telling me what, and let me find it.

Check: Restore the backup into an empty database. Is {data} there?

## Small projects first

1. Todo list API (https://roadmap.sh/projects/todo-list-api), about 3 days. Learn: Routes and tables; Sign up and sign in; Pages of results. Done when: One person can never see the list of another.
2. Link shortener (https://roadmap.sh/projects/url-shortening-service), about 3 days. Learn: A unique rule; Redirects; Counting clicks. Done when: The same code can never be given out twice.
3. Caching proxy (https://roadmap.sh/projects/caching-server), about 2 days. Learn: HTTP headers; What a cache may keep; Clearing it. Done when: You can show which answers came from the cache.
4. Movie reservations (https://roadmap.sh/projects/movie-reservation-system), about 2 weeks. Learn: Transactions; Roles, such as admin; Reports. Done when: Fifty requests for one seat, and only one wins.

## Interview questions

Ask one at a time. Wait for the answer, then compare it with the points.

- What happens after I type an address and press Enter?
  A good answer has: DNS turns the name into an address; A connection opens, and TLS makes it private; The browser sends an HTTP request, and the server checks it; The server asks its database and sends a status and a body. Then ask: Where would you look first if this takes three seconds?
- What does safe to repeat mean, and why does it matter?
  A good answer has: Doing it twice has the same effect as once; GET and PUT should be. POST usually is not; Networks lose answers, so clients send again; A key for each action, saved with a UNIQUE rule. Then ask: How long do you keep that key?
- Sessions or tokens: how do you keep somebody signed in?
  A good answer has: A session lives on the server, and the browser holds its id; A signed token carries the facts itself; A session is easy to end. A token works until it expires; Cookies need HttpOnly, Secure and SameSite. Then ask: How do you sign a person out on all devices?
- How does an index help, and what does it cost?
  A good answer has: It is a sorted shortcut to the rows; Without it, the database reads the whole table; Each write has to update it, and it takes space; Prove it with EXPLAIN before and after. Then ask: Why might the database ignore your index?
- Two people want the last seat at the same moment. What do you do?
  A good answer has: Name the race: both check, both see it free, both write; Let the database decide, with a UNIQUE rule or a lock on the row; Check and write inside one transaction; The loser gets a clear answer, such as 409. Then ask: What if payment takes ten minutes?
- A page with 50 orders makes 51 queries. Why?
  A good answer has: One query for the list, then one for each row; It is called N+1, and an ORM hides it well; Fetch the related rows together, with a join or one IN query; Count the queries in a test, so it stays fixed. Then ask: When is a join the slower choice?
- Design a link shortener.
  A good answer has: Ask first: how many links, how many clicks, for how long?; Do the sum: clicks are far more than new links; A table with a unique code, and a short random code; A cache for popular links, and clicks counted later. Then ask: One link gets a million clicks in a minute. What breaks?
- How do you stop one caller from using up your API?
  A good answer has: Decide who is counted: a key, a person or an address; Count in a shared place, such as Redis, because you have many servers; Answer 429, and say when to come back; Choose what happens if the counter itself is down. Then ask: Fixed window or token bucket, and why?
- A sale ends and 200,000 emails must go out. How?
  A good answer has: Do not send them inside the request; Put jobs in a queue, and let workers take them; Try again with growing waits, and park the ones that always fail; Safe to repeat, so nobody gets two. Then ask: How do you show progress to the person who pressed send?
- The site is slow since this morning. What do you do?
  A good answer has: Ask what is slow, for whom and since when; Ask what changed: a release, traffic or data; Look at the numbers, then follow one slow request; Help users first, for example by going back a version. Then find the cause. Then ask: The numbers look normal, but users still complain. Now what?
- A partner service stops answering. How do you stay up?
  A good answer has: A timeout on each call; A few retries, with growing and random waits; A circuit breaker, so you stop asking for a while; A plan B, such as an older answer or a clear message. Then ask: Why can retries make it worse?
- Tell me about a bug you were proud to find.
  A good answer has: What users saw, in one sentence; Your guess, and how you tested it; The real cause, not only the fix; What you changed so that it cannot come back. Then ask: What would you do differently today?

Practise SQL in the browser: https://thefreeskills.com/tech/backend/#ideas

## Open source to add to

- Apache Airflow (https://github.com/apache/airflow): Runs data pipelines in thousands of companies. Set up its developer container and repair one operator.
- Nextcloud (https://github.com/nextcloud/server): Files and calendars on your own server. Hundreds of labelled issues, many small.
- Oppia (https://github.com/oppia/oppia): Free lessons for children who have few teachers. Follow its guide for new contributors.

## Practice, 15 minutes a day

- Run EXPLAIN on one query and say in words what it does.
- Read one engineering blog post about an outage. What was the first cause?
- Solve one SQL exercise without looking anything up.
- Add one test for a case that would embarrass you.
- Draw the path of one request, from the browser to the database and back.
