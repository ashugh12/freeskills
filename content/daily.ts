import { skills } from "./skills";

/** For people outside tech: fifteen minutes with an AI, on their own work. */
const everyone = [
  "Take one long email you got today. Ask an AI for the three things it wants from you. Did it miss one?",
  "Ask an AI to explain one rule of your work to a new colleague. Correct what is wrong.",
  "Write down one task you repeat every week. Ask an AI to turn it into a checklist.",
  "Ask an AI a question you know the answer to. Find its first mistake.",
  "Give an AI a paragraph you wrote. Ask only for the weakest sentence, and why.",
  "Ask for the strongest argument against your last decision. Write one line in reply.",
  "Take a table from your work, without names. Ask what stands out, then check one number yourself.",
  "Ask the same question twice in different words. Compare the two answers.",
  "Ask an AI for a source. Open it and see if it says what the AI claimed.",
  "Turn your notes from today into five lines for someone who was not there.",
];
/** For people who study or teach people, words and ideas. */
const humanities = [
  "Take one line of a poem you know by heart. Which word would you never change? Ask an AI to replace it. What was lost?",
  "Ask an AI for three quotes by a thinker you like. Find one of them in a real text.",
  "Translate a sentence that only your family says. Give it to an AI. What did it miss?",
  "Look at one photo from home for five minutes. Write ten things before you ask anybody anything.",
  "Explain the idea of your last class to somebody at home. Where did you get stuck?",
  "Take an opinion you are sure of. Ask an AI for the best case against it. Answer in two sentences.",
  "Ask an older person: what did this street look like when you were ten? Write down their exact words.",
  "Find one number in the news. Who counted it, and how?",
  "Ask an AI about a festival in your town. Correct it.",
  "Read one page aloud. Mark each place where you stumble.",
  "Describe a cup as if it were found in a thousand years. What would people get wrong?",
  "Ask an AI to ask you five questions about something you are studying. Answer without notes.",
];
export const dailies: Record<string, readonly string[]> = { everyone, humanities, ...Object.fromEntries(skills.map((k) => [k.slug, k.daily])) };
