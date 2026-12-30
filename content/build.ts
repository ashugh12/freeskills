/** Three things to build, each one from the first hour to something other people can see. */
export type Part = {
  /** Used for the ticks in the browser, so it never changes. */
  id: string;
  title: string;
  time: string;
  text: string;
  points?: string[];
  copy?: { label: string; text: string };
  /** What it looks like when it is done. Always an invented example. */
  example?: { label: string; rows: [name: string, text: string][] };
};
export type Build = {
  id: string; name: string; short: string; line: string; icon: string;
  makes: string; time: string; needs: string;
  finished: { title: string; note: string; rows: [name: string, text: string][] };
  accept: string[];
  parts: Part[];
  next: { href: string; name: string; line: string }[];
};

export const builds: Build[] = [
  {
    id: "first-ai-helper", name: "Build your first AI helper", short: "A small helper that does one job from your week", icon: "advice",
    line: "Write one good instruction, test it on five real examples, and keep it for next week. No code, and no paid account.",
    makes: "One saved instruction that does a small job the same way every time", time: "About one hour", needs: "Any free AI chat, and one task you do every week",
    finished: {
      title: "A finished one: the notes helper", note: "An invented example. Yours can do any small job.",
      rows: [
        ["You paste", "ph went up when we added 5ml NaOH?? sara says 0.1M. temp 24ish. repeat 3 times next week, ask lab for new probe"],
        ["It answers", "What happened: pH rose after 5 ml of NaOH. To do: repeat three times next week, ask the lab for a new probe. Please check: is the NaOH 0.1 M (only Sara said so)? What was the exact temperature?"],
        ["Why it is good", "It is short, it adds nothing, and it asks about the two things that were not sure."],
      ],
    },
    accept: ["It gives a useful answer on four of your five examples", "It never adds a fact that you did not give it", "It says what it is not sure about", "Somebody else can use it without asking you how"],
    parts: [
      { id: "build/helper/job", title: "Choose one small job", time: "5 minutes", text: "Pick something you do every week that has the same shape each time.", points: ["Turn messy notes into a clean list", "Explain a page of a textbook in plain words, with one question at the end", "Check that an email answers everything it was asked"], copy: { label: "Write this down first", text: "Every week I have to {the job}.\nI start with {what I have}.\nI want to end with {what I need}.\nIt is wrong if {the mistake I hate}." } },
      { id: "build/helper/write", title: "Write the instruction", time: "15 minutes", text: "Fill in the marked words and paste it into a new chat. Then paste your first real example below it.", copy: { label: "Your helper", text: "You help me with one job: {the job}.\n\nI will paste {what I have}.\nGive me back {what I need}, in this order:\n1. {first part}\n2. {second part}\n3. Please check: anything that is missing or not clear\n\nRules:\n- Use only what I pasted. Do not add facts.\n- If something is not clear, ask. Do not guess.\n- Keep it under {number} words." } },
      { id: "build/helper/test", title: "Try it on five examples", time: "20 minutes", text: "Three normal ones, a very short one and a messy one. Before each try, write down what a good answer must contain. That is a test, and it is what professionals do too.", example: { label: "Your test table could look like this", rows: [["Normal notes", "Must have both tasks. Got both. Pass"], ["Two words only", "Must ask me for more. It invented a task. Fail"], ["Half in Hindi", "Must keep the names. Kept them. Pass"]] } },
      { id: "build/helper/fix", title: "Fix what failed", time: "10 minutes", text: "Change one line of the instruction, then run all five again. If you change three lines at once, you will not know which one helped." },
      { id: "build/helper/keep", title: "Keep it and give it away", time: "10 minutes", text: "Save the instruction where you will find it: in a project of your AI app, or in a note on your phone. Then send it to one person who does the same job.", points: ["Leave out names, marks, health details and anything that is not yours to share", "Ask them where they got stuck, not if they like it"] },
    ],
    next: [
      { href: "/roles/everyday-ai/", name: "Use AI every day", line: "Six short lessons that go on from here" },
      { href: "/ai-skills/", name: "Skills for your AI", line: "See how other people write theirs" },
      { href: "/roles/agent-harness-engineer/", name: "Build an AI agent", line: "The same idea in code, for people who write Python" },
    ],
  },
  {
    id: "internship-portfolio", name: "Create an internship portfolio", short: "One small project and one page that explains it", icon: "certificate",
    line: "One finished project with a clear page beats ten that nobody can open. Six steps, about an hour each. The project itself takes two or three sittings.",
    makes: "A public page with one project that works, and what you learned from it", time: "Six steps, one or two a week", needs: "A free GitHub account, or any page you can share as a link",
    finished: {
      title: "A finished one: Bus or walk?", note: "An invented example, to show the size and the tone.",
      rows: [
        ["What it does", "Type your stop. It says if walking to college is faster than waiting for the bus."],
        ["Who it is for", "Students at one college with six bus stops."],
        ["Proof", "Tried it on 20 real mornings. It was right on 17. The three wrong ones were rainy days."],
        ["What I would do next", "Add rain. I left it out because the weather data was not free."],
      ],
    },
    accept: ["The link opens on a phone, without an account", "A stranger can say what it does after ten seconds", "The page has one honest number and one thing that does not work yet", "You can explain every part of it without notes"],
    parts: [
      { id: "build/portfolio/first", title: "Write the page for something you already made", time: "45 minutes", text: "Start here, before you build anything new. Take a class project, a report, a spreadsheet or a lesson plan. Writing the page shows you what is missing.", copy: { label: "The page, four parts", text: "# {Name}\n\n**What it does:** {one sentence, no difficult words}\n**Who it is for:** {one kind of person}\n**Proof:** {a number, a test or a picture}\n**What I would do next:** {one thing that does not work yet}\n\nHow to open it: {link or steps}\nWhat I did myself, and where AI helped: {two sentences}" } },
      { id: "build/portfolio/read", title: "Read three adverts for the job you want", time: "30 minutes", text: "Open three internships and underline the words that all three use. Those are the skills your project must show.", points: ["Write down three skills, no more", "If an advert asks for years of experience, take another one"] },
      { id: "build/portfolio/pick", title: "Choose a small problem of a real person", time: "1 hour", text: "Ask two people what annoys them every week. Pick the one you can solve in two sittings.", points: ["For code: a page, a script or a small tool", "For law: a one-page guide to a form that people get wrong", "For medicine: a leaflet in plain words, checked against two official sources", "For business: a sheet that answers one question of a small shop", "For teaching and languages: one lesson, tried with three people"] },
      { id: "build/portfolio/make", title: "Make the smallest version that works", time: "Two or three sittings", text: "One feature, finished. AI may help you to build it, as long as you can explain each part.", points: ["Never publish private data, and never copy a client's or a patient's words", "Write down what you left out"] },
      { id: "build/portfolio/test", title: "Test it with three people", time: "1 hour", text: "Stay quiet and watch. Count how many of them get to the end. That number goes on your page." },
      { id: "build/portfolio/show", title: "Publish it and send it", time: "1 hour", text: "Put the page online and send it with your next three applications. A short message about their work is better than a long one about you.", copy: { label: "A message to send", text: "Hello {name},\n\nI saw your {role} internship. You ask for {skill}, so here is something small I made with it: {link}.\n\nIt {what it does in one sentence}. {One honest number}.\n\nMay I ask what you would change in it?\n\n{Your name}" } },
    ],
    next: [
      { href: "/jobs/internships/", name: "Find internships", line: "Real openings on company job boards" },
      { href: "/roles/open-source/", name: "Contribute to open source", line: "A merged pull request is proof that somebody else checked" },
      { href: "/github/", name: "Find a repo", line: "Ten projects to learn from, for any topic" },
    ],
  },
  {
    id: "first-customer", name: "Find your first customer", short: "Six steps from an idea to somebody who pays", icon: "business",
    line: "Test an idea with real people before you build it. Most of this happens away from the screen.",
    makes: "Notes from five real talks, one small thing they need, and one payment", time: "Six weeks, about three hours a week", needs: "Five people you can reach, and the courage to ask",
    finished: {
      title: "What good notes look like", note: "An invented example of one talk.",
      rows: [
        ["Who", "Meera, runs a coaching class with 60 students"],
        ["Her words", "\"Every Sunday I write 60 messages to parents. It takes the whole evening.\""],
        ["What she tried", "A group message. Parents replied with private questions in the group."],
        ["What it costs", "Four hours a week. She once paid a student 500 rupees to do it."],
        ["What I learned", "She already paid for this once. That is worth more than \"nice idea\"."],
      ],
    },
    accept: ["You talked to five people of the same kind", "Three of them named the same problem, in their own words", "You said a price out loud before you built", "One person paid, even if it was small"],
    parts: [
      { id: "earn/person", title: "Pick a person", time: "30 minutes", text: "Choose people you can already reach, with a problem you can see. Write five names now.", points: ["A shop, clinic, coach or teacher you know", "Someone who can decide and pay without asking others", "One kind of customer, not everybody"], copy: { label: "Send this to the first one today", text: "Hello {name}, I am trying to understand how {kind of business} spend their week. I am not selling anything.\n\nCould I ask you five questions, for fifteen minutes, on {day}? I will bring the tea." } },
      { id: "earn/ask", title: "Ask five of them", time: "About one hour each", text: "Ask about their week, not about your idea. People are kind, so they will praise any idea. Their past does not lie.", copy: { label: "Five questions", text: "1. What took too long last week?\n2. How did you do it? Show me, if you can.\n3. What have you tried to make it easier?\n4. What did that cost you, in time or money?\n5. Who else has this problem?" } },
      { id: "earn/small", title: "Build the smallest useful thing", time: "One week", text: "One job, done well.", points: ["Do part of it by hand if that is faster", "Use AI to build, and test it yourself", "Show it to one person on day three"] },
      { id: "earn/charge", title: "Ask for money", time: "One talk", text: "A small payment teaches you more than a hundred compliments.", points: ["Name a price before you start the work", "Skip the free trial and offer a refund instead", "Write down what is included"] },
      { id: "earn/improve", title: "Watch them use it", time: "One hour", text: "Fix what stops them, not what bores you.", points: ["Sit beside them once and stay quiet", "Fix the first thing that confuses them", "Ask who else has the same problem"] },
      { id: "earn/repeat", title: "Find four more", time: "Two weeks", text: "Five paying customers with the same problem is a real business.", points: ["Ask your first customer to introduce you", "Send short messages with one small request", "Follow up twice, politely"] },
    ],
    next: [
      { href: "/earn/#ways", name: "Six ways to earn", line: "What you build, how you are paid and what is hard" },
      { href: "/build/first-ai-helper/", name: "Build a small AI helper", line: "It may already solve your customer's problem" },
      { href: "/tech/frontend/", name: "Make a page for it", line: "Learn enough frontend to show your offer" },
    ],
  },
];
