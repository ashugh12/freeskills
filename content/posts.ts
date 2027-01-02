/** What to post, by what the reader needs to hear. The sentences are our own. {thing} and {person} are filled in by the visitor. */
export type Post = { id: string; name: string; goal: 0 | 1 | 2; what: string; line: string; care: string };
export const goals: [name: string, line: string][] = [
  ["Get noticed", "They do not know you yet. Give them something to think about, and sell nothing."],
  ["Earn trust", "They know you, and wonder if it is true. Show real things, with numbers and names you may use."],
  ["Get a yes", "They are nearly sure. Answer the last question, clearly and without pressure."],
];
export const posts: Post[] = [
  { id: "opinion", name: "A strong opinion", goal: 0, what: "Say what you believe and most others do not. Then give your reason.", line: "Most {person} do not leave {thing} because it is hard. They leave because nobody told them what comes next.", care: "Believe it yourself. A false fight costs trust." },
  { id: "myth", name: "A myth", goal: 0, what: "Take something everybody repeats, and show what is really true.", line: "“You need talent for {thing}.” I looked at ten people who got good. None of them began with it.", care: "Name your source if you correct a fact." },
  { id: "mistake", name: "A mistake", goal: 0, what: "Describe one error you see often, and how to repair it today.", line: "The mistake I see most in {thing}: starting with the tool and not with the problem.", care: "Laugh at the mistake and never at the person." },
  { id: "first-step", name: "A first step", goal: 0, what: "One small thing that a beginner can do in ten minutes.", line: "New to {thing}? Skip the course today. Do this one thing first.", care: "Try it with a real beginner before you post." },
  { id: "inside", name: "A look inside", goal: 0, what: "Something that people in your field know, and nobody outside does.", line: "Nobody tells {person} this about {thing}: the boring part is where the quality comes from.", care: "Nothing confidential, and no names of customers." },
  { id: "funny", name: "Something funny", goal: 0, what: "A small moment that your readers know from their own day.", line: "Day 1 of {thing}: “How hard can it be?” Day 2: I have 41 open tabs.", care: "One joke. Do not explain it." },
  { id: "story", name: "A short story", goal: 0, what: "One moment, one problem, one change. Begin in the middle.", line: "It was 11 at night, and I was about to give up {thing} for good.", care: "It must have happened. Invented stories get found out." },
  { id: "honest", name: "An uncomfortable truth", goal: 0, what: "Something true that people avoid, said kindly.", line: "{thing} will not change your life in 30 days. In 300 it might.", care: "Also say what to do about it." },
  { id: "case", name: "One case from start to end", goal: 1, what: "The problem, what you did, what came out. In that order.", line: "She had no time and a small budget. Here is how we did {thing} in four weeks.", care: "Ask for permission, and say what did not work." },
  { id: "before-after", name: "Before and after", goal: 1, what: "Two pictures or two numbers, and the step between them.", line: "Left: {thing} in January. Right: today. The difference is one habit.", care: "Same light, same size. Do not make the first one look worse." },
  { id: "compare", name: "A fair comparison", goal: 1, what: "Two ways side by side, with a clear answer for whom each is right.", line: "Two ways into {thing}, free and paid. I tried both for a month. It depends on one question.", care: "Say where the other one is better." },
  { id: "behind", name: "Behind the scenes", goal: 1, what: "Show the messy middle: a sketch, a plan, a failed try.", line: "My first seven tries at {thing}, in one picture. Number 5 is the one I hide.", care: "Look at the background for private things." },
  { id: "how-to", name: "How to do it", goal: 1, what: "The exact steps, so clear that they can do it without you.", line: "How I do {thing}, in five steps. Save this for the weekend.", care: "Leave nothing out to sell it later." },
  { id: "words", name: "In their words", goal: 1, what: "What a real person said, and what was behind it.", line: "“I finally understand {thing}.” That message took six months of work.", care: "Only real words, with permission. Never write one yourself." },
  { id: "numbers", name: "Results with numbers", goal: 1, what: "What changed, over how long, for how many people.", line: "12 {person} tried {thing} for 30 days. 7 went on. Here is what the others said.", care: "Show the whole number, and not only the best one." },
  { id: "offer", name: "A clear offer", goal: 2, what: "What it is, for whom, what it costs and how to begin.", line: "I help {person} with {thing}. Four weeks, one price, and we begin on Monday.", care: "One offer in a post. Put the price in." },
  { id: "show-it", name: "Show it working", goal: 2, what: "Use it in front of people, from start to end.", line: "60 seconds of {thing}, without cuts. Watch what happens at second 40.", care: "No tricks. If it takes longer, say so." },
  { id: "review", name: "An honest review", goal: 2, what: "What somebody liked, what they did not, and for whom it fits.", line: "Four stars for our help with {thing}. The missing one is fair, and here is why.", care: "Say so if you paid for it. In many countries that is the law." },
  { id: "worry", name: "Answer a worry", goal: 2, what: "Take the doubt you hear most, and answer it openly.", line: "“I have no time for {thing}.” Then do not buy it. Do this for five minutes first.", care: "Take the worry seriously. Do not argue it away." },
  { id: "deadline", name: "A real deadline", goal: 2, what: "Tell people about an end that truly exists, and why.", line: "We take 8 {person} for {thing}, because I answer every question myself. 3 places are left.", care: "Only if it is true. False hurry is a trick, and people notice." },
  { id: "price", name: "Explain the price", goal: 2, what: "What they pay for, what is not in it, and a cheaper way.", line: "What do you pay for when we help you with {thing}? Here is where every part goes.", care: "Do not speak badly of cheaper ones." },
  { id: "promise", name: "A promise", goal: 2, what: "What happens if it does not work for them, in one plain sentence.", line: "If {thing} is not for you after 14 days, you get your money back. No questions.", care: "Keep it each time, or do not write it." },
  { id: "why-us", name: "Why you", goal: 2, what: "The one thing that you do and others do not. With proof.", line: "There are a hundred people who teach {thing}. I am the one who also shows my failures.", care: "One reason. Five reasons sound like none." },
];
export const ask = (thing: string, person: string) => `Help me plan two weeks of posts about ${thing} for ${person}.

1. Ask me three questions first, one at a time: what really happened to me with ${thing}, what people ask me most, and what I want them to do.
2. Suggest six posts: three to get noticed, two to earn trust, one to get a yes. Say for each which kind it is and what real thing from my answers it uses.
3. When I choose one, write three first lines. Each under 12 words. I pick.
4. Write the post in my own words from my answers. Short sentences. No hashtags unless I ask.

Rules: never invent a story, a number, a customer or a quote. If something is missing, leave a gap in [brackets] and ask me. No false hurry.`;
