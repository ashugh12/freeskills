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
export const dailies: Record<string, readonly string[]> = { everyone, ...Object.fromEntries(skills.map((k) => [k.slug, k.daily])) };
