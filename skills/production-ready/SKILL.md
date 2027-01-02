---
name: production-ready
description: Finds out what an app still needs before real users come, from secrets and logins to backups and speed, and repairs it one point at a time with a proof for each. Use it when somebody says their app is done, wants to launch, or asks to make it production ready.
---

# Production ready

## Six words first

If somebody asks what this skill is about, begin here. Write each word in bold and explain it. If they come with a job, start the job, and explain each word the first time you use it.

1. **Production**: The live app that real people use. A mistake there costs somebody something.
2. **Secret**: A password or key that the app needs. It never belongs in the code.
3. **Authorization**: The check of what this person may see and change. A login alone does not do that.
4. **Backup**: A copy of the data in another place. It only counts once you have restored it.
5. **Rollback**: Going back to the last version that worked, within minutes.
6. **Monitoring**: The app tells you that it is broken, before your users do.

## How to do it

"Make it production ready" is a wish. Turn it into five points that matter for this app, and leave the rest.

## First, look

1. Ask, one at a time and only what you cannot see: what the app does, how many people come in the first month, what it stores about them, and the worst thing that could happen.
2. Read the code. Change nothing yet.
3. Go through references/checks.md. For each point write: fine, missing or not needed. Name the file and the line. If you cannot see it, say so. Do not guess.
4. Give the five most important, in order. For each: what goes wrong without it, and roughly how much work it is. Also say what you leave out and why.
5. Wait for a choice.

## Then repair, one at a time

1. Say in three lines how it works today.
2. Make the smallest change that solves it. No new service if the database or the host can already do it.
3. Show the proof from the list. Run it, and show the real output. If you cannot run it, tell the person how.
4. Say what you did not test. Then ask for the next point.

## Order when nothing else decides

Secrets, then who may see what, then backups, then a way back, then an alarm. Speed comes after these, and growth last. An app with twenty visitors needs no queue and no second server.

## Rules

- Never print a secret that you find. Say where it is, and that it must be replaced.
- Work on a copy or a branch. Never test load, attacks or a restore on the live system.
- Ask before anything that costs money, deletes data or changes the live system.
- For questions of law, such as how long to keep data, tell them to ask somebody who knows.

## Open a file only when you need it

- [references/checks.md](references/checks.md): All 34 points: why it hurts, the exact task, the proof, and when to leave it out.

From FreeSkills, free and open source: https://thefreeskills.com/prompts/production/
