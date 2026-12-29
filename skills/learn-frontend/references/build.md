# Frontend engineer: build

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
