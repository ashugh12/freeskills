import type { Read } from "./types";

/** Six questions answered once, used in every prompt. */
export const blanks: { id: string; label: string; example: string }[] = [
  { id: "product", label: "What are you making?", example: "a page where my hostel shares extra food" },
  { id: "user", label: "Who is it for?", example: "students who are hungry after 10 pm" },
  { id: "problem", label: "What goes wrong today?", example: "food is wasted because nobody knows it is there" },
  { id: "action", label: "What is the one action?", example: "claim a plate in two taps" },
  { id: "feeling", label: "What object or place should it feel like?", example: "a handwritten note on a steel tiffin box" },
  { id: "avoid", label: "What must it never do?", example: "ask for a login, or hide the pick-up time" },
];
export const steps: { id: string; title: string; why: string; prompt: string; check: string }[] = [
  { id: "understand", title: "Understand it", why: "Let AI question you before it draws anything.",
    prompt: "I want to make {product}, for {user}. Today this goes wrong: {problem}.\n\nDo not design or write code yet. Act as a product designer and interview me. Ask one question at a time, eight at most. Ask about the moment they open it, what they do now, what they are afraid of, and how we will know it worked.\n\nThen give me: the need in one sentence, three things we will not build, and the riskiest thing we are assuming.",
    check: "Can you say the need in one sentence without using the word app?" },
  { id: "plan", title: "Plan the path", why: "Screens come from steps, not the other way round.",
    prompt: "Based on my answers, plan {product}. The one action is: {action}.\n\n1. List every step from opening the page to being done. Remove steps that do not change the result.\n2. List the screens we really need. Three at most for the first version.\n3. For each screen: its one job, its real words, and its states (empty, loading, error, done).\n4. List the data we need, and which of it is personal.\n\nIt must never {avoid}. Write no code. Wait for my changes.",
    check: "Did it get shorter? If you removed nothing, look again." },
  { id: "look", title: "Choose the look", why: "Three real directions, then one decision.",
    prompt: "Give me three visual directions for {product}. The feeling I want is {feeling}. One direction may use it directly, the other two must come from different real objects that {user} would know.\n\nFor each: four to six colours with hex values and a job for each, one typeface and why, the layout idea in one sentence, how things move and how heavy they feel, and one memorable detail.\n\nDo not use purple or blue gradients, rows of three identical cards, small capital labels above headings, one coloured word in a headline, fade-up on scroll, emoji as icons, or invented numbers and quotes.\n\nSay which direction is the most expected. Then build a small style sheet page for the one I choose.",
    check: "Would a friend recognise it with the logo covered?" },
  { id: "slice", title: "Build one slice", why: "One path that really works beats ten pretty screens.",
    prompt: "Build only the path for this action: {action}. Use the direction I chose and put its choices in one tokens file.\n\nUse Next.js, TypeScript and Tailwind CSS, unless you can explain why something simpler is better.\nUse real HTML elements, labels on every field, and visible keyboard focus.\nBuild every state: empty, loading, error, long text and done.\nAnimate only transform and opacity, and respect prefers-reduced-motion.\nIt must work at 360px wide.\n\nFirst show the file list and wait. After building, tell me how to run it, what you did not test, and which file I should read first.",
    check: "Try it on your phone with one hand and slow internet." },
  { id: "critique", title: "Criticise it", why: "Round three is where it gets good.",
    prompt: "Here are screenshots of {product} at 360px and 1280px. Be a strict design lead who cares about {user}.\n\nList the seven weakest things, worst first. For each one: what the person feels, the cause, and the smallest fix. Then check it against this feeling: {feeling}. Name any part that could belong to any other product.\n\nDo not change anything until I choose. After the fixes, remove one decoration that does nothing.",
    check: "Give it to one real person. Say nothing for two minutes." },
  { id: "launch", title: "Get it found", why: "Search, sharing and AI, before you post it.",
    prompt: "Prepare {product} for launch.\n\n1. Make sure the main words and links are in the HTML without JavaScript. Show me how to check.\n2. Write a title and description for each page, and one share image.\n3. Add a sitemap, a canonical link and robots.txt that allows search. Ask me about AI training bots.\n4. Add structured data only for what is visible on the page.\n5. Give every control a clear name, so screen readers and AI agents can use it.\n6. Test it: main content under 2.5 seconds on a slow phone, answers a tap under 200 milliseconds, nothing jumps.\n\nGive me a list of what passed, what failed, and what you could not test.",
    check: "Search for it in a week. Then ask an AI about the problem it solves." },
];
/** Before the prompts: how to think. */
export const think: [question: string, help: string][] = [
  ["Who will be happier tomorrow?", "One person with a name. Not \"users\"."],
  ["What do they do now?", "That is your real competitor, even if it is paper."],
  ["What is the smallest thing that helps?", "If it takes more than a week, cut it."],
  ["What would make them tell a friend?", "Give that one moment most of your care."],
  ["What could hurt someone?", "Their money, their data or their time. Plan for it now."],
];

/** Frontend joined with something else. `path` is drawn as a moving picture. */
export const joins: (Read & { path: string[] })[] = [
  { slug: "join-blockchain", path: ["Your page", "Wallet", "Network", "Your page"], title: "Frontend and blockchain", hook: "The page asks. The wallet signs. The network remembers.",
    what: "In a blockchain app, there is often no server of yours in the middle. Your page reads public data from the network. When something must change, it asks the person's wallet to sign. You never see their secret key.",
    points: ["Connect: the page asks the wallet for permission to see an address.", "Read: balances and contract data are public and free to read.", "Write: the page prepares a transaction, and the wallet shows it to the person.", "Wait: it takes time to confirm. Design this moment carefully.", "Update: show what changed, with a link to the public record."],
    copy: { label: "Prompt for a first version", text: "Build one screen for {idea} on a test network only. Use Next.js, wagmi and viem. Show five clear states: no wallet, wrong network, waiting for signature, waiting for the network, done. Explain in simple words what the person is about to sign and what it costs. Handle rejection kindly. Never ask for a seed phrase or private key anywhere." },
    mistake: "Showing \"Transaction pending\" and nothing else. People think their money is gone.", tryIt: "Connect a new, empty wallet to a page on a test network. Use no real money.", links: [["wagmi, getting started", "https://wagmi.sh/react/getting-started"], ["Build a UI for a contract, Ethereum", "https://ethereum.org/developers/tutorials/creating-a-wagmi-ui-for-your-contract/"]] },
  { slug: "join-agents", path: ["Your page", "Your server", "Model", "Your page"], title: "Frontend and AI agents", hook: "Design for answers that arrive slowly and can be wrong.",
    what: "An AI feature is a new kind of interface. The answer arrives word by word, may be wrong, and may want to do things. Your work is to show progress, sources and limits, and to keep the person in charge.",
    points: ["Send requests through your server. The key stays there.", "Show words as they arrive, and a way to stop.", "Say what it is doing: searching, reading, writing.", "Show sources next to claims.", "Ask before anything that costs money or cannot be undone."],
    copy: { label: "Prompt for a first version", text: "Add an assistant to {product} that helps with one task: {task}. Call the model from a server route and stream the answer. Show each step it takes in plain words. Add stop, retry and edit. Show sources when it states facts. Ask for a clear yes before it changes anything. Design the wrong answer first: how does the person notice it and fix it?" },
    mistake: "An empty chat box. People do not know what to ask. Offer three real examples.", tryIt: "Design the screen for when the AI does not know." },
  { slug: "join-3d", path: ["State", "Scene", "Frame", "Screen"], title: "Frontend and 3D", hook: "Our front page is this. Here is how to think about it.",
    what: "A 3D scene is drawn again many times a second. The page holds the state, such as which chapter you are in, and the scene reads it on each frame. HTML stays on top for words and buttons.",
    points: ["Keep text and buttons in HTML, not inside the scene.", "Let one clock drive both.", "Draw only when something changes.", "Prepare a still picture for weak devices."],
    copy: { label: "Prompt for a first version", text: "Make a small three.js scene for {product}: {object} on a plain surface, from simple shapes and two materials. The page state decides the camera position. Draw only when the state or pointer changes. Keep all text and controls in HTML above it. Give me the total download size at the end." },
    mistake: "Putting the main message inside the canvas. Search, screen readers and agents cannot read it.", tryIt: "Turn one icon on your page into a 3D object." },
  { slug: "join-things", path: ["Sensor", "Your page", "Person", "Device"], title: "Frontend and real things", hook: "A browser can talk to boards, lamps and sensors.",
    what: "Some browsers let a page talk to devices over Bluetooth, USB or a serial cable, after the person agrees. A web page can then be the control panel for something you built.",
    points: ["Ask for access only after a press.", "Show clearly if it is connected.", "Plan for a lost connection. It will happen.", "Check support first. These features work mainly in Chrome and Edge."],
    copy: { label: "Prompt for a first version", text: "Build a control page for {device} using Web Serial. Show three states: not connected, connected, connection lost. Draw the last 60 readings as a simple line. Offer a fake device mode, so I can test without hardware. If the browser does not support it, say which one does." },
    tryIt: "Read a button from a cheap board and move something on your page.", links: [["Web Serial API, MDN", "https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API"]] },
];

export const roles: { title: string; years: string; icon: "seed" | "leaf" | "tree" | "pen" | "star" | "search"; line: string; skills: string[]; proof: string; search: string }[] = [
  { title: "Frontend intern", years: "0 years", icon: "seed", line: "Learn inside a real team.", skills: ["HTML, CSS and JavaScript", "Basic React", "Git", "Good questions"], proof: "Two small sites that are online and work on a phone", search: "Frontend intern" },
  { title: "Junior frontend engineer", years: "0 to 2 years", icon: "leaf", line: "Finish clear tasks well.", skills: ["React and TypeScript", "Reading other people's code", "Accessibility basics", "Checking AI code"], proof: "One project that real people use, with a short story about it", search: "Junior frontend developer" },
  { title: "Frontend engineer", years: "2 to 5 years", icon: "tree", line: "Own a feature from idea to numbers.", skills: ["Next.js or similar", "Speed and SEO", "Testing", "Talking with users and design"], proof: "Before and after numbers from something you improved", search: "Frontend engineer" },
  { title: "Design engineer", years: "2 or more years", icon: "pen", line: "Design and build are one job.", skills: ["Strong eye and typography", "Motion", "Design systems", "Prompting for design"], proof: "Three small interactions, polished, each with a short note", search: "Design engineer" },
  { title: "Creative developer", years: "Portfolio matters more", icon: "star", line: "Make people stop and look.", skills: ["three.js and shaders", "GSAP", "Speed on phones", "Your own style"], proof: "One site that people share without being asked", search: "Creative developer" },
  { title: "Web growth engineer", years: "2 or more years", icon: "search", line: "Help the right people find it.", skills: ["Technical SEO", "Speed", "Experiments and analytics", "Being found by AI"], proof: "A page that went from unseen to visited, with the graph", search: "Growth engineer frontend" },
];
