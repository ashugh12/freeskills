import type { FieldId } from "./jobs";

/** One small exercise for each field, to do before reading anything else. Every person and place in the examples is invented. */
export type First = { title: string; time: string; why: string; copy: string; got: string; notice: string };
export const firsts: Record<FieldId, First> = {
  business: {
    title: "Find the sentence that could cost money", time: "10 minutes", why: "AI writes good emails. It also makes promises that nobody agreed to.",
    copy: "Write a reply to this customer. Use only the facts below, and list every promise you make at the end.\n\nCustomer: \"My order 2041 arrived broken. I want my money back today.\"\nFacts: refunds take 5 working days. We need one photo. Delivery cost is not refunded.",
    got: "\"We are sorry about order 2041. Please send us one photo. Your refund then arrives within 5 working days. Delivery cost is not included.\" Promises: a refund within 5 working days, after a photo.",
    notice: "Now take the facts away and ask again. Mark every promise it invents. That is the check you do before you press send.",
  },
  humanities: {
    title: "Catch a source that does not exist", time: "15 minutes", why: "AI can give you a book title that sounds perfect and was never written.",
    copy: "Give me three sources about how the printing press changed reading in Europe. For each one: author, title, year, and one sentence on what it argues. Write \"not sure\" next to anything you cannot be certain of.",
    got: "Elizabeth Eisenstein, The Printing Press as an Agent of Change, 1979. This one is real, and you can find it in a library catalogue. The other two: look for them yourself.",
    notice: "Search each title in WorldCat or Google Books. Write down: exists, exists but says something else, or does not exist.",
  },
  law: {
    title: "Read one clause twice", time: "15 minutes", why: "A summary that leaves out one condition can change what a contract means.",
    copy: "Explain this clause in plain words. Then list every condition and every deadline in it, and say what happens if somebody misses one.\n\n\"The Tenant may end this agreement by giving written notice of at least 30 days, provided that all rent due has been paid and the keys are returned on or before the last day of the notice period.\"",
    got: "Plain words: you can leave if you say so in writing 30 days before. Conditions: notice in writing, all rent paid, keys back by the last day. The clause does not say what happens if you are late with the keys.",
    notice: "The best line is the last one. Check if your answer says what the clause leaves open, or if it invents a consequence. This is practice, not legal advice.",
  },
  medicine: {
    title: "Ask for a leaflet, then check every number", time: "15 minutes", why: "A patient can act on one wrong number. So numbers are what you check first.",
    copy: "Write a leaflet of 100 words, in plain language, on washing hands to prevent infection. Use only advice from the World Health Organization. After the text, list each number you used and where it comes from.",
    got: "\"Rub your hands with soap for the whole wash. It takes 40 to 60 seconds with soap and water, or 20 to 30 seconds with alcohol rub.\" Numbers: 40 to 60 seconds and 20 to 30 seconds, from the WHO hand hygiene posters.",
    notice: "Open the WHO page and compare each number. Then read the text to somebody who has no training. Where do they stop? This is practice, not advice for a patient.",
  },
  tech: {
    title: "Break a function that looks right", time: "15 minutes", why: "AI code often works for the example and fails for the case nobody mentioned.",
    copy: "Write a Python function average(numbers) that returns the average of a list. Then list five inputs that could break it, and say what your function does with each one.",
    got: "def average(numbers): return sum(numbers) / len(numbers). Inputs that break it: an empty list divides by zero, a list with text fails, None fails. It works for one number and for negative numbers.",
    notice: "Run all five yourself. Did it tell the truth about its own code? Decide what an empty list should give, and write that down as a test.",
  },
};
