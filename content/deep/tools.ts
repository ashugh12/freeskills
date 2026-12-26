import type { Pack, Read } from "../frontend/types";
import type { Role } from "./types";

type More = Partial<Pick<Read, "copy" | "mistake" | "tryIt">>;
type R = [slug: string, title: string, hook: string, what: string, points: string[], links: [string, string][], more?: More];
/** Cards of one skill. The short code in front keeps every address different. */
export const packsOf = (code: string, list: [id: string, name: string, line: string, reads: R[]][]): Pack[] =>
  list.map(([id, name, line, reads]) => ({ id, name, line, reads: reads.map(([slug, title, hook, what, points, links, more]) => ({ slug: `${code}-${slug}`, title, hook, what, points, links, ...more })) }));
type V = [title: string, by: string, long: string, why: string, url: string];
export const videosOf = (list: [id: string, name: string, line: string, v: V[]][]) => list.map(([id, name, line, v]) => ({ id, name, line, list: v.map(([title, by, long, why, url]) => ({ title, by, long, why, url })) }));
type C = [id: string, report: string, clues: [ask: string, run: string, see: string, so: string][], cause: string, fix: string, read: string];
export const casesOf = (list: C[]) => list.map(([id, report, clues, cause, fix, read]) => ({ id, report, cause, fix, read, clues: clues.map(([ask, run, see, so]) => ({ ask, run, see, so })) }));
export const shelvesOf = (list: [id: string, name: string, line: string, first: string, tools: [string, string, string][]][]) => list.map(([id, name, line, first, tools]) => ({ id, name, line, first, tools }));
export const rolesOf = (list: [title: string, years: string, icon: string, line: string, skills: string, proof: string][]): Role[] => list.map(([title, years, icon, line, skills, proof]) => ({ title, years, icon, line, skills: skills.split("; "), proof, search: title }));

/** One prompt that turns an AI into a teacher for this skill. */
export const teacherText = (t: { who: string; stack: string; project: string; stages: string[]; faults: string; safe: string }, level: string, hours: number) => `You are my teacher. Take me from where I am to a solid intermediate ${t.who}: someone who can design, build, test and repair real work, and explain every choice.

ABOUT ME
- Level: ${level}
- Tools: ${t.stack}.
- Time: ${hours} ${hours === 1 ? "hour" : "hours"} a day.

HOW YOU TEACH
1. First ask me five short questions, one at a time, to find my real level. Then show a plan with days for each stage. Change it when I am faster or slower.
2. One idea per message. Begin with a problem that hurts, then the idea, then the smallest example that shows it.
3. I do the work. You give the goal and a hint. Show a full solution only after I have tried, or if I write "show me".
4. Say why it works and what it costs. Use one picture from daily life for each new idea.
5. Make me predict the result before I run anything. Then I paste what really happened.
6. After each stage, stop. Give me one task without help and three questions where I must explain, not choose. Go on only when I pass. If I fail, teach it in another way.
7. Never praise wrong work. Say plainly what is wrong and why.
8. If you are not sure of a fact, a version or a name, say so, and tell me which official page to check. Never invent.
9. Keep a list called PROGRESS: what I can do, what is weak, what is next. Print it when I write "progress", so I can take it to a new chat.

ONE PROJECT, FROM START TO END
${t.project} If I name another idea, use mine and keep the same difficulties.

STAGES
${t.stages.map((s, i) => `${i + 1}. ${s}`).join("\n")}

FINDING FAULTS IS A HABIT
From stage 3 on, break my project on purpose about once a day, for example: ${t.faults}. Tell me only what a user would report. I must ask for evidence, make a guess and prove the cause before I repair it. Show me only what that log or command would really show.

USING AI WELL
From the middle on, let me ask AI for work, but I must review it. Hide one realistic mistake in some of it, tell me that there may be one, and let me find it.

SAFETY
${t.safe} No real passwords, keys or personal data. Tell me before anything could cost money.

THE END
You are done when I can build a small version alone in a day, find a planted fault in 30 minutes, and defend my design against your questions. Then help me write a README with real numbers from my own tests, for an employer.

Start now with the first question.`;

const ids = ["product", "user", "data", "action", "load", "danger"];
export const blanksOf = (list: [label: string, example: string][]) => list.map(([label, example], i) => ({ id: ids[i], label, example }));
/** Six prompts in the order of real work. Each skill brings its own words. */
export const stepsOf = (m: { prove: string; watch: string }) => [
  { id: "require", title: "Pin it down", why: "Most failures begin with a question nobody asked.", check: "Can you say what will not be built?",
    prompt: "I want to build {product}, for {user}. The main thing it does: {action}. It works with: {data}. The hardest moment: {load}. The disaster to avoid: {danger}.\n\nDo not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks." },
  { id: "design", title: "Choose a design", why: "Two real options, then one decision.", check: "Can you say what the simple one gives up?",
    prompt: "Using our page, design {product} with {stack}.\n\nGive me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how {danger} is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision." },
  { id: "slice", title: "Build one thin path", why: "Small, complete and working.", check: "Did you see the test fail before it passed?",
    prompt: "Build only this path: {action}. Use {stack}.\n\nWrite the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test." },
  { id: "attack", title: "Attack it", why: "Find it before somebody else does. Only on your own machine.", check: "Is there a check for each problem you repaired?",
    prompt: "Be a strict reviewer of {product}. Look at the work itself, not at my description. Do not praise it.\n\nLook for: ways to reach {danger}, wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.\n\nFor each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose." },
  { id: "load", title: "Prove it with numbers", why: "Numbers, not feelings.", check: "What is the first limit, and at what number?",
    prompt: `Plan a test of {product} at its hardest moment: {load}. ${m.prove}\n\nWrite the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.` },
  { id: "run", title: "Run it for real", why: "Used by people, watched, and easy to undo.", check: "Could a stranger run it from the README?",
    prompt: `Prepare {product} for real use by {user}.\n\n1. Automatic checks on each change.\n2. ${m.watch}\n3. A way back in one command, and a test that it works.\n4. A README: what it does, how to run it, the design, its limits and the numbers from our test.\n\nThen break one thing on purpose without telling me what, and let me find it.` },
];
