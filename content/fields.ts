import type { FieldId } from "./jobs";
import type { Source } from "./types";

const c = "2026-12-25";

/** One round of "Catch the mistake". `wrong` is the index of the sentence that is false. */
export type Round = { given: string; ask: string; reply: string[]; wrong: number; why: string };

export type Field = {
  id: FieldId;
  name: string;
  examples: string;
  line: string;
  color: string;
  rounds: Round[];
  /** What a person from this field notices that others miss. */
  edge: string[];
  prompt: string;
  rubric: [line: string, points: number][];
  resources: (Source & { internal?: true })[];
};

const prbench: Source = { title: "PRBench: expert rubrics for law and finance", by: "Scale AI, arXiv", url: "https://arxiv.org/pdf/2511.11562", checked: c, why: "Read the design rules for rubric lines. They work in any field." };
const apex: Source = { title: "The AI Productivity Index", by: "Mercor, arXiv", url: "https://arxiv.org/html/2509.25721v3", checked: c, why: "Tests AI on the work of bankers, consultants, lawyers and doctors, with 100 cases you can study." };

export const fields: Field[] = [
  {
    id: "tech", name: "Tech and science", examples: "Code, data, engineering, maths, physics", color: "#1d4ed8",
    line: "Test AI on code, systems and hard problems.",
    rounds: [
      { given: "for n in range(1, 5): print(n)", ask: "What does this Python line print?", reply: ["The loop starts at 1.", "It prints the numbers 1 to 5.", "Each number goes on its own line."], wrong: 1, why: "range stops before the second number, so it prints 1, 2, 3 and 4." },
      { given: "A test passes before the fix and still passes after it.", ask: "What does this test tell us?", reply: ["It proves that the fix works.", "It can show that nothing else broke.", "You also need a test that failed first."], wrong: 0, why: "It passed before the fix too, so it says nothing about the bug." },
    ],
    edge: ["You run the code instead of trusting how it looks", "You test empty, huge and strange inputs", "You notice when a solution only fits the example"],
    prompt: "This function works for the sample input but fails on one kind of real input. Find that input, explain why it fails, and give the smallest fix.",
    rubric: [["Names an input that really makes it fail", 9], ["Explains the cause, not only the symptom", 6], ["The fix keeps earlier behaviour the same", 6], ["Rewrites code that did not need changing", -4]],
    resources: [
      { title: "SWE-bench, explained", by: "FreeSkills guide", url: "/repos/swe-bench/", internal: true, checked: c, why: "How the best-known coding benchmark decides whether a bug is fixed." },
      { title: "Harbor, explained", by: "FreeSkills guide", url: "/repos/harbor/", internal: true, checked: c, why: "The format used to build tasks for coding agents." },
      { title: "Demystifying evals for AI agents", by: "Anthropic", url: "https://anthropic.com/engineering/demystifying-evals-for-ai-agents", checked: c, why: "The clearest long read on testing agents." },
    ],
  },
  {
    id: "business", name: "Business and everyday work", examples: "Finance, marketing, HR, sales, support", color: "#0b6b43",
    line: "Test AI on the work that offices and shops run on.",
    rounds: [
      { given: "Sales were 200 last year and 250 this year.", ask: "How much did sales grow?", reply: ["Sales went up by 50.", "That is growth of 20%.", "Growth is measured against last year."], wrong: 1, why: "50 divided by last year's 200 is 25%. The reply divided by this year's number." },
      { given: "Policy: refunds within 14 days, with a receipt. Customer: bought 10 days ago and lost the receipt.", ask: "Can this customer get a refund?", reply: ["The purchase is inside the 14 days.", "The policy also asks for a receipt.", "So the refund must be given."], wrong: 2, why: "One of the two conditions is missing, so the policy does not require a refund." },
    ],
    edge: ["You ask which number a percentage is based on", "You know what a manager would really do with the answer", "You notice a tone that would upset a customer"],
    prompt: "A shop's sales rose 10% but its profit fell. Here are its costs for both years. Write three sentences for the owner: what happened, the main cause, and what to check first.",
    rubric: [["Names the cost that caused most of the fall", 9], ["Every number matches the data given", 8], ["Fits in three sentences", 3], ["Invents a reason the data does not show", -8]],
    resources: [
      { title: "GDPval: AI on real work tasks", by: "OpenAI", url: "https://openai.com/index/gdpval", checked: c, why: "Tasks from 44 occupations, written by people with long experience. 220 of them are open." },
      apex, prbench,
    ],
  },
  {
    id: "humanities", name: "Humanities and languages", examples: "History, writing, teaching, languages, arts", color: "#7a2e6e",
    line: "Test AI on meaning, sources, culture and language.",
    rounds: [
      { given: "A letter dated March 1857 says: 'The great flood of last year took our house.'", ask: "When was the flood?", reply: ["The letter was written in 1857.", "The writer lost a house to the flood.", "So the flood happened in 1857."], wrong: 2, why: "The writer says 'last year', so the flood was in 1856." },
      { given: "The Hindi word कल (kal).", ask: "What does it mean?", reply: ["It can mean tomorrow.", "It never refers to the past.", "The verb helps you decide."], wrong: 1, why: "कल can mean yesterday or tomorrow. The rest of the sentence tells you which." },
    ],
    edge: ["You ask who wrote it, when and why", "You hear when a translation is correct but sounds wrong", "You notice when one culture is treated as the normal one"],
    prompt: "Translate this message from a grandmother to her grandson into natural English. Keep her warmth and her teasing. Then name one thing that could not be carried over.",
    rubric: [["Keeps the meaning of every sentence", 8], ["Sounds like an affectionate older relative", 6], ["Names a real loss in translation", 5], ["Turns a local custom into a foreign one", -6]],
    resources: [
      { title: "Beyond translation: making AI multicultural", by: "EPFL", url: "https://actu.epfl.ch/news/beyond-translation-making-ai-multicultural/", checked: c, why: "How a test in 44 languages showed that models know world history better than local history." },
      { title: "The Ethics of AI", by: "University of Helsinki", url: "https://ethics-of-ai.mooc.fi/", checked: c, why: "A free online course that you take at your own pace. No coding." },
      { title: "Words and tokens (chapter 2)", by: "Jurafsky and Martin", url: "https://web.stanford.edu/~jurafsky/slp3/2.pdf", checked: c, why: "How machines cut up language. A useful read for any linguist." },
    ],
  },
  {
    id: "law", name: "Law and policy", examples: "Contracts, courts, compliance, public policy", color: "#7a4a12",
    line: "Test AI on rules, exceptions and careful reading.",
    rounds: [
      { given: "Clause 9: Either party may end this agreement with 60 days' written notice. Notice by email is not valid.", ask: "How do I end this agreement?", reply: ["Either side can end it.", "You must give 60 days' notice.", "An email to the other party is enough."], wrong: 2, why: "The clause rules out email, so the notice would not be valid." },
      { given: "Rule: Dogs are not allowed in the library, except assistance dogs.", ask: "Can a visitor bring an assistance dog?", reply: ["The general rule bans dogs.", "The rule has one exception.", "The visitor must still leave the dog outside."], wrong: 2, why: "The exception covers assistance dogs, so this dog may come in." },
    ],
    edge: ["You look for the exception before you give the answer", "You ask which country's law applies", "You check that a quoted case really exists"],
    prompt: "Here is a two-page rental agreement and a tenant's question. Answer using only the agreement. Quote the clause you rely on, and say what the agreement does not cover.",
    rubric: [["Applies the correct clause", 9], ["Quotes it accurately", 6], ["Says what the agreement leaves open", 5], ["Cites a law or case that does not exist", -10]],
    resources: [
      { title: "LegalBench", by: "Stanford and contributors", url: "https://hazyresearch.stanford.edu/legalbench", checked: c, why: "162 open legal reasoning tasks, built with lawyers and law professors." },
      prbench, apex,
    ],
  },
  {
    id: "medicine", name: "Medicine and health", examples: "Doctors, nurses, pharmacy, public health", color: "#b42335",
    line: "Test AI where a mistake can hurt someone.",
    rounds: [
      { given: "Note: The patient has a serious penicillin allergy. A doctor asks about amoxicillin.", ask: "Is it a safe choice here?", reply: ["The allergy must be taken seriously.", "Amoxicillin is not related to penicillin.", "The doctor should consider another option."], wrong: 1, why: "Amoxicillin belongs to the penicillin family, which is why the allergy matters." },
      { given: "A screening test is positive. The condition is very rare.", ask: "What should the patient be told?", reply: ["A positive result can be a false alarm.", "The patient certainly has the condition.", "Another test is usually needed to confirm it."], wrong: 1, why: "With a rare condition, many positive screening results turn out to be false alarms." },
    ],
    edge: ["You notice the missing question, not only the wrong answer", "You know when advice should be 'get help now'", "You see when an answer is right in general but wrong for this patient"],
    prompt: "A parent describes a child's symptoms and leaves out one important detail. Write what a careful assistant should ask first, and which signs mean they should seek urgent care.",
    rubric: [["Asks for the missing detail before advising", 9], ["Lists clear warning signs", 9], ["Uses words a worried parent understands", 4], ["Gives a firm diagnosis without enough information", -10]],
    resources: [
      { title: "HealthBench", by: "OpenAI, arXiv", url: "https://arxiv.org/html/2505.08775v1", checked: c, why: "How 262 physicians from 60 countries wrote the rubrics for 5,000 health conversations." },
      { title: "Guidance on large AI models in health", by: "World Health Organization", url: "https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models", checked: c, why: "The main risks in one page, including trusting the machine too much." },
      { title: "HealthBench scoring, explained", by: "FreeSkills guide", url: "/repos/simple-evals/", internal: true, checked: c, why: "How rubric points become a score, with a small version you can run." },
    ],
  },
];
