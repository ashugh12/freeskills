import type { Lang } from "@/lib/lang";
/** Libraries by layer. `on` says what each one stands on. */
export type Lib = { id: string; name: string; job: string; on: string[]; row: number; how: string; pick: string; skip: string; url: string };
export const libs: Lib[] = [
  { id: "web", name: "HTML, CSS and JavaScript", row: 0, on: [], job: "What the browser understands", how: "Everything above ends up as these three. When a library fails, this is where you find out why.", pick: "Always. Learn this layer well and the others change under you without pain.", skip: "Never.", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
  { id: "react", name: "React", row: 1, on: ["web"], job: "Interfaces from components", how: "You describe the screen for each state. React compares it with the last one and changes only what is different.", pick: "Apps with a lot of changing data, big teams, most job posts, and most AI output.", skip: "A simple page with little interaction.", url: "https://react.dev/learn" },
  { id: "vue", name: "Vue", row: 1, on: ["web"], job: "Interfaces, gentle to learn", how: "It remembers which part of the page uses which data, and updates that part.", pick: "You like HTML that stays close to HTML.", skip: "The job market near you asks only for React.", url: "https://vuejs.org/guide/introduction.html" },
  { id: "svelte", name: "Svelte", row: 1, on: ["web"], job: "Interfaces with a compiler", how: "It does much of its work while building, so the browser gets less code to run.", pick: "Small, fast, playful sites.", skip: "You need a large choice of ready components.", url: "https://svelte.dev/docs/svelte/overview" },
  { id: "tailwind", name: "Tailwind CSS", row: 1, on: ["web"], job: "Styling with small classes", how: "It reads your files and writes only the CSS you used. Nothing runs in the browser.", pick: "Working with AI tools and teams. Styles stay beside the markup.", skip: "You already have a clear CSS system.", url: "https://tailwindcss.com/docs" },
  { id: "gsap", name: "GSAP", row: 1, on: ["web"], job: "Timelines and scroll stories", how: "It changes values on every frame, along a timeline you can pause and reverse.", pick: "Long, exact sequences and scroll stories, with any framework.", skip: "One hover effect. CSS does that.", url: "https://gsap.com/docs/v3/" },
  { id: "three", name: "three.js", row: 1, on: ["web"], job: "3D in the browser", how: "It turns shapes, lights and a camera into instructions for the graphics chip.", pick: "When 3D explains or sells the product.", skip: "Decoration on a page that must load fast.", url: "https://threejs.org/manual/" },
  { id: "matter", name: "Matter.js", row: 1, on: ["web"], job: "2D physics", how: "It moves invisible boxes by gravity and collisions. You copy their positions to your elements.", pick: "Things that fall, pile up or get thrown. The cards above use it.", skip: "Simple springs.", url: "https://brm.io/matter-js/" },
  { id: "next", name: "Next.js", row: 2, on: ["react"], job: "Whole sites with React", how: "It can make pages at build time or on a server, and adds React in the browser where needed.", pick: "Sites that must be found, and apps with many pages.", skip: "A private tool. React with Vite is simpler.", url: "https://nextjs.org/docs" },
  { id: "motion", name: "Motion", row: 2, on: ["react"], job: "Springs and layout moves", how: "You describe start and end. It works out a spring between them, and can be interrupted.", pick: "Interfaces that react to people. It also has a version without React.", skip: "You only need a fade.", url: "https://motion.dev/docs" },
  { id: "radix", name: "Radix and Base UI", row: 2, on: ["react"], job: "Behaviour with no style", how: "They handle focus, keys and screen readers for menus and dialogs. You add the look.", pick: "Your own design with solid behaviour.", skip: "The browser element is enough, such as dialog or details.", url: "https://base-ui.com/react/overview/quick-start" },
  { id: "query", name: "TanStack Query", row: 2, on: ["react"], job: "Data from servers", how: "It keeps answers in a cache, shares them between components and refreshes them quietly.", pick: "Many screens that use the same live data.", skip: "Your framework already loads the data on the server.", url: "https://tanstack.com/query/latest" },
  { id: "r3f", name: "React Three Fiber", row: 2, on: ["react", "three"], job: "three.js as components", how: "Each JSX tag becomes a three.js object. Your state can move the scene.", pick: "3D that must talk to a React app.", skip: "A single small scene. Plain three.js is lighter.", url: "https://r3f.docs.pmnd.rs/" },
  { id: "shadcn", name: "shadcn/ui", row: 3, on: ["radix", "tailwind"], job: "Components you own", how: "It copies the source into your project. There is no package to fight with later.", pick: "A fast start that you will then restyle.", skip: "You will leave the default look. Everyone knows it.", url: "https://ui.shadcn.com/docs" },
  { id: "wagmi", name: "wagmi", row: 3, on: ["query"], job: "Wallets and blockchains", how: "Hooks for connecting a wallet, reading a contract and sending a transaction. It caches with TanStack Query.", pick: "Any app where people sign with a wallet.", skip: "You do not need a blockchain. Most apps do not.", url: "https://wagmi.sh/react/getting-started" },
  { id: "effects", name: "Magic UI and React Bits", row: 4, on: ["shadcn", "motion"], job: "Ready animated pieces", how: "Copy one piece and change it. Most use Tailwind and an animation library.", pick: "One memorable moment.", skip: "Five effects on one page.", url: "https://reactbits.dev/" },
];

/** Measured by us: minified and gzipped, smallest useful import. */
export const sizesNote = "Measured by us on 26 December 2026: the smallest useful import of each, minified and gzipped. Motion for React, TanStack Query and Zustand also need React.";
export const sizes: { name: string; kb: number; version: string; group: "Interfaces" | "Motion" | "3D and physics" | "Data" }[] = [
  { group: "Interfaces", name: "Preact", kb: 5.4, version: "11.3.0" }, { group: "Interfaces", name: "Svelte", kb: 21.3, version: "5.63.0" }, { group: "Interfaces", name: "Vue", kb: 22.1, version: "3.5.48" }, { group: "Interfaces", name: "React and React DOM", kb: 67.3, version: "19.3.1" },
  { group: "Motion", name: "CSS transitions", kb: 0, version: "built in" }, { group: "Motion", name: "Motion mini", kb: 3.2, version: "15.0.3" }, { group: "Motion", name: "anime.js", kb: 14.3, version: "5.1.0" }, { group: "Motion", name: "GSAP", kb: 27.2, version: "3.15.1" }, { group: "Motion", name: "GSAP with ScrollTrigger", kb: 44.4, version: "3.15.1" }, { group: "Motion", name: "Motion for React", kb: 55.6, version: "15.0.3" },
  { group: "3D and physics", name: "Matter.js", kb: 27.1, version: "0.20.0" }, { group: "3D and physics", name: "three.js, one cube", kb: 133.3, version: "0.188.0" }, { group: "3D and physics", name: "React Three Fiber with three.js", kb: 248.4, version: "9.8.2" },
  { group: "Data", name: "Zustand", kb: 0.4, version: "5.1.1" }, { group: "Data", name: "TanStack Query", kb: 9.8, version: "5.108.10" },
];

export type AiTool = { name: string; by: string; best: string; gives: string; watch: string; url: string };
export const aiNote = "Plans and free limits change often. Check the tool's own page before you pay.";
export const aiTools: { id: string; name: string; line: string; tools: AiTool[] }[] = [
  { id: "explore", name: "Explore a look", line: "Before any code", tools: [
    { name: "Google Stitch", by: "Google Labs", best: "Many directions, quickly", gives: "Screens you can take to Figma or export as code", watch: "It is an experiment, so limits can change.", url: "https://stitch.withgoogle.com/" },
    { name: "Figma Make", by: "Figma", best: "Turning a Figma design into something that works", gives: "A prototype people can click", watch: "Best when your design file is tidy.", url: "https://www.figma.com/make/" },
  ] },
  { id: "page", name: "Get a working page", line: "From words to something online", tools: [
    { name: "v0", by: "Vercel", best: "React parts and Next.js pages", gives: "Code with Tailwind and shadcn/ui", watch: "Restyle it. The default look is well known.", url: "https://v0.app/" },
    { name: "Lovable", by: "Lovable", best: "A full app with login and data, for non-coders too", gives: "A live app and its code", watch: "Check the data rules before real people join.", url: "https://lovable.dev/" },
    { name: "Bolt", by: "StackBlitz", best: "Trying ideas in the browser", gives: "A project that runs in the browser", watch: "Long chats use up credits. Work in small steps.", url: "https://bolt.new/" },
  ] },
  { id: "code", name: "Work in real code", line: "When the project must live for years", tools: [
    { name: "Claude Code", by: "Anthropic", best: "Changes across many files, with your rules and skills", gives: "Edits, tests and commits in your project", watch: "Read the plan before you say yes.", url: "https://code.claude.com/docs/en/overview" },
    { name: "Cursor", by: "Cursor", best: "Editing beside an AI, line by line", gives: "Suggestions and agents inside an editor", watch: "Do not accept what you did not read.", url: "https://cursor.com/" },
    { name: "Codex", by: "OpenAI", best: "Handing over a clear task", gives: "Changes to review", watch: "Vague tasks give vague changes.", url: "https://developers.openai.com/codex" },
  ] },
];

export const repos: { name: string; repo: string; why: string; read: string }[] = [
  { name: "shadcn/ui", repo: "shadcn-ui/ui", why: "How modern components are put together", read: "Open the dialog and follow how focus works" },
  { name: "React Bits", repo: "DavidHDev/react-bits", why: "Animated text, cards and backgrounds", read: "Pick one effect and find what moves it" },
  { name: "Motion", repo: "motiondivision/motion", why: "Springs that feel right", read: "Start with the examples folder" },
  { name: "Anthropic skills", repo: "anthropics/skills", why: "A real design rulebook for AI", read: "Read frontend-design, then write your own" },
  { name: "Lenis", repo: "darkroomengineering/lenis", why: "Smooth scrolling in very little code", read: "Small enough to read in one evening" },
  { name: "Storybook", repo: "storybookjs/storybook", why: "See every state of a component in one place", read: "Try it on three of your own components" },
  { name: "Awesome design systems", repo: "alexpate/awesome-design-systems", why: "How big teams write down their rules", read: "Compare how two of them describe a button" },
  { name: "Playwright", repo: "microsoft/playwright", why: "Tests that act like a person", read: "Write one test for your best page" },
];

/** Free videos. Titles and channels were read from YouTube. */
export const videos: { id: string; name: string; line: string; list: { title: string; by: string; long: string; why: string; url: string }[] }[] = [
  { id: "how", name: "How to learn", line: "Before you choose a course", list: [
    { title: "How I would learn to code, if I could start over", by: "Namanh Kapur", long: "", why: "Choose an order and keep to it.", url: "https://www.youtube.com/watch?v=k9WqpQp8VSU" },
    { title: "100+ web development things you should know", by: "Fireship", long: "", why: "Hear the keywords once, quickly. You will meet them again.", url: "https://www.youtube.com/watch?v=erEgovG9WBs" },
  ] },
  { id: "style", name: "Layout", line: "Where beginners lose the most time", list: [
    { title: "Learn flexbox the easy way", by: "Kevin Powell", long: "", why: "The clearest start for rows and columns.", url: "https://www.youtube.com/watch?v=u044iM9xsWU" },
    { title: "Learn CSS Grid the easy way", by: "Kevin Powell", long: "", why: "Watch it after flexbox, not before.", url: "https://www.youtube.com/watch?v=rg7Fvvl3taU" },
  ] },
  { id: "script", name: "JavaScript", line: "What interviews ask about", list: [
    { title: "Namaste JavaScript", by: "Akshay Saini", long: "a playlist", why: "Closures, hoisting and the event loop, slowly and with drawings.", url: "https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP" },
    { title: "What the heck is the event loop anyway?", by: "Philip Roberts, JSConf", long: "", why: "After this talk, async code makes sense.", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ" },
  ] },
  { id: "app", name: "React and more", line: "When plain JavaScript feels easy", list: [
    { title: "Learn React JS, full beginner's tutorial", by: "freeCodeCamp", long: "", why: "You build while you watch.", url: "https://www.youtube.com/watch?v=x4rFhThSX04" },
    { title: "Learn TypeScript, full tutorial", by: "freeCodeCamp", long: "", why: "Most job posts ask for it.", url: "https://www.youtube.com/watch?v=30LWjhZzg50" },
    { title: "Complete guide to open source", by: "freeCodeCamp", long: "", why: "Your first pull request, step by step.", url: "https://www.youtube.com/watch?v=yzeVMecydCE" },
  ] },
];

/** Courses taught in other languages. They come first on the page in that language. */
export const videosIn: Partial<Record<Lang, typeof videos>> = { hi: [
  { id: "hindi", name: "हिन्दी में", line: "पूरे courses, हिन्दी में, बिल्कुल free", list: [
    { title: "Sigma Web Development Course", by: "CodeWithHarry", long: "playlist", why: "HTML से शुरू करके पूरी website तक। Beginners के लिए सबसे आसान शुरुआत।", url: "https://www.youtube.com/playlist?list=PLu0W_9lII9agq5TrH9XLIKQvv0iaF2X3w" },
    { title: "Chai aur JavaScript", by: "Chai aur Code", long: "playlist", why: "JavaScript को गहराई से, आराम से, interview की तैयारी के साथ।", url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoBuX3f4EOACle2y-tRC5Q37" },
    { title: "Chai aur React", by: "Chai aur Code", long: "playlist", why: "JavaScript के बाद। हर चीज़ project बनाकर सिखाई गई है।", url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige" },
  ] },
], ja: [
  { id: "own", name: "日本語で", line: "日本語で学べる、無料の教材", list: [
    { title: "HTMLとCSSで初めての認定プロジェクト", by: "freeCodeCamp", long: "", why: "約2.5時間の動画。初めてのHTMLとCSSを一緒に書きます。", url: "https://www.youtube.com/watch?v=hft6dxPHPCU" },
    { title: "ウェブ開発を学ぶ", by: "MDN", long: "", why: "最初の一歩から順番に読める、信頼できる教材。", url: "https://developer.mozilla.org/ja/docs/Learn_web_development" },
    { title: "現代の JavaScript チュートリアル", by: "javascript.info", long: "", why: "最初の1行から難しい所まで。", url: "https://ja.javascript.info/" },
    { title: "React を学ぶ", by: "React 公式", long: "", why: "JavaScriptに慣れたら次はここ。", url: "https://ja.react.dev/learn" },
  ] },
], de: [
  { id: "own", name: "Auf Deutsch", line: "Kostenloses Lernmaterial auf Deutsch", list: [
    { title: "HTML-Tutorials", by: "SELFHTML", long: "", why: "Seit Jahren die erste Adresse auf Deutsch. Fang mit dem Einstieg an.", url: "https://wiki.selfhtml.org/wiki/HTML/Tutorials" },
    { title: "Webentwicklung lernen", by: "MDN", long: "", why: "Verlässlich und der Reihe nach, ab dem ersten Schritt.", url: "https://developer.mozilla.org/de/docs/Learn_web_development" },
  ] },
], fr: [
  { id: "own", name: "En français", line: "Des cours gratuits en français", list: [
    { title: "Apprendre le développement web", by: "MDN", long: "", why: "Fiable et dans l'ordre, dès le premier pas.", url: "https://developer.mozilla.org/fr/docs/Learn_web_development" },
    { title: "Le tutoriel JavaScript moderne", by: "javascript.info", long: "", why: "De la première ligne aux parties difficiles.", url: "https://fr.javascript.info/" },
    { title: "Apprendre React", by: "React, site officiel", long: "", why: "La suite, quand JavaScript te semble facile.", url: "https://fr.react.dev/learn" },
  ] },
], zh: [
  { id: "own", name: "中文", line: "免费的中文教程", list: [
    { title: "前端入门教程（HTML5 + CSS3）", by: "黑马程序员 pink 老师，B 站", long: "", why: "从零开始，边看边写。先学前几章就够动手了。", url: "https://www.bilibili.com/video/av80149248" },
    { title: "学习 Web 开发", by: "MDN", long: "", why: "可靠，按顺序从第一步讲起。", url: "https://developer.mozilla.org/zh-CN/docs/Learn_web_development" },
    { title: "现代 JavaScript 教程", by: "javascript.info", long: "", why: "从第一行代码到难点。", url: "https://zh.javascript.info/" },
    { title: "学习 React", by: "React 官网", long: "", why: "熟悉 JavaScript 之后看这里。", url: "https://zh-hans.react.dev/learn" },
  ] },
] };
