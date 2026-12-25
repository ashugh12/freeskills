import type { Track } from "../types";

const c = "2026-12-26";
const github = { title: "Contributing to open source", by: "GitHub Docs", url: "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-open-source", checked: c };
const inspect = { title: "How Inspect accepts contributions", by: "UK AI Security Institute, GitHub", url: "https://github.com/UKGovernmentBEIS/inspect_ai/blob/main/CONTRIBUTING.md", checked: c };
const trl = { title: "TRL's AI usage policy", by: "Hugging Face, GitHub", url: "https://github.com/huggingface/trl/blob/main/CONTRIBUTING.md", checked: c };
const harbor = { title: "How Harbor wants you to write", by: "Harbor framework, GitHub", url: "https://github.com/harbor-framework/harbor/blob/main/CONTRIBUTING.md", checked: c };
const study = { title: "AI policy, disclosure and human in the loop", by: "arXiv, 2026", url: "https://arxiv.org/html/2605.16706v2", checked: c };

export const openSource: Track = {
  slug: "open-source",
  title: "Open source contributor",
  short: "Open source",
  job: "Read big codebases, fix real problems and get your work merged.",
  needs: "You need basic Git and one programming language. Python helps with the samples.",
  basics: [],
  keys: [
    { term: "Repository", def: "A project's code and its full history." },
    { term: "Maintainer", def: "A person who looks after the project, often unpaid." },
    { term: "Issue", def: "A reported problem or idea. Good work usually starts here." },
    { term: "Fork", def: "Your own copy of someone else's repository." },
    { term: "Branch", def: "A separate line of work. Use a new one for every change." },
    { term: "Pull request (PR)", def: "A request to add your change to the project." },
    { term: "Diff", def: "The exact lines that you added and removed." },
    { term: "CI", def: "Checks that run by themselves on every pull request." },
    { term: "Review", def: "A maintainer's comments on your change." },
    { term: "Entry point", def: "The place where a program starts. The best place to begin reading." },
    { term: "Reproduce", def: "Make the problem happen on your own computer." },
    { term: "Merge", def: "Your change becomes part of the project." },
  ],
  lessons: [
    {
      slug: "reading-a-codebase",
      title: "Read a long codebase",
      gist: "Do not read it like a book. Follow one action from start to finish.",
      outcome: "Find your way around thousands of lines in one hour.",
      lesson: [
        { title: "Use it first", text: "Install it and do one thing with it. **You cannot understand code whose purpose you have not seen.**" },
        { title: "Draw five boxes", text: "Look only at the folders and the README. Write what each main folder does in five words. **Guess, and correct it later.**" },
        { title: "Follow one action", text: "Pick one click or command. Find where it starts, then go from function to function until you see the result. **Write down each file as you pass it.** That list is your map." },
        { title: "Let tests explain", text: "Tests show how the code is meant to be used, with small examples. **Change one line and see which test fails.** It tells you what that line was for." },
      ],
      mistake: "Asking an AI to 'explain this repo' and stopping there. Ask it where something happens, then open the file and check.",
      read: [{ ...github, why: "The official steps from finding a project to opening a pull request." }],
      build: { task: "Practise on FreeSkills, the code behind this site. Follow what happens when a learner presses 'Mark as finished'.", done: ["You listed every file on the path, in order", "You changed one line and saw the effect", "You checked your map against our guide"] },
      quiz: [
        { q: "Where should you start in a big codebase?", options: ["The first file in the list", "One action you can follow from start to finish", "The largest file"], answer: 1, why: "A single path teaches you how the parts connect." },
        { q: "An AI says that a function is in a certain file. What do you do?", options: ["Open the file and check", "Trust it", "Ask a second AI"], answer: 0, why: "It is quick to check, and AI tools do invent file names." },
      ],
    },
    {
      slug: "choosing-work",
      title: "Choose work that gets merged",
      gist: "Read the rules, then pick a small problem that a real person has.",
      outcome: "Avoid the common reasons why pull requests are closed.",
      lesson: [
        { title: "Pick a project you use", text: "You will notice real problems, and you will care about the answer. **One project for three months beats twenty projects for a day.**" },
        { title: "Check that it is alive", text: "Look for changes merged in the last month and maintainers who reply. **If nobody has answered since spring, choose another.**" },
        { title: "Read the rules on AI", text: "They differ. In a study of 1,000 popular projects, 118 had an AI policy, and about half of those ask you to say when you used it. **Some will not review AI-written work from newcomers.**" },
        { title: "Ask before you build", text: "Comment on the issue: what you plan to do, in two sentences. **Some projects only accept work on issues they have approved**, and close everything else." },
      ],
      mistake: "Sending typo fixes to many projects to fill your profile. Maintainers see it, and it teaches you nothing.",
      read: [{ ...inspect, why: "A very clear example. It explains which problems it accepts and why." }, { ...study, why: "What 118 projects ask of people who use AI." }],
      build: { task: "Choose one project and one issue, and comment on it.", done: ["You wrote down its rules on AI, claiming work and tests", "You made the problem happen on your computer", "Your comment is under 60 words"] },
      quiz: [
        { q: "What should you do before writing any code?", options: ["Rename some variables to learn the style", "Open a draft PR to reserve the work", "Read the contributing rules and ask on the issue"], answer: 2, why: "It takes ten minutes and can save you days." },
        { q: "The rules say PRs without an approved issue are closed. You found a bug. What now?", options: ["Open an issue that shows how a user meets the bug", "Open the PR anyway", "Give up"], answer: 0, why: "Show the problem first. The fix comes after they agree." },
      ],
    },
    {
      slug: "ai-pr-loop",
      title: "The AI workflow for pull requests",
      gist: "AI does the searching and typing. You do the deciding and checking.",
      outcome: "Repeat the same seven steps for every pull request.",
      lesson: [
        { title: "Save it once, use it always", text: "Put the workflow below in a file and give it to your AI tool at the start of every task. **A saved process beats a clever prompt**, because you improve it after each PR." },
        { title: "Understand before you fix", text: "Ask for the path to the bug first, and forbid a fix. **If you let AI jump to code, you get a change that nobody understands**, including you." },
        { title: "Test first, smallest change next", text: "Get a test that fails, then the smallest change that makes it pass. **Refuse every extra improvement**, however nice it looks." },
        { title: "Review with fresh eyes", text: "Start a new chat, show only the diff and ask what could break. Then explain each line yourself. **If you cannot defend a line, do not send it.**" },
      ],
      template: "templates/pr-workflow.md",
      terminal: `# One branch for one problem
git checkout main && git pull upstream main
git checkout -b fix-empty-average

# Work through the steps, then look at every changed line
git diff

# Send it
git commit -m "Return 0 for the average of an empty list"
git push -u origin fix-empty-average`,
      mistake: "Automating the last step. Never let a tool open pull requests by itself. One bad flood can get you blocked.",
      read: [{ ...trl, why: "Encourages AI, but will not review fully AI-generated PRs from first-time contributors." }],
      build: { task: "Use the workflow on one real issue, from step 1 to step 7.", done: ["You stopped at every CHECK", "The change is under 200 lines and has a test", "You improved one line of the workflow file afterwards"] },
      quiz: [
        { q: "The AI also tidied three other files. What do you do?", options: ["Keep it, it is better code", "Remove it from this pull request", "Mention it in the title"], answer: 1, why: "Every extra line is more work for the reviewer and one more reason to say no." },
        { q: "You cannot explain why one line is needed. What next?", options: ["Send it and see", "Add a comment that says AI wrote it", "Go back and understand it, or remove it"], answer: 2, why: "The reviewer will ask, and you need an answer." },
      ],
    },
    {
      slug: "clear-messages",
      title: "Write messages people answer",
      gist: "What was broken, what you changed, how you tested it. Then stop.",
      outcome: "Write a pull request message that takes 20 seconds to read.",
      lesson: [
        { title: "The title says the result", text: "'Fix bug' says nothing. **'Return 0 for the average of an empty list'** tells the maintainer everything before they open it." },
        { title: "Three lines are enough", text: "What was broken, what changed, how you tested it. **Add the issue number and stop.** Long AI text is a warning sign to many maintainers." },
        { title: "You write the first and last draft", text: "That is the rule at Harbor. AI can shorten and check it in between. **Say which tools you used**, in one plain sentence." },
        { title: "Answer reviews quickly", text: "Reply to each comment with what you did: 'Done', or 'I kept it because …'. **Fix the same pull request, do not open a new one.** If it goes quiet, ask once after a week." },
      ],
      mistake: "Taking 'no' personally. The project may not want the change, and that is not a judgement on you.",
      read: [{ ...harbor, why: "Read the part on communication. It is short and direct." }],
      build: { task: "Open your pull request and see it through.", done: ["The message is under 120 words and passes the sample check", "You answered every review comment within two days", "It is merged, or you know exactly why not"] },
      quiz: [
        { q: "Which title is best?", options: ["Improve stats.py", "Comprehensive robust fix for averages", "Return 0 for the average of an empty list"], answer: 2, why: "It says what will be true after the merge." },
        { q: "A reviewer asks for a change. What do you do?", options: ["Close it and open a new pull request", "Update the same pull request and reply", "Wait for a second opinion"], answer: 1, why: "It keeps the whole discussion in one place." },
      ],
    },
  ],
  opportunity: {
    labels: { titles: "Paid programmes", asks: "What they look for", waysIn: "Other ways it pays", example: "Next date" },
    titles: ["Google Summer of Code, 18 or older", "Outreachy, $7,000 for three months, for people under-represented in tech", "GitHub Sponsors, which supports India"],
    asks: ["Merged work in the project before you apply", "Clear writing and quick replies", "Staying with one project"],
    waysIn: ["Clients find you through your work", "Maintainers recommend people they trust", "Bounties exist, but do not plan your rent around them"],
    example: { title: "Google Summer of Code 2027", by: "Google", url: "https://developers.google.com/open-source/gsoc/resources/downloads/GSoC2027Flyer.pdf", checked: c, note: "Contributors apply from 15 to 30 March 2027. Start helping your chosen project now, not in March." },
  },
  project: {
    task: "Become a familiar name in one project.",
    done: ["Three merged pull requests in the same project", "One helpful review or answer for somebody else", "A one-page note on how the codebase works, shared with the project", "Your own improved workflow file"],
  },
};
