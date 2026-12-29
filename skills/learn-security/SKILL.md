---
name: learn-security
description: Teaches the skills of the job "security engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Security engineer

Find the hole before someone else does. A normal day: Review a design, test it like an attacker and help the team fix what you find.

From FreeSkills, free and open source: https://thefreeskills.com/tech/security/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Security+ video course, Professor Messer: https://www.professormesser.com/
   About 6 days, two hours a day. Must take: Threats, networks and access; How attacks are named; Incident steps. Leave for later: Learning for the exam, unless you will take it.
2. Web Security Academy, PortSwigger: https://portswigger.net/web-security
   About 8 days, two hours a day. Must take: Access control; Injection; Cross-site scripting; One write-up for each. Leave for later: Expert labs.
3. Computer Systems Security, 6.858, MIT OpenCourseWare: https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/
   About 5 days, two hours a day. Must take: Threat models; Isolation; Web security lectures. Leave for later: The kernel labs on the first pass.

## What to read in the documentation

### Burp Suite
- Intercepting HTTP traffic (https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic): See what the browser sends
- Modifying requests (https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests): Change it on the way
- Setting the target scope (https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope): Stay inside what is allowed
- Reissuing requests (https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests): Try again, a little differently
- Skip for now: Scanning, which needs the paid version

### Semgrep
- Quickstart (https://semgrep.dev/docs/getting-started/quickstart): Scan your own project
- Writing rules: Teach it one mistake you made
- Skip for now: Company dashboards

### Wireshark
- User's guide, the first capture (https://www.wireshark.org/docs/wsug_html_chunked): Record your own traffic
- Display filters (https://www.wireshark.org/docs/dfref/): Find one talk in the noise
- Sample captures (https://www.wireshark.org/resources#sample-captures): Safe files to practise on
- Skip for now: Rare protocols

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [what will you protect], for [who uses it]. The main thing it does: [what must always work]. It works with: [what is worth stealing]. The hardest moment: [what is the worst attack]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [what will you protect] with Python, a small web app of your own, and free scanners.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what must always work]. Use Python, a small web app of your own, and free scanners.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [what will you protect]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [what will you protect] at its hardest moment: [what is the worst attack]. Attack only your own copy, in your own lab. Try with two accounts, with leaked test passwords and with a thousand tries a minute.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [what will you protect] for real use by [who uses it].

1. Automatic checks on each change.
2. Record logins, permission changes and exports, and send an alert for a planted false key.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- Semgrep (https://github.com/semgrep/semgrep): Finds risky code. Write a rule first, then look at the parser issues.
- ZAP (https://github.com/zaproxy/zaproxy): A free tool for testing web apps. Improve one alert's explanation.
- DefectDojo (https://github.com/DefectDojo/django-DefectDojo): Keeps track of weak places. Python and Django. Try one importer.

## Practice, 15 minutes a day

- Finish one lab in Web Security Academy.
- Read one public bug report. Which check was missing?
- Look at one app you use. What would you attack first?
- Check a project for old packages and update one.
- Explain one attack to someone who is not technical.
