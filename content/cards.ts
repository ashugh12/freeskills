import { fields } from "./fields";
import { jobs, type FieldId } from "./jobs";

/** Everything that can appear in someone's plan. Each card says who it is for, so the page can leave the rest out. */
export type Kind = "map" | "certificate" | "hackathon" | "join" | "repo" | "role" | "read" | "advice";
export type Goal = "work" | "build" | "proof" | "earn";
export type Card = {
  id: string;
  kind: Kind;
  title: string;
  by: string;
  line: string;
  href: string;
  /** The large text on the card: a number, a date or a word. */
  big?: string;
  /** Leave out when it suits every field. */
  fields?: FieldId[];
  /** Only for people who code, or only for people who do not. */
  code?: "yes" | "no";
  /** Best match first. */
  goals: Goal[];
  /** Hours a week needed to get something out of it. */
  hours: 1 | 3 | 6;
  /** Who may join, or anything to know before starting. */
  note?: string;
  /** The card disappears after this day. */
  until?: string;
  /** Date the page was opened and read. Leave out if nobody has. */
  checked?: string;
};

const c = "2026-12-26";
const count = (id: FieldId) => jobs.filter((j) => j.field === id).length;
const three: Record<FieldId, string> = {
  tech: "Software, data science, maths and engineering.", business: "Finance, marketing, sales and customer support.", humanities: "Languages, writing, teaching and history.",
  law: "Contracts, compliance and public policy.", medicine: "Doctors, nurses, pharmacy and public health.",
};

export const cards: Card[] = [
  // Our own maps
  { id: "everyday", kind: "map", title: "Use AI every day", by: "FreeSkills", big: "6", line: "Six short lessons. Each one finishes a real task from your week.", href: "/roles/everyday-ai/", goals: ["work", "proof", "build", "earn"], code: "no", hours: 1 },
  { id: "everyday-code", kind: "map", title: "Use AI every day", by: "FreeSkills", big: "6", line: "Planning, documents, spreadsheets and research, with less effort.", href: "/roles/everyday-ai/", goals: ["work"], code: "yes", hours: 1 },
  { id: "subjects", kind: "map", title: "Study people and ideas with AI", by: "FreeSkills", big: "50", line: "Psychology, history, philosophy, languages, arts and more. Learn to think with AI, and to catch it when it is wrong.", href: "/fields/humanities/", fields: ["humanities"], goals: ["work", "build", "proof", "earn"], hours: 1 },
  ...fields.map((f): Card => ({ id: `field-${f.id}`, kind: "map", title: `Test AI in ${f.name.toLowerCase()}`, by: "FreeSkills", big: "5", line: f.line, href: `/fields/${f.id}/${f.id === "humanities" ? "#map" : ""}`, fields: [f.id], goals: ["earn", "work", "proof"], hours: 3 })),
  { id: "open-source", kind: "map", title: "Get your first pull request merged", by: "FreeSkills", big: "4", line: "Read a big codebase, choose real work and write messages people answer.", href: "/roles/open-source/", code: "yes", goals: ["proof", "build"], hours: 3 },
  { id: "harness", kind: "map", title: "Build an AI agent", by: "FreeSkills", big: "4", line: "The loop, the tools, permissions and long tasks, with code that runs.", href: "/roles/agent-harness-engineer/", code: "yes", goals: ["build", "earn"], hours: 3 },
  { id: "evals", kind: "map", title: "Become an eval engineer", by: "FreeSkills", big: "4", line: "Measure whether an AI product works, and find out why it fails.", href: "/roles/eval-engineer/", code: "yes", fields: ["tech", "business"], goals: ["earn", "proof"], hours: 3 },
  { id: "rl", kind: "map", title: "Build worlds that train AI", by: "FreeSkills", big: "4", line: "Environments, rewards, and how models cheat them.", href: "/roles/rl-environment-engineer/", code: "yes", fields: ["tech"], goals: ["build", "earn"], hours: 6 },
  { id: "foundations", kind: "map", title: "How AI works, from the first neuron", by: "FreeSkills", big: "21", line: "Twenty-one modules, for people who want to understand all of it.", href: "/foundations/", code: "yes", fields: ["tech"], goals: ["build", "proof"], hours: 6 },
  { id: "customer", kind: "map", title: "Find your first paying customer", by: "FreeSkills", big: "6", line: "Six steps, and most of them happen away from the screen.", href: "/earn/", goals: ["earn", "build"], hours: 3 },

  // Certificates
  { id: "fluency", kind: "certificate", title: "AI Fluency: framework and foundations", by: "Anthropic", line: "What to hand to AI, how to describe it and how to judge the result. 14 lessons and a completion badge.", href: "https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency", goals: ["proof", "work"], hours: 3, checked: c },
  { id: "elements", kind: "certificate", title: "Elements of AI", by: "University of Helsinki", line: "What AI is and what it means for your life. No maths and no code.", href: "https://www.elementsofai.com/", code: "no", goals: ["proof", "work"], hours: 3, note: "The course is free. Its home page does not mention the certificate, so check the terms first.", checked: c },
  { id: "educators", kind: "certificate", title: "Generative AI for Educators", by: "Google", line: "Plan lessons and adapt material with AI. Ends with a certificate.", href: "https://grow.google/ai-for-educators/", fields: ["humanities"], goals: ["proof", "work"], hours: 1, note: "Made for middle and high school teachers.", checked: c },
  { id: "hubspot", kind: "certificate", title: "Digital Marketing Certification", by: "HubSpot Academy", line: "Content, search, email and ads. Listed at about three hours.", href: "https://academy.hubspot.com/courses/digital-marketing", fields: ["business"], goals: ["proof", "work"], hours: 1 },
  { id: "who", kind: "certificate", title: "Ethics and governance of AI for health", by: "World Health Organization", line: "Six principles, liability and rules. Listed at about 3.5 hours.", href: "https://www.who.int/teams/digital-health-and-innovation/harnessing-artificial-intelligence-for-health", fields: ["medicine"], goals: ["proof", "work"], hours: 1, note: "Look under Online courses on this WHO page. Check the certificate terms there." },
  { id: "wipo", kind: "certificate", title: "General course on intellectual property", by: "WIPO, a United Nations agency", line: "Copyright, patents and trademarks, with a final exam. About 55 hours.", href: "https://www.wipo.int/en/web/wipo-academy/programs/ip-elearning/index", fields: ["law"], goals: ["proof"], hours: 6, note: "Runs in sessions. The 2026 session is closed, so look for the 2027 dates of DL-101.", checked: c },
  { id: "helsinki-ethics", kind: "certificate", title: "The Ethics of AI", by: "University of Helsinki", line: "Who is responsible, what is fair and who decides. At your own pace.", href: "https://ethics-of-ai.mooc.fi/", fields: ["humanities", "law"], goals: ["proof", "work"], hours: 3, note: "Check the certificate terms on the course page.", checked: "2026-12-25" },
  { id: "rws", kind: "certificate", title: "Linguistic AI Certification", by: "RWS, a translation company", line: "How to correct machine translation, and what AI changes in language work.", href: "https://www.rws.com/insight/latest-linguistic-ai-certification-training-is-live/", fields: ["humanities"], goals: ["proof", "earn", "work"], hours: 3, note: "Free. Made for translators and language students.", checked: "2026-12-27" },
  { id: "hf-agents", kind: "certificate", title: "AI Agents Course", by: "Hugging Face", line: "Build agents with three frameworks and finish with a test your agent must pass.", href: "https://huggingface.co/learn/agents-course/unit0/introduction", code: "yes", goals: ["proof", "build"], hours: 3 },
  { id: "kaggle", kind: "certificate", title: "Kaggle Learn", by: "Kaggle, by Google", line: "Short courses in Python, Pandas and machine learning, done in the browser.", href: "https://www.kaggle.com/learn", code: "yes", goals: ["proof", "work"], hours: 1, checked: c },
  { id: "cs50ai", kind: "certificate", title: "CS50: Introduction to AI with Python", by: "Harvard", line: "Seven weeks of projects, from search to language.", href: "https://cs50.harvard.edu/ai/", code: "yes", fields: ["tech"], goals: ["proof", "build"], hours: 6 },

  // Hackathons. Each one leaves by itself after its last day.
  { id: "ghw-beginners", kind: "hackathon", title: "Global Hack Week: Beginners", by: "Major League Hacking", big: "8 Jan", line: "A week of small challenges and live sessions, online.", href: "https://ghw.mlh.com/", goals: ["build", "proof"], hours: 1, note: "Free, for anyone, anywhere. Ends on 15 January 2027.", until: "2027-01-15", checked: c },
  { id: "ghw-agents", kind: "hackathon", title: "Global Hack Week: Agents", by: "Major League Hacking", big: "5 Feb", line: "The same format, with a week of building AI agents.", href: "https://ghw.mlh.com/", code: "yes", goals: ["build", "proof"], hours: 1, note: "Free, for anyone, anywhere. Ends on 11 February 2027.", until: "2027-02-11", checked: c },
  { id: "developerweek", kind: "hackathon", title: "DeveloperWeek 2027 Hackathon", by: "DevNetwork, on Devpost", big: "25 Jan", line: "Solve a challenge set by a sponsor. You can join online.", href: "https://developerweek-2027-hackathon.devpost.com/", code: "yes", goals: ["build", "earn"], hours: 6, note: "Adults only. Ends on 11 February 2027.", until: "2027-02-11", checked: c },
  { id: "hackground", kind: "hackathon", title: "HackGround India 2.0", by: "TechHybr, on Unstop", big: "15 Jan", line: "Two online rounds, then a final in Delhi NCR. AI, robotics, green tech and more.", href: "https://www.techhybr.com/hackathon.html", code: "yes", goals: ["build", "proof"], hours: 3, note: "For college students in India, in teams of 2 to 4. Register by 15 January 2027.", until: "2027-01-15", checked: c },
  { id: "open-agentic-web", kind: "hackathon", title: "Open Agentic Web Challenge", by: "Cognizant, on Devpost", big: "11 Jan", line: "Build websites that people and AI agents can both use.", href: "https://cognizant-agenticweb.devpost.com/", code: "yes", goals: ["build", "earn"], hours: 3, note: "Adults only. Closes on 11 January 2027.", until: "2027-01-11", checked: c },
  { id: "twilio-voice", kind: "hackathon", title: "Twilio Voice AI Hackathon", by: "Twilio, on Devpost", big: "25 Jan", line: "Build something that people talk to.", href: "https://twilio.devpost.com/", code: "yes", goals: ["build", "earn"], hours: 3, note: "Adults only. Closes on 25 January 2027.", until: "2027-01-25", checked: c },
  { id: "speed-demon", kind: "hackathon", title: "Speed Demon II", by: "Hackathon Raptors", big: "29 Jan", line: "Bring your AI coding agent and race for 48 hours, online.", href: "https://speeddemon.dev/2027/", code: "yes", goals: ["build", "proof"], hours: 6, note: "Free, for ages 18 and over. Alone or up to four people. Ends on 1 February 2027.", until: "2027-02-01", checked: c },

  // Open work where people outside tech are needed. No last day.
  { id: "by-the-people", kind: "join", title: "Type up old letters for the Library of Congress", by: "By the People", line: "Read handwritten pages and turn them into text that everybody can search.", href: "https://crowd.loc.gov/", fields: ["humanities"], goals: ["proof", "build", "work"], hours: 1, note: "Anybody can join, from anywhere." },
  { id: "zooniverse", kind: "join", title: "Help real researchers", by: "Zooniverse", line: "Sort, read and describe material for history, art and science projects.", href: "https://www.zooniverse.org/projects", fields: ["humanities", "medicine"], goals: ["build", "proof"], hours: 1, note: "Ten minutes are enough to begin." },
  { id: "common-voice", kind: "join", title: "Give your language a voice", by: "Mozilla Common Voice", line: "Read sentences aloud, so that computers learn to understand your language.", href: "https://commonvoice.mozilla.org/", fields: ["humanities"], goals: ["build", "earn", "work"], hours: 1, note: "Recordings become public, so read the terms first." },
  { id: "wikipedia", kind: "join", title: "Improve one article in your language", by: "Wikipedia", line: "Add one missing source. It is the best training in checking facts.", href: "https://en.wikipedia.org/wiki/Help:Introduction", fields: ["humanities", "law"], goals: ["proof", "build"], hours: 1, note: "Start with a source, not with a new article." },

  // Real code, explained
  { id: "repo-mini", kind: "repo", title: "A coding agent in about 200 lines", by: "mini-swe-agent, explained", line: "Read the loop that lets AI fix real bugs.", href: "/repos/mini-swe-agent/", code: "yes", goals: ["build"], hours: 1 },
  { id: "repo-micrograd", kind: "repo", title: "How a network learns, in one small file", by: "micrograd, explained", line: "The clearest way to see backpropagation.", href: "/repos/micrograd/", code: "yes", fields: ["tech"], goals: ["build", "proof"], hours: 1 },
  { id: "repo-us", kind: "repo", title: "The code behind this website", by: "FreeSkills, explained", line: "Small enough to finish. A good place for a first pull request.", href: "/repos/freeskills/", code: "yes", goals: ["proof", "build"], hours: 1 },

  // Paid work
  ...fields.map((f): Card => ({ id: `role-${f.id}`, kind: "role", title: `Paid AI work in ${f.name.toLowerCase()}`, by: "All jobs", big: String(count(f.id)), line: three[f.id], href: `/jobs/?field=${f.id}`, fields: [f.id], goals: ["earn"], hours: 1, note: "Examples with advertised pay. They change daily and nothing is guaranteed." })),
  { id: "platforms", kind: "role", title: "Which platform should you trust?", by: "Platform guide", big: "8", line: "What to know about each one before you sign up.", href: "/platforms/", goals: ["earn"], hours: 1, note: "For adults. Some links are referral links, and each one says so." },

  // One good read
  { id: "mit", kind: "read", title: "Less time on short writing tasks", by: "MIT News, a study of 453 professionals", big: "40%", line: "Quality rose too. The researchers expect less in real work, where you must check facts.", href: "https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714", goals: ["work"], hours: 1, checked: c },
  { id: "gdpval", kind: "read", title: "Occupations used to test AI on real work", by: "OpenAI, GDPval", big: "44", line: "See which tasks look like yours.", href: "https://openai.com/index/gdpval", fields: ["business", "tech"], goals: ["work", "earn"], hours: 1, checked: "2026-12-25" },
  { id: "legalbench", kind: "read", title: "Legal reasoning tasks for AI", by: "Stanford and contributors, LegalBench", big: "162", line: "Find the kind of task where AI still fails.", href: "https://hazyresearch.stanford.edu/legalbench", fields: ["law"], goals: ["earn", "work"], hours: 1, checked: "2026-12-25" },
  { id: "healthbench", kind: "read", title: "Physicians wrote the marking rules", by: "OpenAI, HealthBench", big: "262", line: "How doctors decide if an AI answer about health is good.", href: "https://arxiv.org/html/2505.08775v1", fields: ["medicine"], goals: ["earn", "work"], hours: 1, checked: "2026-12-25" },
  { id: "epfl", kind: "read", title: "Languages in one test", by: "EPFL, making AI multicultural", big: "44", line: "Why translating a test is not enough.", href: "https://actu.epfl.ch/news/beyond-translation-making-ai-multicultural/", fields: ["humanities"], goals: ["earn", "work"], hours: 1, checked: "2026-12-25" },

  { id: "guardrails", kind: "read", title: "When AI makes you learn less", by: "A school study, PNAS", line: "Practice went better with a chatbot. The exam went worse, unless the tutor only gave hints.", href: "https://www.pnas.org/doi/10.1073/pnas.2422633122", fields: ["humanities"], goals: ["work", "proof"], hours: 1 },
  { id: "same-stories", kind: "read", title: "Better stories, but more alike", by: "Science Advances", line: "What happens when many writers ask the same machine for ideas.", href: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11244532/", fields: ["humanities"], goals: ["build", "work"], hours: 1, checked: "2026-12-27" },

  // From people who did it, in our words, with a link to theirs
  { id: "first-hackathon", kind: "advice", title: "Apply before you feel ready", by: "Zakaria Haruna, on DEV", line: "He nearly skipped his first hackathon out of self-doubt. A real project taught him more than tutorials.", href: "https://dev.to/zakaria_haruna_b4d3cfd189/my-first-hackathon-experience-what-i-learned-as-a-beginner-developer-2n50", goals: ["build", "proof"], code: "yes", hours: 1, checked: c },
  { id: "one-thing", kind: "advice", title: "Learn in order, and build early", by: "Willy Wijaya, on Medium", line: "Jumping between topics and joining too many contests at once burned him out.", href: "https://medium.com/@willywijaya577/how-i-started-learning-machine-learning-from-scratch-and-what-id-do-differently-b0329a4b8db8", goals: ["build", "proof", "earn"], code: "yes", hours: 1, checked: c },
  { id: "mlh-prepare", kind: "advice", title: "Install your tools the day before", by: "Major League Hacking", line: "Bring loose ideas, not a full plan. Going alone is fine.", href: "https://www.mlh.com/how-to-prepare-for-a-hackathon", goals: ["build"], hours: 1, checked: c },
  { id: "customers", kind: "advice", title: "Talk to people before you build", by: "Stripe, your first 10 customers", line: "Practical advice on finding and asking the first ones.", href: "https://stripe.com/guides/atlas/starting-sales", goals: ["earn", "build"], hours: 1, checked: c },
];

export type Answers = { field?: FieldId; code?: "yes" | "no"; goal?: Goal; hours?: 1 | 3 | 6 };

export const fits = (x: Card, a: Answers) =>
  (!a.field || !x.fields || x.fields.includes(a.field)) && (!a.code || !x.code || x.code === a.code) &&
  (!a.goal || x.goals.includes(a.goal)) && (!a.hours || x.hours <= a.hours);

/** A short plan: best matches first, never more than two of a kind, and one map to start with. */
export function plan(all: Card[], a: Answers): Card[] {
  const size = a.hours === 1 ? 5 : a.hours === 3 ? 7 : 9;
  const score = (x: Card) => (a.goal ? 6 - x.goals.indexOf(a.goal) * 2 : 0) + (x.fields ? 1.5 : 0) + (x.hours === a.hours ? 1 : 0) + (x.id === "everyday" && a.goal === "work" ? 3 : 0) + (x.id === "subjects" ? 4 : 0);
  const best = (list: Card[]) => list.sort((x, y) => score(y) - score(x));
  const anyTime = best(all.filter((x) => fits(x, { ...a, hours: undefined })));
  // Maps have no deadline, so little time never rules one out. Longer courses only fill a plan that is too short.
  const inTime = anyTime.filter((x) => fits(x, a)), good = [...inTime, ...(inTime.length < 5 ? anyTime.filter((x) => !inTime.includes(x)) : [])];
  const first = anyTime.find((x) => x.kind === "map"), out = first ? [first] : [], used: Partial<Record<Kind, number>> = { map: first ? 1 : 0 };
  for (const most of [1, 2]) for (const x of good) {
    if (out.length >= size || out.includes(x) || (used[x.kind] ?? 0) >= most) continue;
    out.push(x); used[x.kind] = (used[x.kind] ?? 0) + 1;
  }
  return out;
}
