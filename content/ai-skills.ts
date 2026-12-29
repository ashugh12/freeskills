/** Skills that other people made for AI apps. Before one comes here, its purpose, scripts and downloads are looked at with AI help, and the folder is scanned.
 *  `npm run ai-skills` fetches the exact version named below and scans it again. */
export type AiSkill = { name: string; repo: string; title: string; card: string; what: string; ask: string; note?: string };
export type AiGroup = { id: string; name: string; line: string; icon: string; title: string; lead: string; skills: AiSkill[]; learn: [title: string, by: string, url: string][] };

/** The version of each repository that was checked. A command installs this one, not whatever the repository holds later. */
export const pins: Record<string, { commit: string; by: string; licence: string }> = {
  "coreyhaines31/marketingskills": { commit: "47035bbd89c1b472dc54c011189d234d68e9c234", by: "Corey Haines", licence: "MIT" },
  "addyosmani/web-quality-skills": { commit: "afa8da942115f2961fdbfa80807ea0b232ff6c00", by: "Addy Osmani", licence: "MIT" },
  "addyosmani/agent-skills": { commit: "702dac3bb2282d8c88c003acb15070e21331cd08", by: "Addy Osmani", licence: "MIT" },
  "anthropics/skills": { commit: "719bc4d770751e89b8937629f83a2f87bcdef070", by: "Anthropic", licence: "Apache 2.0" },
  "mattpocock/skills": { commit: "558baad362af1352fb24c7998d758ba15ed8d581", by: "Matt Pocock", licence: "MIT" },
  "obra/superpowers": { commit: "522986dabe61efd8bee711a6ffe30df679cf6195", by: "Jesse Vincent", licence: "MIT" },
  "supabase/agent-skills": { commit: "c9be0e931b7930f7d02126d04774d904c381e7d7", by: "Supabase", licence: "MIT" },
  "vercel-labs/agent-skills": { commit: "18e8440f8e9eebe072fe1617bf19af957e942a97", by: "Vercel", licence: "MIT" },
  "trailofbits/skills": { commit: "c8b882174a4a67ef0ff56ea9eb1f02fd62e764e5", by: "Trail of Bits", licence: "CC BY-SA 4.0" },
};
const corey = "coreyhaines31/marketingskills", web = "addyosmani/web-quality-skills", addy = "addyosmani/agent-skills", anthropic = "anthropics/skills", matt = "mattpocock/skills";

export const aiGroups: AiGroup[] = [
  { id: "seo", name: "Get found on Google", line: "SEO, and answers in AI search", icon: "seo", title: "Free SEO skills for Claude, Codex and Cursor", lead: "Your AI looks at your website and tells you why people cannot find it.",
    skills: [
      { name: "seo-audit", repo: corey, title: "Check a whole site", card: "Finds what keeps a site off Google.", what: "Looks for what stops a page from ranking, and lists the fixes in order.", ask: "Check the SEO of my website and give me the five fixes that matter most." },
      { name: "seo", repo: web, title: "Fix the pages", card: "Better titles, links and sitemap.", what: "Titles, descriptions, links between pages, the sitemap and structured data.", ask: "Fix the titles and descriptions on every page of this project." },
      { name: "ai-seo", repo: corey, title: "Be named in AI answers", card: "Helps ChatGPT find and quote you.", what: "Helps ChatGPT, Perplexity and Google's AI answers find and quote a page.", ask: "Why does ChatGPT not mention my site? Tell me what to change." },
      { name: "schema", repo: corey, title: "Add structured data", card: "Tells Google what each page is.", what: "Writes the small hidden notes that tell a search engine what a page is.", ask: "Add the right schema markup to my product page and check it." },
    ],
    learn: [["SEO Starter Guide", "Google", "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"], ["How Google Search works", "Google", "https://developers.google.com/search/docs/fundamentals/how-search-works"], ["AI features and your website", "Google", "https://developers.google.com/search/docs/appearance/ai-features"]] },
  { id: "marketing", name: "Write and launch", line: "Page text, editing and launch plans", icon: "literature", title: "Free writing and launch skills for AI apps", lead: "Say clearly what you made, and tell the right people about it.",
    skills: [
      { name: "copywriting", repo: corey, title: "Write a page that sells", card: "One clear promise, then the page.", what: "Finds the one promise that matters, then writes the page around it.", ask: "Write the first screen of my landing page. Ask me what you need first." },
      { name: "copy-editing", repo: corey, title: "Make text shorter", card: "Cuts empty words. Keeps your meaning.", what: "Cuts empty words and the phrases that sound like AI. It keeps your meaning.", ask: "Edit this page. Keep my voice and cut everything that says nothing." },
      { name: "customer-research", repo: corey, title: "Learn what people need", card: "Turns comments into things to do.", what: "Turns interviews and reviews into things you can act on, and says what you cannot conclude.", ask: "Here are ten comments from users. What do they really need?" },
      { name: "launch", repo: corey, title: "Plan a launch", card: "What to do before, on and after the day.", what: "What to do before, on and after the day you show it to the world.", ask: "I launch a free website for students in two weeks. Make the plan." },
    ],
    learn: [["Plain language guidelines", "US government", "https://www.plainlanguage.gov/guidelines/"], ["How to talk to users", "Eric Migicovsky, Y Combinator", "https://ericmigi.com/blog/startup-school-how-to-talk-to-users"]] },
  { id: "design", name: "Design", line: "Screens, posters and access for all", icon: "frontend", title: "Free design skills for Claude, Codex and Cursor", lead: "Screens that do not look like every other AI page.",
    skills: [
      { name: "frontend-design", repo: anthropic, title: "A look of its own", card: "Screens that do not look like a template.", what: "Makes your AI choose colours, type and layout on purpose, not by habit.", ask: "Design the home page for a small bakery. No template look." },
      { name: "canvas-design", repo: anthropic, title: "Posters and art", card: "Makes a poster as a picture or PDF.", what: "Finds a visual idea first, then makes a poster as a picture or a PDF.", ask: "Make a poster for our college open source evening." },
      { name: "accessibility", repo: web, title: "Works for everybody", card: "Repairs what blocks some people.", what: "Finds what blocks people who use a keyboard or a screen reader, and repairs it.", ask: "Check this page for accessibility and fix what you find." },
    ],
    learn: [["Learn Accessibility", "web.dev", "https://web.dev/learn/accessibility"], ["Laws of UX", "Jon Yablonski", "https://lawsofux.com/"]] },
  { id: "code", name: "Write better code", line: "Plan, test, review and find bugs", icon: "software", title: "Free coding skills for Claude Code, Codex and Cursor", lead: "The habits of careful engineers, for the AI that writes your code.",
    skills: [
      { name: "spec-driven-development", repo: addy, title: "Plan before code", card: "Write down the goal before any code.", what: "Writes down what you are building and how you will know it is done.", ask: "Write a short spec for a habit tracker before you write any code." },
      { name: "tdd", repo: matt, title: "Test first", card: "One failing test, then the code.", what: "One failing test, then just enough code to pass it, then the next one.", ask: "Add the login form, test first." },
      { name: "systematic-debugging", repo: "obra/superpowers", title: "Find the real bug", card: "Finds the cause before it changes code.", what: "Stops your AI from guessing. It must find the cause before it changes anything.", ask: "This test fails only sometimes. Find out why.", note: "It mentions two more skills from the same repository. It works without them." },
      { name: "code-review-and-quality", repo: addy, title: "Review a change", card: "Looks at a change from five sides.", what: "Looks at a change from five sides: right, readable, well built, safe and fast.", ask: "Review my last commit and tell me what you would not accept." },
      { name: "git-workflow-and-versioning", repo: addy, title: "Tidy Git history", card: "Small commits and clear messages.", what: "Small commits, clear messages and pull requests that people like to read.", ask: "Split my changes into clean commits and write the pull request." },
      { name: "differential-review", repo: "trailofbits/skills", title: "Look for security holes", card: "Reads a change like an attacker.", what: "Reads a change like an attacker and writes a report with the proof.", ask: "Is there a security problem in this pull request?" },
    ],
    learn: [["Software Engineering at Google", "Free online book", "https://abseil.io/resources/swe-book"], ["Pro Git", "Scott Chacon and Ben Straub", "https://git-scm.com/book/en/v2"]] },
  { id: "apps", name: "Build web apps", line: "React, databases, APIs and tests", icon: "backend", title: "Free web app skills for React, Postgres and APIs", lead: "What the makers of these tools know, given to your AI.",
    skills: [
      { name: "vercel-react-best-practices", repo: "vercel-labs/agent-skills", title: "Faster React", card: "Rules from Vercel for faster pages.", what: "Seventy rules from Vercel for React and Next.js apps, the important ones first.", ask: "Why is this React page slow? Fix the worst part." },
      { name: "supabase-postgres-best-practices", repo: "supabase/agent-skills", title: "A better database", card: "Tables, indexes and safe rules.", what: "Tables, indexes and safe rules for Postgres, on any server.", ask: "Look at my tables and tell me which index is missing." },
      { name: "api-and-interface-design", repo: addy, title: "Design an API", card: "Clear names and clear errors.", what: "Clear names, clear errors and changes that do not break other people's code.", ask: "Design the API for a library app before we build it." },
      { name: "webapp-testing", repo: anthropic, title: "Test it in a browser", card: "Clicks through your app and reports.", what: "Opens your app in a real browser, clicks through it and shows what broke.", ask: "Open my app, sign up as a new user and show me what breaks.", note: "Needs Python and Playwright." },
    ],
    learn: [["Next.js Learn", "Vercel", "https://nextjs.org/learn"], ["Use The Index, Luke", "Markus Winand", "https://use-the-index-luke.com/"]] },
  { id: "think", name: "Think and learn", line: "A strict partner and a patient teacher", icon: "teaching", title: "Free thinking and learning skills for AI apps", lead: "Let the AI ask the questions, so that you do the thinking.",
    skills: [
      { name: "grilling", repo: matt, title: "Question my plan", card: "Hard questions until no hole is left.", what: "Asks you hard questions, round after round, until the plan has no holes.", ask: "Grill me on my idea for a final year project." },
      { name: "teach", repo: matt, title: "A teacher over many days", card: "Keeps your goal, lessons and progress.", what: "Keeps your goal, your lessons and your progress in a folder, so it can go on tomorrow.", ask: "Teach me how the internet works. I have 20 minutes a day." },
    ],
    learn: [["Learning How to Learn", "Coursera, free to audit", "https://www.coursera.org/learn/learning-how-to-learn"]] },
  { id: "make", name: "Make your own skill", line: "Teach your AI your way of working", icon: "harness-engineer", title: "Make your own AI skill, free", lead: "A skill is a folder with a text file. If you can explain your work, you can make one.",
    skills: [
      { name: "skill-creator", repo: anthropic, title: "Make a skill", card: "Writes a skill with you and tests it.", what: "Asks how you work, writes the skill with you and tests if it helps.", ask: "Turn the way I write weekly reports into a skill." },
      { name: "mcp-builder", repo: anthropic, title: "Connect your AI to a tool", card: "Lets your AI use an app or a database.", what: "Builds a small server, so your AI can use an app or a database.", ask: "Build an MCP server for my college timetable.", note: "It reads the newest official MCP documentation online while it works." },
    ],
    learn: [["What are skills?", "Agent Skills, the open standard", "https://agentskills.io/"], ["Build an MCP server", "Model Context Protocol", "https://modelcontextprotocol.io/docs/develop/build-server"]] },
];
export const aiSkills = aiGroups.flatMap((g) => g.skills);
export const command = (s: Pick<AiSkill, "name" | "repo">) => `npx skills add ${s.repo}#${pins[s.repo].commit} --skill ${s.name}`;
