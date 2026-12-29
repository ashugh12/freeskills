---
name: learn-frontend
description: Teaches the skills of the job "frontend engineer". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Frontend engineer

Build the part that people see and touch. A normal day: Turn a design into a page that is fast, works on every screen and is easy to use.

From FreeSkills, free and open source: https://thefreeskills.com/tech/frontend/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. HTML and CSS for beginners, freeCodeCamp, YouTube: https://www.youtube.com/watch?v=dX8396ZmSPk
   About 3 days, two hours a day. Must take: Page structure and real HTML elements; Links, images and forms; One page that is online. Leave for later: Every tag. Look them up.
2. Learn CSS, Google, web.dev: https://web.dev/learn/css
   About 3 days, two hours a day. Must take: Box model; Flexbox and grid; One page that works on a phone. Leave for later: Blend modes, counters and clipping.
3. The modern JavaScript tutorial, javascript.info: https://javascript.info/
   About 5 days, two hours a day. Must take: Values, functions, arrays and objects; Events and changing the page; Promises, async and fetch. Leave for later: Classes in depth, prototypes, regular expressions.

## What to read in the documentation

### CSS, by Google
- Box model (https://web.dev/learn/css/box-model): Why things have the size they have
- The cascade (https://web.dev/learn/css/the-cascade): Why your rule did not win
- Flexbox (https://web.dev/learn/css/flexbox): A row or a column
- Grid (https://web.dev/learn/css/grid): Rows and columns together
- Container queries (https://web.dev/learn/css/container-queries): Parts that fit their place
- Skip for now: Blend modes, counters and clipping

### JavaScript
- Functions (https://javascript.info/function-basics): The first tool
- Array methods (https://javascript.info/array-methods): Map, filter, reduce
- Closure (https://javascript.info/closure): A favourite in interviews
- Event delegation (https://javascript.info/event-delegation): One listener for many
- Async and await (https://javascript.info/async-await): Waiting without freezing
- Event loop (https://javascript.info/event-loop): Who runs first
- Skip for now: Prototypes in depth, Proxy, BigInt

### React
- Your first component (https://react.dev/learn/your-first-component): A piece of the screen
- State: a component's memory (https://react.dev/learn/state-a-components-memory): What the screen remembers
- Rendering lists (https://react.dev/learn/rendering-lists): And why keys matter
- Sharing state between components (https://react.dev/learn/sharing-state-between-components): Move it up
- You might not need an effect (https://react.dev/learn/you-might-not-need-an-effect): Read it before useEffect becomes a habit
- Skip for now: Reducers and refs, until your state hurts

### Tailwind CSS
- Styling with utility classes (https://tailwindcss.com/docs/styling-with-utility-classes): The idea
- Hover, focus and other states (https://tailwindcss.com/docs/hover-focus-and-other-states): Style each state
- Responsive design (https://tailwindcss.com/docs/responsive-design): Start with the phone
- Theme variables (https://tailwindcss.com/docs/theme): Your own colours and type
- Skip for now: The list of every class. Search it when you need one

### Next.js
- Creating layouts and pages (https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages): How a file becomes a page
- Navigating between pages (https://nextjs.org/learn/dashboard-app/navigating-between-pages): Links that feel instant
- Fetching data (https://nextjs.org/learn/dashboard-app/fetching-data): Asking for data on the server
- Static and dynamic rendering (https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering): When the HTML is made
- Handling errors (https://nextjs.org/learn/dashboard-app/error-handling): What people see when it fails
- Skip for now: Authentication, until a real user needs it

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Understand it
I want to make [what are you making], for [who is it for]. Today this goes wrong: [what goes wrong today].

Do not design or write code yet. Act as a product designer and interview me. Ask one question at a time, eight at most. Ask about the moment they open it, what they do now, what they are afraid of, and how we will know it worked.

Then give me: the need in one sentence, three things we will not build, and the riskiest thing we are assuming.

Check: Can you say the need in one sentence without using the word app?

### 2. Plan the path
Based on my answers, plan [what are you making]. The one action is: [what is the one action].

1. List every step from opening the page to being done. Remove steps that do not change the result.
2. List the screens we really need. Three at most for the first version.
3. For each screen: its one job, its real words, and its states (empty, loading, error, done).
4. List the data we need, and which of it is personal.

It must never [what must it never do]. Write no code. Wait for my changes.

Check: Did it get shorter? If you removed nothing, look again.

### 3. Choose the look
Give me three visual directions for [what are you making]. The feeling I want is [what object or place should it feel like]. One direction may use it directly, the other two must come from different real objects that [who is it for] would know.

For each: four to six colours with hex values and a job for each, one typeface and why, the layout idea in one sentence, how things move and how heavy they feel, and one memorable detail.

Do not use purple or blue gradients, rows of three identical cards, small capital labels above headings, one coloured word in a headline, fade-up on scroll, emoji as icons, or invented numbers and quotes.

Say which direction is the most expected. Then build a small style sheet page for the one I choose.

Check: Would a friend recognise it with the logo covered?

### 4. Build one slice
Build only the path for this action: [what is the one action]. Use the direction I chose and put its choices in one tokens file.

Use Next.js, TypeScript and Tailwind CSS, unless you can explain why something simpler is better.
Use real HTML elements, labels on every field, and visible keyboard focus.
Build every state: empty, loading, error, long text and done.
Animate only transform and opacity, and respect prefers-reduced-motion.
It must work at 360px wide.

First show the file list and wait. After building, tell me how to run it, what you did not test, and which file I should read first.

Check: Try it on your phone with one hand and slow internet.

### 5. Criticise it
Here are screenshots of [what are you making] at 360px and 1280px. Be a strict design lead who cares about [who is it for].

List the seven weakest things, worst first. For each one: what the person feels, the cause, and the smallest fix. Then check it against this feeling: [what object or place should it feel like]. Name any part that could belong to any other product.

Do not change anything until I choose. After the fixes, remove one decoration that does nothing.

Check: Give it to one real person. Say nothing for two minutes.

### 6. Get it found
Prepare [what are you making] for launch.

1. Make sure the main words and links are in the HTML without JavaScript. Show me how to check.
2. Write a title and description for each page, and one share image.
3. Add a sitemap, a canonical link and robots.txt that allows search. Ask me about AI training bots.
4. Add structured data only for what is visible on the page.
5. Give every control a clear name, so screen readers and AI agents can use it.
6. Test it: main content under 2.5 seconds on a slow phone, answers a tap under 200 milliseconds, nothing jumps.

Give me a list of what passed, what failed, and what you could not test.

Check: Search for it in a week. Then ask an AI about the problem it solves.

## Open source to add to

- Excalidraw (https://github.com/excalidraw/excalidraw): A whiteboard that looks hand-drawn. React and canvas. Run it, draw, and repair one small thing.
- MDN Web Docs (https://github.com/mdn/content): The reference every web developer opens. Improve an explanation you had to read twice.
- p5.js (https://github.com/processing/p5.js): Creative coding for artists and beginners. Kind to first-timers. Read its contributor guide.
- Gutenberg (https://github.com/WordPress/gutenberg): The React editor inside WordPress. A small interface or accessibility issue.

## Practice, 15 minutes a day

- Copy one small detail from a site you like: a button, a menu, a card.
- Use a page with the keyboard only. Note what breaks and why.
- Read one MDN page about a CSS property you never use, and try it.
- Run Lighthouse on any site and fix or explain one warning.
- Rebuild a component you made last week in half the code.
