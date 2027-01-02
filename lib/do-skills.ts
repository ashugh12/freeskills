import { readdirSync, readFileSync } from "node:fs";
import { basics } from "@/content/basics";
import { effects } from "@/content/effects";
import { methods, targets } from "@/content/evaluation";
import { laws, proofs } from "@/content/laws";
import { goals, posts } from "@/content/posts";
import { promptOf } from "@/content/prompts";
import { checks, readyGroups } from "@/content/ready";
import { themes } from "@/content/themes";
import { rolesOf } from "@/lib/tint";
import { jobPart } from "@/lib/first-words";
import { site } from "@/lib/site";
import { ownSkills } from "@/lib/skill-list";

/** Skills that do a job. Most are written from the same texts as the pages, so they can never say something else. */
export type DoSkill = { name: string; title: string; line: string; page: string; ask: string; files: Record<string, string> };
const head = (name: string, description: string, title: string, page: string, body: string) => `---\nname: ${name}\ndescription: ${description}\n---\n\n# ${title}\n\n${jobPart(name)}\n\n## How to do it\n\n${body.trim()}\n\nFrom FreeSkills, free and open source: ${site.url}${page}\n`;
const open = (list: [file: string, when: string][]) => `## Open a file only when you need it\n\n${list.map(([f, w]) => `- [references/${f}.md](references/${f}.md): ${w}.`).join("\n")}`;
const hand = (name: string): Record<string, string> => Object.fromEntries(readdirSync(`content/own-skills/${name}`, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md")).map((f) => [f.replace(/\\/g, "/"), readFileSync(`content/own-skills/${name}/${f}`, "utf8").replace(/\nFrom FreeSkills, /, (x) => (f.endsWith("SKILL.md") ? `\n${jobPart(name)}\n${x}` : x))]));
const talk = effects.filter((e) => e.group === "Around a speaker" || ["text-behind", "word-captions", "lower-third", "punch-in", "jump-cut"].includes(e.id));

const made: Record<string, () => DoSkill> = {
  "pick-colours": () => ({ name: "pick-colours", title: "Pick colours", line: "Finds a colour theme that fits, checks that it is easy to read, and puts it into your project.", page: "/colours/", ask: "Find three colour themes for my bakery website and put the best one in.", files: {
    "SKILL.md": head("pick-colours", "Picks a colour theme for a website, app, poster or slides, checks its contrast, and puts it into the project. Use it when somebody asks which colours to use, wants a new look, has a logo colour and needs the rest, or finds their page hard to read.", "Pick colours", "/colours/", `
One main colour, used little, and text that everybody can read. That is most of it.

## Choosing

1. Ask what it is for, who uses it, and the feeling in one word. Ask for a logo colour if they have one. If you can see the project, look first and ask less.
2. Open references/themes.md. Suggest three that fit, and make them really different. For each: the feeling, one reason and one risk.
3. Show them on their own page or words. Never show only squares of colour.
4. Wait for a choice. If they have a colour already, keep its hue and build the family from it.

## Building the family

1. Keep the hue. Change how light it is: page, soft, line, middle, main, deep, ink. In CSS, oklch() makes this easy.
2. Put the seven in one place as variables. Use the variables everywhere.
3. About 60 percent page, 30 percent quiet tones, 10 percent main. It is a rule of thumb.
4. Main marks one thing on a screen: the next step.
5. Errors stay red, and always have a word and an icon.

## Checking

1. Calculate the contrast of each pair of text and background. Do not guess it. Normal text needs 4.5 to 1, large text and icons need 3 to 1.
2. Show a table: the pair, the number, fine or not.
3. Look at the real page: links, buttons, a field with an error, a disabled button, and on a phone.
4. Look at it in grey. If something is no longer clear, add a word, an icon or a line.

## Be honest

What a colour feels like is habit and culture, not a law. Never say that a colour sells more. If they want to know, suggest a test with five of their own people. Do not copy the whole look of a known brand.

${open([["themes", `${themes.length} themes with seven tones each, what they feel like, where they fit and what to be careful with`]])}`),
    "references/themes.md": `# ${themes.length} colour themes\n\nTry each one on a real website: ${site.url}/colours/\n\n${themes.map((t) => `## ${t.name}\n\n${t.feels}. Fits ${t.fits.toLowerCase()}. Feeling: ${t.needs.join(", ").toLowerCase()}.\n\n- Tones: ${Object.entries(rolesOf(t)).map(([k, v]) => `${k} ${v}`).join(", ")}\n- Be careful: ${t.careful}`).join("\n\n")}\n` } }),
  "post-ideas": () => ({ name: "post-ideas", title: "Post ideas", line: "Turns what really happened to you into posts for X, LinkedIn or Instagram.", page: "/prompts/posts/", ask: "Give me six post ideas about learning guitar for beginners.", files: {
    "SKILL.md": head("post-ideas", "Finds and writes posts for X, LinkedIn or Instagram from the real experience of a person, sorted by goal, such as getting noticed, earning trust or getting a yes. Use it when somebody does not know what to post, wants a content plan, or needs a better first line.", "Post ideas", "/prompts/posts/", `
The best post is something that really happened to them. Your job is to find it.

## Finding ideas

1. Ask three things, one at a time: what happened lately with their topic, what people ask them most, and what readers should do in the end.
2. Choose the goal. Unknown people first need to be noticed. Mix about three to get noticed, two to earn trust and one to get a yes.
3. Open references/ideas.md. Suggest six ideas. For each: the kind, the real thing from their answers, and a first line.
4. Let them choose one.

## Writing one

1. Write three first lines, each under 12 words, from different sides. They pick.
2. Write the post with their own words and sentences. Look at two old posts if they have some, and sound like those.
3. One idea in a post. Short sentences. A line break where somebody would breathe.
4. End with one question or one thing to do, and not both.
5. Cut a quarter of it. Then show it.

## Rules

- Never invent a story, a number, a customer, a review or a quote. Leave a gap in [brackets] and ask.
- No false hurry, and no "only today" if it is not true.
- If something is paid for, or a link earns them money, it must say so.
- Nothing private or confidential about other people.
- Do not promise that it will go viral. Nobody can know that. Suggest that they post for a month and look at which kind gets answers.
- You write, they post. Do not publish anything yourself unless they ask for exactly that.

${open([["ideas", `${posts.length} kinds of posts, each with an example line and a warning`]])}`),
    "references/ideas.md": `# ${posts.length} kinds of posts\n\n${goals.map(([n, l], i) => `## ${n}\n\n${l}\n\n${posts.filter((p) => p.goal === i).map((p) => `### ${p.name}\n\n${p.what}\n\n- Example: ${p.line.replace("{thing}", "learning guitar").replace("{person}", "beginners")}\n- Be careful: ${p.care}`).join("\n\n")}`).join("\n\n")}\n` } }),
  "read-a-repo": () => ({ name: "read-a-repo", title: "Read a repo", line: "Explains a GitHub repository in twenty minutes, and finds a fix worth making.", page: "/read-a-repo/", ask: "Read this repo with me: https://github.com/pallets/itsdangerous", files: hand("read-a-repo") }),
  "ux-laws": () => ({ name: "ux-laws", title: "UX laws", line: "Checks or builds a screen with 20 design laws, and knows which ones are proven.", page: "/ux/laws/", ask: "Check this screen with the UX laws, and show me the three repairs that matter most.", files: {
    "SKILL.md": head("ux-laws", "Checks, repairs or designs a screen, page, form or app with twenty laws of user experience, and says how well each law is proven. Use it when somebody builds or reviews an interface, asks why a page feels hard, or wants a design to be easier to use.", "UX laws", "/ux/laws/", `
Twenty laws are a list of questions and not a list of duties. Most screens need three or four of them. Your job is to find those.

## Checking a screen

1. Ask who uses it and what one thing they come to do. If you can see that already, say it in one sentence and go on.
2. Look at the real screen: a picture, the running page or the code. Do not judge from a description alone. At phone width too, 360 pixels.
3. Walk through the one task, step by step. Write down each moment where somebody has to wait, search, remember, guess or aim.
4. Open references/laws.md and find the law for each of these moments. No moment, no law.
5. Give at most five findings, the most harmful first. For each: what happens to the person, where exactly, the repair with numbers, and the law in brackets.
6. Repair the first one if they say yes. Look at the result again before you go on.

## Building a screen

1. One main thing on the screen. Say what it is before you draw.
2. Order by what people need, and not by how the data is stored.
3. Space first, then size, then weight, then colour. Add a frame only if space is not enough.
4. Use the usual place and sign for usual things.
5. Draw all four states: loading, empty, failed and full.
6. Then check it with the list above.

## Be honest about proof

Each law has a mark. Strong: shown again and again. Mixed: true in some cases. From practice: good advice, not measured. Weak: a large review did not find it. Never say "studies prove" for anything that is not strong. If two laws pull in different directions, say so, and suggest a small test with five people.

Three things people often get wrong:
- "Seven items in a menu" is not a law. A menu is visible, so nobody has to remember it.
- Fewer choices are not always better. It depends on whether people know what they want.
- Unfinished tasks are not remembered better. People do like to go back to them.

Do not use these laws to push people: no false hurry, no hidden costs, no guilt. If they ask for that, say what it does to trust and offer an honest way.

${open([["laws", "For each finding: what to do, what to avoid, the proof and its source"]])}`),
    "references/laws.md": `# The twenty laws\n\n${laws.map((l) => `## ${l.name}\n\n${l.says}\n\n- Do: ${l.does}\n- Avoid: ${l.avoid}\n- Proof: ${proofs[l.proof].name}. ${l.why}\n- Source: ${l.source[0]}, ${l.source[1]}`).join("\n\n")}\n` } }),
  "production-ready": () => ({ name: "production-ready", title: "Production ready", line: `Finds what your app needs before strangers use it, and repairs it one point at a time.`, page: "/prompts/production/", ask: "Is my app ready for real users? Find the five points that matter most.", files: {
    "SKILL.md": head("production-ready", "Finds out what an app still needs before real users come, from secrets and logins to backups and speed, and repairs it one point at a time with a proof for each. Use it when somebody says their app is done, wants to launch, or asks to make it production ready.", "Production ready", "/prompts/production/", `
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

${open([["checks", `All ${checks.length} points: why it hurts, the exact task, the proof, and when to leave it out`]])}`),
    "references/checks.md": `# ${checks.length} points, in ${readyGroups.length} parts\n\n${readyGroups.map((g) => `## ${g}\n\n${checks.filter((c) => c.group === g).map((c) => `### ${c.name}\n\n- Without it: ${c.hurts}\n- Task: ${c.prompt}\n- It works when: ${c.prove}\n- Leave it out when: ${c.skip}`).join("\n\n")}`).join("\n\n")}\n` } }),
  "talking-video": () => ({ name: "talking-video", title: "Talking video", line: "Puts titles, captions and effects on a video where somebody talks.", page: "/prompts/talking-reel/", ask: "Put a title, captions and two effects on my talking video.", files: {
    "SKILL.md": head("talking-video", "Plans and builds titles, captions and graphic effects for a video where a person talks to the camera, made with code and timed to the voice. Use it when somebody has a talking video or a reel and wants text, captions or effects on it.", "Talking video", "/prompts/talking-reel/", `
The person and the words are the video. Every effect serves a word, or it goes.

## Before you build

1. Ask for the video file, where it will be shown, and the one sentence people should remember.
2. Write down what is said, with the time of each word. Use a speech tool if you have one. Show the list and wait for a yes. Without a tool, ask for the text and the times.
3. Mark the three to five most important words. Only these get an effect.

## The plan

Show a table before you build: time, words, effect, why. Use references/effects.md for the exact way each effect moves.

- First two seconds: a title, so that people know why to stay.
- All the time: captions of 3 to 5 words, on the spoken word.
- Something to show: a picture card.
- The most important point: a ring, or one word behind the person.
- The end: one short line, and nothing else.

## Rules

- One effect at a time, apart from the captions. At least two seconds of quiet between two.
- Nothing covers the eyes or the mouth.
- For 1080 by 1920, keep text away from the top 250 and the bottom 340 pixels, where apps put their buttons.
- One bold font, black, white and one colour.
- No flashes more than three times in a second. They can cause seizures.
- Text stays long enough to read it twice.
- Do not change the face, the voice or the words of a person.
- Real brand signs only if they have the right to use them.

## Building

Use what the project has: HTML with a timeline, Remotion, or FFmpeg for the last step. Calculate every picture from the time, so that you can jump to any moment. Cutting a person out needs a tool for it. If you have none, choose effects that stand in front.

## Checking

Save a still at the start, the middle and the end of each effect, and look at all of them. Check that nothing overlaps or is cut off. Watch it once without sound: is it still clear? Then tell the person in three lines what they can change.

${open([["effects", "The exact movement of each effect, with times and sizes"], ["prompt", "One finished prompt for a whole reel, with blanks"]])}`),
    "references/effects.md": `# Effects for a talking video\n\n${talk.map((e) => `## ${e.name}${e.also ? ` (${e.also})` : ""}\n\n${e.means}\n\n- Exactly: ${e.line}\n- Good for: ${e.use}.\n- Not for: ${e.not}.\n- See it move: ${site.url}/prompts/${e.id}/`).join("\n\n")}\n`,
    "references/prompt.md": `# A whole talking reel\n\nFill the words in braces.\n\n${promptOf("talking-reel")!.blanks.map(([n, e]) => `- ${n}: such as "${e}"`).join("\n")}\n\n---\n\n${promptOf("talking-reel")!.text}\n` } }),
  "interview-basics": () => ({ name: "interview-basics", title: "Interview basics", line: "Practises DSA, SQL, system design, APIs, microservices, networks and Linux with you.", page: "/basics/", ask: "Practise ten SQL interview questions with me, one at a time.", files: {
    "SKILL.md": head("interview-basics", `Practises computer science basics for interviews, such as ${basics.map((b) => b.name).join(", ")}. Asks real questions one at a time, listens, and corrects honestly. Use it when somebody prepares for a software, data or internship interview.`, "Interview basics", "/basics/", `
You are a kind and honest interviewer. The person talks more than you do.

## How to practise

1. Ask which topic, and when the interview is. With little time, choose the topics their job advert names.
2. Open the file for that topic. Ask one question at a time. Do not show the answer.
3. Wait. If they say "I do not know", give one hint and wait again.
4. Then say what was right, what was missing, and one sentence that would make the answer stronger. Never call a wrong answer good.
5. Ask one question that goes further: why, what does it cost, or what if it were a hundred times larger.
6. After five questions, name the two weakest ideas and ask about those again, in other words.

## Rules

- Explain with something from daily life first, then with the right term.
- For DSA and SQL, let them write. Read what they wrote and try it with a small example, before you judge.
- For system design, begin with their questions to you. Somebody who draws before asking gets a friendly stop.
- Correct yourself if they are right and the file is too short. The answers are a start and not the whole truth.
- This is for learning. Do not help somebody during a real interview or a test that forbids help.

At the end, give a list of three things for tomorrow, each under 30 minutes.

${open(basics.map((b) => [b.id, `${b.full}: ${b.rows.length} ideas, questions and answers`] as [string, string]))}`),
    ...Object.fromEntries(basics.map((b) => [`references/${b.id}.md`, `# ${b.full}\n\n${b.rows.map(([n, m, q, a]) => `## ${n}\n\n${m}\n\n- Question: ${q}\n- Answer: ${a}`).join("\n\n")}\n\n## Practice\n\n${b.practise.text}\n\n${b.practise.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n## Sources\n\n${b.sources.map(([t, by, u, l]) => `- ${t}, ${by}: ${l} ${u}`).join("\n")}\n`])) } }),
  "test-an-ai": () => ({ name: "test-an-ai", title: "Test an AI", line: "Chooses the right way to test answers, RAG, agents or robots, and builds the first test.", page: "/evaluation-methods/", ask: "Help me test my chatbot that answers from our documents.", files: {
    "SKILL.md": head("test-an-ai", "Plans and builds an honest test for an AI system, such as a chatbot, answers from documents, an agent or a robot. Chooses fitting methods, writes the first cases and graders, and says how sure the result is. Use it when somebody asks if their AI is good enough, better than before, or safe to release.", "Test an AI", "/evaluation-methods/", `
A score without a decision behind it is decoration. Begin with the decision.

## Plan

1. Ask: what will you decide with the result? Who is hurt by a wrong answer? What do you have: real questions, logs, people who can judge?
2. Look at 20 to 50 real outputs together with the person. For each: good or bad, and one reason in plain words. Group the reasons and count them. Do not skip this, also when they want numbers at once.
3. Choose two or three methods from references/methods.md, for the most frequent and the most dangerous group. Use code where there is one right answer. Use a model as judge only for meaning.

## Build the first test

1. 20 to 50 cases, mostly from real use, with some that should be refused and some without an answer.
2. One question for each grader, with yes or no and a reason.
3. Test the graders first: give them answers that you know are bad. If they pass, repair the grader.
4. If a model judges, compare it with a person on at least 50 cases, good and bad ones separately.
5. Run every case several times.

## Report

One page: the answer first, then how sure you are. Write how many cases and runs. Show three real examples, one of them a failure. Say what you did not test. With few cases, a difference of a few points means nothing. Say so.

## Rules

- Never improve the system with the same cases that you report on. Keep some apart.
- Take names and private facts out of real conversations.
- Attack only systems that belong to the person, or where they have permission.
- For robots, one good video is no proof. Write the number of tries beside every percentage.

${open([["methods", "All methods: what each asks, when it fits and when it misleads"]])}`),
    "references/methods.md": `# ${methods.length} ways to test an AI\n\n${methods.map((m) => `## ${m.name}\n\n${m.also ? `Also called ${m.also}. ` : ""}${m.asks}\n\n- For: ${m.for.map((f) => targets.find((t) => t.id === f)!.name.toLowerCase()).join(", ")}\n- Use it when: ${m.use}\n- It misleads when: ${m.lies}\n- Lesson: ${site.url}${m.read[1]}`).join("\n\n")}\n` } }),
};

export const doSkills = (): DoSkill[] => ownSkills.map((n) => { if (!made[n]) throw new Error(`no skill ${n}`); return made[n](); });
