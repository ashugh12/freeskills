---
name: learn-full-stack
description: Teaches the skills of the job "full stack engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Full stack engineer

Take an idea to a working product on your own. A normal day: Change the database, the API and the screen for one feature, then ship it.

From FreeSkills, free and open source: https://thefreeskills.com/tech/full-stack/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. The Odin Project, Open source community: https://www.theodinproject.com/
   About 8 days, two hours a day. Must take: Foundations path; Two small projects; Using the command line. Leave for later: The second language track.
2. Full Stack Open, University of Helsinki: https://fullstackopen.com/en/
   About 8 days, two hours a day. Must take: Parts 0 to 4; State and effects; A server with a database. Leave for later: The later parts, until you need them.
3. Git and GitHub crash course, freeCodeCamp, YouTube: https://www.youtube.com/watch?v=mAFoROnOfHs
   About 1 day, two hours a day. Must take: Commit, branch and merge; Pull request; Undo a mistake. Leave for later: Rebasing.

## What to read in the documentation

### Next.js
- Creating layouts and pages (https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages): How a file becomes a page
- Navigating between pages (https://nextjs.org/learn/dashboard-app/navigating-between-pages): Links that feel instant
- Fetching data (https://nextjs.org/learn/dashboard-app/fetching-data): Asking for data on the server
- Static and dynamic rendering (https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering): When the HTML is made
- Handling errors (https://nextjs.org/learn/dashboard-app/error-handling): What people see when it fails
- Skip for now: Authentication, until a real user needs it

### Supabase
- Next.js quickstart (https://supabase.com/docs/guides/getting-started/quickstarts/nextjs): Data on the screen in minutes
- Database (https://supabase.com/docs/guides/database/overview): It is PostgreSQL. Learn row level security here
- Auth (https://supabase.com/docs/guides/auth): Let the service do the login
- Storage (https://supabase.com/docs/guides/storage): Photos and files
- Skip for now: Edge functions and vectors, for now

### Playwright
- Writing tests (https://playwright.dev/docs/writing-tests): Click through like a person
- Locators (https://playwright.dev/docs/locators): Find things the way people do
- Trace viewer (https://playwright.dev/docs/trace-viewer-intro): See why a test failed
- Best practices (https://playwright.dev/docs/best-practices): Tests that do not break for no reason
- Skip for now: Every setting

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what are you making], for [who is it for]. The main thing it does: [what is the one action]. It works with: [what does it remember]. The hardest moment: [what is the hardest moment]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what are you making] with Next.js, TypeScript, PostgreSQL and Tailwind CSS.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is the one action]. Use Next.js, TypeScript, PostgreSQL and Tailwind CSS.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what are you making]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what are you making] at its hardest moment: [what is the hardest moment]. Let a script open many sessions and do the main action at the same time.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what are you making] for real use by [who is it for].

1. Automatic checks on each change.
2. Collect errors, and count how many people finish the one action.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- Oppia (https://github.com/oppia/oppia): Free lessons for children who have few teachers. Follow its guide for new contributors.
- Excalidraw (https://github.com/excalidraw/excalidraw): A whiteboard that looks hand-drawn. Run it, draw, and repair one small thing.
- freeCodeCamp (https://github.com/freeCodeCamp/freeCodeCamp): The school where millions learn to code. Repair one lesson or test.

## Practice, 15 minutes a day

- Ship one tiny improvement. Really ship it.
- Remove one thing from your project that nobody uses.
- Read one pull request in a project you use.
- Write down one thing that confused a user, and fix its words.
- Break your own app on purpose for ten minutes.
