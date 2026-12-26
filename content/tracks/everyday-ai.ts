import type { Track } from "../types";

const c = "2026-12-26";
const google = { title: "How to write effective prompts", by: "Google Workspace", url: "https://workspace.google.com/resources/ai/writing-effective-prompts/", checked: c };
const start = { title: "Getting started with ChatGPT", by: "OpenAI Academy", url: "https://openai.com/academy/getting-started/", checked: c };
const mit = { title: "ChatGPT and writing tasks: a study of 453 professionals", by: "MIT News", url: "https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714", checked: c };
const files = { title: "Using files", by: "OpenAI Academy", url: "https://openai.com/academy/working-with-files/", checked: c };
const reviewers = { title: "Gemini Apps Privacy Hub", by: "Google", url: "https://support.google.com/gemini/answer/13594961?hl=en", checked: c };
const controls = { title: "Data controls in ChatGPT", by: "OpenAI Help Centre", url: "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt" };
const search = { title: "Search and deep research", by: "OpenAI Academy", url: "https://openai.com/academy/search-and-deep-research/", checked: c };
const guess = { title: "Why language models hallucinate", by: "OpenAI", url: "https://openai.com/index/why-language-models-hallucinate/", checked: c };
const projects = { title: "Projects", by: "OpenAI Academy", url: "https://openai.com/academy/projects/", checked: c };

export const everyday: Track = {
  slug: "everyday-ai",
  title: "Use AI every day",
  short: "Everyday AI",
  job: "Finish real work faster with ChatGPT, Claude or Gemini. No coding.",
  needs: "You need a free account with one AI tool. Any of them works, and the skill is the same in all three.",
  basics: [],
  keys: [
    { term: "Prompt", def: "What you type to the AI." },
    { term: "Context", def: "The background it needs: who, why and what has happened so far." },
    { term: "Format", def: "The shape you want back, such as a table, three points or 100 words." },
    { term: "Example", def: "A sample of what good looks like. Often better than a long explanation." },
    { term: "Follow-up", def: "Your next message in the same chat. This is where most of the quality comes from." },
    { term: "Draft", def: "What AI gives you. You finish it." },
    { term: "Hallucination", def: "A confident answer that is false." },
    { term: "Source", def: "The original page or document. Open it before you trust the answer." },
    { term: "Upload", def: "Giving the AI a file, a photo or pasted text to work from." },
    { term: "Private data", def: "Names, ID numbers, health or money details. Keep them out." },
    { term: "Temporary chat", def: "A chat that is not kept in your history. Look for it in your tool." },
    { term: "Project", def: "A saved space with your files and instructions, ready for next time." },
  ],
  lessons: [
    {
      slug: "ask-well",
      title: "Ask for exactly what you need",
      gist: "Say what you want, why, and what the answer should look like.",
      outcome: "Turn a messy week into a clear plan in ten minutes.",
      lesson: [
        { title: "Start with the job", text: "Begin with one verb: plan, rewrite, compare, explain. **One clear job beats five wishes** in the same message." },
        { title: "Give the background", text: "AI knows nothing about your week. Tell it who is involved, what matters and what cannot move. **Write as you would to a helpful new colleague.**" },
        { title: "Describe the answer", text: "Ask for a table, five points or one page. **If you do not choose the shape, you get a long essay.**" },
        { title: "Then talk back", text: "'Shorter.' 'Move Thursday.' 'Why this order?' **The second and third messages do most of the work.**" },
      ],
      prompt: {
        intro: "Plan your real week. Replace the examples with your own.",
        template: "Plan my week.\n\nWhat I must finish: {must}\nWhat cannot move: {fixed}\nTime I have each day: {time}\n\nGive me a table with one row per day. Put the hardest work where I have the most time, and leave one free evening. If the plan does not fit, tell me what to drop. Do not squeeze it in.",
        fields: [
          { id: "must", label: "What must you finish?", value: "the sales report, two client calls and my application form" },
          { id: "fixed", label: "What cannot move?", value: "team meeting on Tuesday at 11, family dinner on Friday" },
          { id: "time", label: "How much time do you have?", value: "2 hours on weekdays, 4 hours on Saturday" },
        ],
        then: ["This is too full. Remove the least important thing and explain why.", "Turn it into a checklist that I can paste into my notes."],
      },
      mistake: "Typing three words, getting a dull answer and deciding that AI is useless. Give it the background first.",
      read: [{ ...start, why: "What ChatGPT is and how to begin, from the company that makes it." }, { ...google, why: "One page of tips. They work in any AI tool, not only Gemini." }],
      build: { task: "Follow your plan for two days, then tell the AI what went wrong and ask for a new one.", done: ["The plan uses your real tasks", "You sent at least two follow-ups", "The second plan is better than the first"] },
      quiz: [
        { q: "Which request will get the best answer?", options: ["Help me with my week", "Plan my week. Here are my tasks, my fixed times and the table I want", "You are the best planner in the world. Plan"], answer: 1, why: "It has the job, the background and the format." },
        { q: "The first answer is only half right. What do you do?", options: ["Open a new chat and try again", "Give up and do it by hand", "Say exactly what to change"], answer: 2, why: "The chat already has your background, so one short correction is enough." },
      ],
    },
    {
      slug: "messages",
      title: "Write messages that sound like you",
      gist: "Give it the facts and one of your old messages. Then edit the last 20% yourself.",
      outcome: "Send one message today that you have been putting off.",
      lesson: [
        { title: "Decide the point first", text: "What should the reader do after reading? **If you cannot say it in one line, AI cannot either.**" },
        { title: "Show it your voice", text: "Paste a message that you wrote before and are happy with. **One real example works better than 'make it friendly'.**" },
        { title: "Ask for shorter", text: "AI likes to add greetings, praise and long endings. **Ask for half the length**, then cut one more line yourself." },
        { title: "Own every promise", text: "AI may add a date, a discount or an apology that you never agreed to. **It goes out under your name**, so read every line before you send it." },
      ],
      prompt: {
        intro: "Choose a message that you have been avoiding.",
        template: "Write a short message to {who}.\n\nWhat I want them to do: {goal}\nFacts to include: {facts}\nTone: {tone}\n\nUnder 90 words. Plain sentences. Do not add facts, dates or promises that I did not give you.\n\nHere is a message I wrote before, so you can match how I sound:\n{sample}",
        fields: [
          { id: "who", label: "Who is it for?", value: "a client who has not paid an invoice" },
          { id: "goal", label: "What should they do?", value: "pay this week, or tell me the exact date" },
          { id: "facts", label: "Which facts matter?", value: "invoice 114, due 12 days ago, one reminder already sent" },
          { id: "tone", label: "What tone?", value: "polite and firm" },
          { id: "sample", label: "Paste an old message of yours", value: "Hi Meera, sharing the final files. Tell me if anything looks off and I'll fix it today." },
        ],
        then: ["Too formal. Write it the way I would say it on the phone.", "Give me two versions: one softer, one firmer."],
      },
      mistake: "Sending the first draft. People notice AI writing, and it can feel like you did not care.",
      read: [{ ...mit, why: "With ChatGPT, people finished short writing tasks about 40% faster and scored 18% higher. The researchers expect less in real work, because you must also check facts." }],
      build: { task: "Write and send one real message.", done: ["It says what you want in the first two lines", "You changed at least one sentence yourself", "You checked every name, number and date"] },
      quiz: [
        { q: "What makes a draft sound like you?", options: ["Asking for a professional tone", "Pasting a message that you wrote before", "Using a more expensive AI"], answer: 1, why: "It copies your sentence length and your words." },
        { q: "The draft says 'We will refund you within 24 hours'. You never said that. What do you do?", options: ["Remove it", "Keep it, it sounds kind", "Send it and hope"], answer: 0, why: "It is a promise that you would have to keep." },
      ],
    },
    {
      slug: "documents",
      title: "Understand long documents",
      gist: "Ask questions, and make it show you the line where it found each answer.",
      outcome: "Find what matters in a long notice, contract or report.",
      lesson: [
        { title: "Remove private details", text: "Delete names, ID numbers, account numbers and health details before you paste or upload. **Google says that people may read some Gemini chats**, and asks you to leave confidential information out." },
        { title: "Check two settings", text: "Look in the privacy settings for a switch about improving or training the model, and see if there is a temporary chat. **At work, ask which tool you are allowed to use** before you upload anything." },
        { title: "Ask, do not only summarise", text: "A summary leaves things out, sometimes the part that costs you money. **Ask what you must do, by when, and what happens if you do not.**" },
        { title: "Demand the exact line", text: "Ask for the sentence behind each answer. **If it cannot quote the line, treat the answer as unknown**, and look for yourself." },
      ],
      prompt: {
        intro: "Practise on this invented notice first. We know the right answers.",
        template: "Read the text at the end and answer these questions:\n{questions}\n\nFor each answer, copy the exact sentence you used. If the text does not say, write 'Not in the text'. Do not guess.\n\nTEXT:\n{text}",
        fields: [
          { id: "questions", label: "Your questions", value: "1. What is the last day to renew without a late fee?\n2. How do I get the full deposit back?\n3. What is the monthly rent?" },
          { id: "text", label: "The document, without private details", value: "Room renewal, Green View Hostel. Current residents may renew from 1 March. The form and a deposit of 5,000 are due by 15 March. Residents who renew after that date pay a late fee of 500. The deposit is returned within 30 days of leaving, if the room is cleared and two months' notice was given in writing. Without notice, one month's rent is kept from the deposit." },
        ],
        then: ["What in this text could cost me money? Quote each line.", "Explain the deposit rule to a 12-year-old."],
        check: "1. 15 March. 2. Clear the room and give two months' notice in writing. 3. Not in the text. Question 3 is a trap: if the AI gave you a rent, it made it up.",
      },
      mistake: "Using the summary to sign something. For contracts, health and tax, use AI to prepare your questions, then ask a qualified person.",
      read: [{ ...files, why: "Which files you can upload, and how to ask for tables or a new file." }, { ...reviewers, why: "What Google keeps, who may read it and how to change it. Every AI company has a page like this." }, { ...controls, why: "Where to find the training switch in ChatGPT." }],
      build: { task: "Do the same with a real document that you have been avoiding.", done: ["You removed the private details first", "Every answer has a quote", "You found the quotes in the original"] },
      quiz: [
        { q: "What should you remove before you upload a payslip?", options: ["Nothing, chats are secret", "The company logo", "Your name, ID and account numbers"], answer: 2, why: "The AI does not need them to explain the payslip." },
        { q: "The AI answers, but cannot quote a line for it. What does that tell you?", options: ["The document is badly written", "The answer may be invented", "You need a longer prompt"], answer: 1, why: "An answer from the text should come with a line from the text." },
      ],
    },
    {
      slug: "spreadsheets",
      title: "Make sense of numbers",
      gist: "Let it find the problem and write the formula. Do the final check yourself.",
      outcome: "Clean a table, find a mistake and get a formula that you can reuse.",
      lesson: [
        { title: "Say what a row is", text: "'Each row is one day of sales.' **One sentence like this prevents most misunderstandings.**" },
        { title: "Look for mistakes first", text: "Ask it to check for gaps, repeats and numbers that do not add up. **Do this before you ask for totals**, or you will get a neat answer from bad data." },
        { title: "Ask for the formula", text: "A total works once. A formula works every month. **Ask where to paste it and what each part does.**" },
        { title: "Check one row by hand", text: "Pick any row and calculate it yourself, then compare the total with your sheet. **If one row is wrong, trust none of them.**" },
      ],
      prompt: {
        intro: "This invented table has one mistake in it. See if the AI finds it.",
        template: "{about}\n\nFirst, check every row and tell me which ones are wrong and why. Then give me the correct total for the week.\nLast, write one formula for {tool} that would catch this kind of mistake, and explain it in one line.\n\n{table}",
        fields: [
          { id: "about", label: "What is one row?", value: "Each row is one day at a tea stall. Sales should be cups multiplied by price." },
          { id: "tool", label: "Which tool do you use?", value: "Google Sheets" },
          { id: "table", label: "Your table", value: "Day, Cups, Price, Sales\nMon, 40, 12, 480\nTue, 52, 12, 624\nWed, 38, 12, 456\nThu, 61, 12, 723\nFri, 75, 12, 900\nSat, 94, 12, 1128" },
        ],
        then: ["Which day is the best to stay open longer? Show the numbers behind your answer.", "What can this table not tell me?"],
        check: "Thursday is wrong. 61 cups at 12 is 732, not 723: two digits were swapped. The correct total for the week is 4,320.",
      },
      mistake: "Copying a total into a report without checking. If the number is wrong, nobody will blame the AI.",
      read: [{ ...files, why: "Shows how to upload a spreadsheet and get an updated one back." }],
      build: { task: "Use one of your own tables, with private details removed.", done: ["The AI checked the data before adding it up", "You have one formula that works in your sheet", "You calculated one row by hand"] },
      quiz: [
        { q: "What should you ask for first?", options: ["A chart", "The total", "Mistakes in the data"], answer: 2, why: "Totals and charts are only as good as the rows below them." },
        { q: "Why ask for a formula as well as the answer?", options: ["It works again next month", "It looks more professional", "The AI prefers it"], answer: 0, why: "You solve the problem once, and you can see how it was solved." },
      ],
    },
    {
      slug: "research",
      title: "Research without being fooled",
      gist: "Use it to find sources, not to be the source.",
      outcome: "Answer one real question with sources that you have opened.",
      lesson: [
        { title: "Know why it invents", text: "Most tests reward a guess more than 'I don't know', so models learn to guess. **A confident tone tells you nothing about whether it is true.**" },
        { title: "Turn on web search", text: "Without it, you may get old information. **Ask for the date of each source**, above all for prices, rules and job facts." },
        { title: "Open the link", text: "Check that the page exists and really says it. **Read the lines around the quote**, because the meaning often changes." },
        { title: "Ask for the other side", text: "AI tends to follow your question. 'Why is X good?' gives you praise. **Ask what would change the answer**, and who disagrees." },
      ],
      prompt: {
        intro: "Use a question that you will really act on.",
        template: "Search the web and help me decide: {question}\n\nMy situation: {situation}\n\nGive me a table: claim, source, date, link. Use official or first-hand sources where you can.\nThen tell me what you are unsure about, and the strongest reason against your own answer.",
        fields: [
          { id: "question", label: "What do you need to decide?", value: "should I take a paid data analytics course, or learn for free?" },
          { id: "situation", label: "What is your situation?", value: "final-year commerce student, 5 hours a week, small budget" },
        ],
        then: ["Which of these sources earns money if I believe it?", "Which claim here is the weakest? Find a better source or remove it."],
      },
      mistake: "Copying a reference that you never opened. Invented references look exactly like real ones.",
      read: [{ ...guess, why: "Explains in plain words why AI makes things up. The company that wrote it makes ChatGPT." }, { ...search, why: "When to use a quick search and when to use a longer report." }],
      build: { task: "Finish your question and write the answer in five sentences.", done: ["You opened at least three sources", "You removed at least one claim that did not hold up", "You can say what would change your mind"] },
      quiz: [
        { q: "The AI gives a perfect quote with a link. What next?", options: ["Use it, it has a link", "Open the link and find the quote", "Ask the AI if it is sure"], answer: 1, why: "Links and quotes can both be invented, and it may say 'yes, I am sure' either way." },
        { q: "Which question gives you the most balanced answer?", options: ["What are the best arguments on each side, and who makes them?", "Why is this course worth it?", "This course is worth it, right?"], answer: 0, why: "The other two tell the AI what you want to hear." },
      ],
    },
    {
      slug: "routine",
      title: "Build a weekly helper",
      gist: "If you do it every week, explain it once and save it.",
      outcome: "Save one helper that does the first draft of a job you repeat.",
      lesson: [
        { title: "Find the repeat", text: "Look at your last two weeks. **Anything you did twice in the same way is a good candidate**: reports, replies, notes, lesson plans." },
        { title: "Write the steps once", text: "List what goes in, what to do and what must come out. **Add one finished example.** It teaches more than a page of rules." },
        { title: "Save it", text: "Most tools let you save instructions and files in a project or something similar. **A note on your phone also works.** The tool matters less than the habit." },
        { title: "Keep the last step", text: "Let AI prepare, and you approve. **Never let it send, pay or delete on its own** until you have watched it get the job right many times." },
      ],
      prompt: {
        intro: "Turn one job that you repeat into a saved helper.",
        template: "Help me make a reusable prompt for a job I repeat: {job}\n\nWhat I will give you each time: {input}\nWhat I need back: {output}\nRules I always follow: {rules}\n\nFirst ask me up to three questions about anything unclear. Then write the reusable prompt, with [brackets] where I paste new information. End it with a checklist of what I must check myself.",
        fields: [
          { id: "job", label: "What do you do every week?", value: "a weekly update for my manager" },
          { id: "input", label: "What goes in?", value: "my rough notes from the week" },
          { id: "output", label: "What comes out?", value: "five points: done, next, stuck, numbers, help needed" },
          { id: "rules", label: "Which rules never change?", value: "under 150 words, no blame, numbers exactly as I wrote them" },
        ],
        then: ["Here are my real notes. Run it.", "That missed something. Update the reusable prompt so it does not happen again."],
      },
      mistake: "Building ten helpers on Sunday and using none of them. Make one, use it for two weeks, then make the next.",
      read: [{ ...projects, why: "How a saved project keeps your files and instructions together." }],
      build: { task: "Use your helper two weeks in a row.", done: ["It is saved where you can find it in ten seconds", "You improved it after the first use", "You know how many minutes it saved, or that it saved none"] },
      quiz: [
        { q: "Which job is the best first helper?", options: ["A difficult talk with a friend", "A report you write every Friday", "A decision you make once"], answer: 1, why: "It repeats, the shape is the same and you can check it." },
        { q: "Your helper has worked well twice. Should it now send emails by itself?", options: ["Yes, it is proven", "Yes, but only to clients", "No, keep approving them yourself"], answer: 2, why: "Two good runs are not enough, and a sent email cannot be taken back." },
      ],
    },
  ],
  opportunity: {
    labels: { titles: "Where it helps", asks: "What to show people", waysIn: "Where to go next", example: "A good free course after this" },
    titles: ["Office and admin work", "Sales and customer support", "Teaching and studying", "Running a small business"],
    asks: ["A job you now finish faster, with the minutes saved", "One saved helper that your team can use", "How you check the answers. Few people can explain this"],
    waysIn: ["Test AI in your own field and get paid for it", "Build something small for a local business", "Learn how the models work in Foundations"],
    example: { title: "AI Fluency: Framework and foundations", by: "Anthropic", url: "https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency", checked: c, note: "Fourteen lessons on what to hand to AI, how to describe it and how to judge the result. You can use any chatbot for the exercises." },
  },
  project: {
    task: "Save one hour of real work in a week, and prove it.",
    done: ["Write down how long three jobs take you now", "Do the same three with AI, and count the checking time too", "Keep what saved time and drop what did not", "Teach one of them to somebody else"],
  },
};
