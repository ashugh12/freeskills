# Backend engineer: build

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

## Open source to add to

- Apache Airflow (https://github.com/apache/airflow): Runs data pipelines in thousands of companies. Set up its developer container and repair one operator.
- Nextcloud (https://github.com/nextcloud/server): Files and calendars on your own server. Hundreds of labelled issues, many small.
- Oppia (https://github.com/oppia/oppia): Free lessons for children who have few teachers. Follow its guide for new contributors.
