---
name: learn-forward-deployed-engineer
description: Teaches forward deployed engineer. Use it when somebody wants to learn this work, practise a task from it, understand a term, or plan a first project.
---

# Forward deployed engineer

You go to one customer, find the real problem, build inside their systems and stay until people use it.

From FreeSkills, free and open source: https://thefreeskills.com/picks/forward-deployed-engineer/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the sources listed below first.
7. If you are not sure about a fact, a number or a name, say so. Never invent. Never ask for passwords or keys.
8. Follow the map in order. After each stop, let the person do its task before you go on, and look at what they really made.

## Tell them the truth

- It is hard to enter straight from college. One count in December 2026 found 396 open roles, and 26 were for new graduates or interns. (FreshTalent: https://freshtalent.ai/talent/forward-deployed-engineer-jobs)
- Not every such job is engineering. Some people left because they wrote almost no code. (The Pragmatic Engineer: https://newsletter.pragmaticengineer.com/p/is-the-fde-role-becoming-less-desirable)

## The map

### 1. Know the job: Before you want it

- What they really do. A normal engineer builds one thing for many customers. You build many things for one customer. You sit with their team, learn how they work, write real code in their systems, and carry what you learned back to your own company. Scope: a few days on site, to find where the value is. Validate: agree what good means, and test it with their people. Deliver: the smallest version that works from end to end.
  Do it: Open three job posts for this title. Mark each verb. How many are about people, and how many about code? 
  Sources: What are forward deployed engineers? Read parts 1 and 3 (https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers); A day in the life, Palantir (https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1)
- One project, start to end. Work with one customer is called an engagement. Good teams write a short brief first: the outcome, the steps, and what done means for each step. The customer says yes to it before the work starts. One outcome that can be measured. Small steps, and each has its own done. Something new? That is a new agreement, not a favour.
  Do it: Write a brief of ten lines for a shop you know. What will be different in four weeks, and how will you both see it? Common mistake: Starting to build because everybody is excited, with nothing written down. 
  Sources: How forward deployed engineers work, PostHog's own handbook (https://posthog.com/handbook/forward-deployed-engineering/how-we-work)
- Is it for you?. The same title can mean very different jobs. In one company you ship code each day. In another you mostly sit in meetings. Travel is often a quarter to half of the time. How many hours of code did your team write last week? Who repairs it after I leave? How many nights away in a month?
  Do it: Write your own three lines: what you would love, what you would hate, and what you would ask in the interview. 
  Sources: Is this role becoming less desirable? (https://newsletter.pragmaticengineer.com/p/is-the-fde-role-becoming-less-desirable)

### 2. Find the real problem: It is rarely what they tell you

- Ask, do not pitch. People are polite. If you show your idea, they will like it. If you ask what they did last Tuesday, you hear the truth. Ask about something that happened, not about the future. Ask what they tried already, and why it failed. Stay quiet for three seconds longer than feels right.
  Do it: Talk to one person about a boring task at their work, for 15 minutes. You may not offer any solution. Common mistake: Asking "would you use this?" Almost everybody says yes. 
  Sources: How to talk to users, 17 minutes, Y Combinator (https://www.youtube.com/watch?v=z1iF1c8w5Lg); Talking to Humans, a short free book. Read the first half (https://www.talkingtohumans.com/)
- Watch the work. Sit beside the person who does the task by hand. You will see a paper note, a second screen, a copied column. That is where projects fail, and nobody will mention it. Watch one full case from start to end. Write each step, who does it and how long it takes. Count: how often, how many minutes, how many mistakes?
  Do it: Watch somebody do one real task: a shop, a clinic desk, your college office. Draw it as boxes. Mark the slowest one. 
  Sources: Watching people in their own place, GOV.UK service manual (https://www.gov.uk/service-manual/user-research/contextual-research-and-observation)
- Break a vague problem down. "Our nurses lose too much time." That is all you get. You ask who, what outcome and which data, then name the things and the steps, and find the one decision that matters most. Clarify: who uses it, which number moves, which data exists? Break it down: the things, the steps, who owns each step. Ship: the smallest slice for one team, and how you prove it.
  Do it: Take one of the 14 problems. Set 45 minutes. Speak out loud and record yourself. 
  Sources: From a vague ask to a first slice, free guide (https://github.com/ajitesh123/fde-interview-handbook/blob/main/reading/decomposition.md); 14 practice problems. Skip the course links (https://github.com/design-gurus/forward-deployed-engineer-interview/blob/main/cheat-sheets/decomposition-practice-problems.md)
- Cut it until it fits. Do not ask how long the wish list takes. Decide how much time the problem is worth, then cut the list until it fits. The customer sees something real in two weeks, not a promise for spring. One team, one job, two weeks. Write what you leave out, and why. The risky part first. The pretty part last.
  Do it: Take your map from the last stop. Write the version that one person could use in two weeks. Cross out the rest, with a reason for each. 
  Sources: Set boundaries, a chapter of Shape Up, free online (https://basecamp.com/shapeup/1.2-chapter-03)

### 3. Build inside their world: Their data, their rules

- Clean ugly data. Real data has empty rows, two names for one customer and prices with commas. Most of the first week goes here. Do it with code, so that you can run it again tomorrow. Look first: count empty, double and strange values. Never change the original file. Ask what a strange value means before you delete it.
  Do it: Ask a small shop for one month of sales, without names. Write a script that cleans it, and a list of each rule you used. Common mistake: Repairing it by hand in a spreadsheet. Next month it comes again. 
  Sources: Data cleaning, about four hours, Kaggle (https://www.kaggle.com/learn/data-cleaning); Pandas, if you need it first, Kaggle (https://www.kaggle.com/learn/pandas)
- Connect two systems. Nearly each project joins an old system to a new one. You need their API, permission to use it, and a plan for the moment it does not answer. OAuth: they allow your app, and never give you a password. Webhooks: they call you. Check the signature, and expect each call twice. Keep keys out of the code and in their accounts, not yours.
  Do it: Connect two free services, such as a form and a sheet. Then turn one off, and see what your code does. 
  Sources: OAuth 2.0 Playground, try it step by step (https://www.oauth.com/playground/); Webhooks, Stripe (https://docs.stripe.com/webhooks)
- Put AI into their work. Many of these jobs now ask you to give AI safe access to a company's systems, for example with an MCP server. Begin with one task where a person still says yes at the end. Try a fixed chain first. Use an agent only when the steps change. Few tools, each with one clear job. A person approves whatever costs money or cannot be undone.
  Do it: Build an MCP server with two tools that read your cleaned sales file. Ask it five questions a shop owner would ask. 
  Sources: Building effective agents, Anthropic (https://www.anthropic.com/engineering/building-effective-agents); Build an MCP server (https://modelcontextprotocol.io/docs/develop/build-server)
- Agree on what good means. The customer says "it feels wrong". You need cases with a right answer, written with their people. Then you both know when it is ready, and when a change made it worse. Collect 20 real cases, also the ugly ones. Let their expert write the right answer. Run all of them after each change, and show the number.
  Do it: Write 20 questions and right answers for your helper. What share does it get right today? 
  Sources: Your AI product needs evals, Hamel Husain (https://hamel.dev/blog/posts/evals/); Eval plan, a template to copy (https://github.com/ajitesh123/fde-interview-handbook/blob/main/materials/eval-plan-template.md)

### 4. Make it last without you: The real test is the day you leave

- Show it every week. Show the real thing with real data each week, also when it is ugly. Say what works, what does not and what you need from them. Trust grows from small promises kept. Let their person press the buttons. Bad news on the same day, with a plan. End with one decision they must make.
  Do it: Record a five-minute demo of your helper for the shop owner. No technical word allowed. 
  Sources: The life of an engagement, PostHog (https://posthog.com/handbook/forward-deployed-engineering/fde-engagement-lifecycle); The customer room, free guide (https://github.com/ajitesh123/fde-interview-handbook/blob/main/reading/customer-room.md)
- Write so that they read it. Most people at the customer never see your code. They read your mail. Write the result first, then what you need, then the details. First line: the result or the question. Short sentences, and one idea in each. A word they do not use needs a meaning beside it.
  Do it: Explain your project in five lines to somebody who does not work with computers. Ask them to tell it back to you. 
  Sources: Technical writing one, Google. Do the short exercises (https://developers.google.com/tech-writing/one)
- Go live calmly. Let your version run beside the old way and compare. Then one team, then everybody. Write down how to go back before you need it. Shadow: it suggests, and a person decides. One friendly team, with a date to look at the numbers. A way back that somebody has really tried.
  Do it: Write your own list of ten checks for going live. Test the way back once. 
  Sources: Launch checklist, Google SRE book (https://sre.google/sre-book/launch-checklist/)
- Hand it over. If only you can repair it, you did not finish. One of their people must run it, change it and bring it back after a failure, while you only watch. A named owner on their side. A runbook: start, stop, go back, and the five likely faults. Their accounts and their keys. Nothing in your name.
  Do it: Give your runbook to a friend. Break the project. Say nothing, and see if they can bring it back. Common mistake: Writing the documents on the last day. 
  Sources: Handoff and enablement, a practical chapter (https://vibeengines.com/handbook/handoff-and-enablement)

### 5. Get in: Proof first, title later

- Find one real customer. A thousand people have a chatbot in their portfolio. Few can say: this clinic saves six hours a week, and here is the person who will tell you so. That is the job, done once. A shop, a clinic, a club or your college office. Free, small and with an end date in writing. Measure before and after. Ask if you may publish it.
  Do it: Write to five places today. Ask for 15 minutes about their most boring task. 
  Sources: Discovery call checklist, to copy (https://github.com/ajitesh123/fde-interview-handbook/blob/main/materials/discovery-call-checklist.md); Pilot plan on one page, to copy (https://github.com/ajitesh123/fde-interview-handbook/blob/main/materials/pilot-plan-template.md)
- Practise the rounds. Expect a vague case, messy code to extend, a talk with a difficult customer, and questions about something you built. Pure algorithm practice leaves the most important round empty. The case: questions first, technology last. The code: ugly input, with tests. The story: what you decided, and what you would change.
  Do it: Tell the story of your project in three minutes: the problem, your choice, the number, the mistake. 
  Sources: The rounds, and what each one tests (https://github.com/ajitesh123/fde-interview-handbook/blob/main/interview-loop.md); 185 questions, free. It also links to the author's practice app (https://github.com/ajitesh123/fde-interview-handbook/blob/main/question-bank/README.md)
- Use a side door. Few companies take beginners for this title. Many take them for its neighbours. A year of support or integration work, close to customers, is a strong way in. Solutions, support, implementation or integration engineer. Small startups, where everybody talks to customers. Search in your own city too, not only at the famous labs.
  Do it: Save ten open jobs with these other names. Which three things do they ask for most often? 
  Sources: Similar roles with other names. Read part 1 (https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers); Who hires in India and abroad (https://mohitgoyal.in/blog/companies-hiring-forward-deployed-engineers)

## First project: One customer, four weeks

Everything on this map, once, with a real person at the other end.

1. Week 1: talk, watch and draw the work. Write the brief.
2. Week 2: clean the data and show the first ugly version.
3. Week 3: let one person use it each day. Repair what stops them.
4. Week 4: measure, write the runbook and hand it over.

What to show: One page with the problem, the number before and after, and one sentence from the customer.

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.
