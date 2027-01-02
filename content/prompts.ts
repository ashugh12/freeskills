import type { Kind } from "./effects";

/** A finished prompt. Words in {braces} are blanks with an example inside. `uses` are the effects it is made of. */
export type Prompt = { id: string; kind: Kind; name: string; line: string; uses: string[]; blanks: [name: string, example: string][]; text: string };
/** The day we drew the previews, following each prompt. */
export const drawn = "2026-12-31";

const web = "Work as one HTML file with no libraries. It must work on a phone at 360 pixels, with the keyboard, and with reduced motion turned on. In that case, show the finished state without movement.";
const film = (s: number, shape = "1920 by 1080") => `Make it as an HTML animation, ${shape}, ${s} seconds, that I can play in a browser and later render to MP4. Every moment is calculated from the time, so I can jump to any second. Keep all text inside the safe area and on screen long enough to read twice.`;
const check = "Before you finish, look at it at the start, in the middle and at the end. Fix anything that overlaps, is cut off or cannot be read. Then tell me in three lines what I can change.";

export const prompts: Prompt[] = [
  { id: "opening-board", kind: "website", name: "Restaurant opening board", line: "The name flips into place, and a marker underlines the words that matter.", uses: ["split-flap", "highlighter"],
    blanks: [["name", "BRUNCH"], ["line", "Fresh every day until three"], ["words to mark", "until three"], ["main button", "Book a table"]],
    text: `Make the first screen of a website for a small restaurant.

What people see, in this order:
1. The word "{name}" as split-flap text. Each letter sits on its own dark tile with a line through the middle. The tiles flip through a few letters and stop one after another, from left to right, 60 milliseconds apart.
2. Below it, the line "{line}". When the board is still, a marker stroke draws itself behind "{words to mark}" in half a second.
3. One button: "{main button}". Nothing else on the screen.

Look: white page, almost black tiles, one soft violet for the marker. A lot of empty space.

${web}
${check}` },
  { id: "honest-numbers", kind: "website", name: "Three numbers that count", line: "Digits roll up once, when people reach them.", uses: ["number-counter", "scroll-reveal"],
    blanks: [["first number", "2,480 lessons finished"], ["second number", "96 percent said it was clear"], ["third number", "0 to pay"], ["source", "Own survey, December 2026, 212 answers"]],
    text: `Make a section for a website with three numbers side by side.

The numbers:
- {first number}
- {second number}
- {third number}

Movement: each digit is a column that rolls up to its value and slows down at the end, 1.2 seconds in total. The three start 150 milliseconds apart. They start when the section is visible, and only once.

Below them, in small text, write where the numbers come from: "{source}". Do not invent another number.

Look: white, very large thin digits of equal width, one violet line above each number.

${web}
${check}` },
  { id: "steps-that-stack", kind: "website", name: "Steps that stack", line: "Each step slides over the last one while you scroll.", uses: ["sticky-stack", "reading-bar"],
    blanks: [["title", "How we work"], ["step 1", "We listen for an hour"], ["step 2", "We draw three ideas"], ["step 3", "You try one with real people"], ["step 4", "We build it"]],
    text: `Make a page section that explains a process in four cards.

Title: "{title}"
Card 1: "{step 1}"
Card 2: "{step 2}"
Card 3: "{step 3}"
Card 4: "{step 4}"

Movement: each card sticks 96 pixels below the top. The next one slides over it, while the card behind shrinks to 95 percent and gets a little darker. Use CSS position sticky, not a scroll listener. A 3 pixel line at the top of the window shows how far people are in this section.

Look: large rounded cards in four shades of one soft violet, dark text, one simple drawing on each card.

${web}
${check}` },
  { id: "one-line-hero", kind: "website", name: "A first screen with one sentence", line: "Words arrive one by one, and the last one keeps changing.", uses: ["word-by-word", "typewriter", "magnetic-button"],
    blanks: [["sentence", "Learn to build"], ["changing words", "websites, robots, stories, games"], ["short line", "Free. No account."], ["main button", "Start now"]],
    text: `Make the first screen of a website with one sentence and one button.

The sentence: "{sentence}", followed by a word that changes: {changing words}.
Below it: "{short line}"
The button: "{main button}"

Movement: the words of the sentence rise 12 pixels and fade in, 90 milliseconds apart. Then the last word types itself with a thin cursor, stays for 1.5 seconds, deletes itself faster, and the next one comes. Reserve the width of the longest word, so nothing jumps. The button leans up to 10 pixels towards the pointer and springs back.

Screen readers get one complete sentence with all the words, not each letter.

Look: white, black text as large as the screen allows, a violet cursor.

${web}
${check}` },
  { id: "product-teaser", kind: "video", name: "Product teaser, 8 seconds", line: "Parts fly in, the product stands, the name appears.", uses: ["assembly", "orbit", "kinetic-type"],
    blanks: [["product", "a small desk lamp"], ["parts", "base, arm, joint, head, bulb"], ["name", "LUMO"], ["one line", "Light, where you work"]],
    text: `Make a teaser for {product}.

0 to 4 seconds: the parts ({parts}) fly in from all sides and lock into place, from the inside to the outside, each with a small bounce.
4 to 6 seconds: the camera moves 90 degrees around the finished product, slowly. Then the light comes on.
6 to 8 seconds: the name "{name}" lands hard, in one frame, with a tiny shake. Below it, "{one line}" fades in.

Look: a plain light studio, one hard shadow, soft violet and black. Build the object from simple 3D shapes in code. Do not use the logo or the design of a real brand.

${film(8)}
${check}` },
  { id: "app-tour", kind: "video", name: "App tour in a phone", line: "A phone turns to you, a tap opens the next screen.", uses: ["phone-mockup", "mask-reveal", "punch-in"],
    blanks: [["app name", "Tiffin"], ["what it does", "Order lunch from a home kitchen near you"], ["screen 1", "a list of three kitchens"], ["screen 2", "one lunch with its price and a button"], ["last line", "Lunch in two taps"]],
    text: `Make a short tour of an app called "{app name}". It does this: {what it does}.

1. A plain phone turns from 18 degrees to straight. On it: {screen 1}.
2. A finger dot taps the first item. The next screen opens inside a circle that grows from the tap: {screen 2}.
3. Jump closer to the button in 3 frames, and hold it.
4. Go back. The phone moves to the left, and "{last line}" appears beside it.

Look: soft violet background, white screens, black text. Show the screens as real layouts with readable text of at least 28 pixels, not as grey boxes. Do not show a price or a review that I did not give you.

${film(9, "1080 by 1920")}
${check}` },
  { id: "one-chart", kind: "video", name: "One chart, one point", line: "Grey bars, one violet bar, and a sentence that says why.", uses: ["chart-grow", "push-in"],
    blanks: [["question", "Where does the study time go?"], ["data", "Videos 95, Notes 40, Reading 35, Practice 15"], ["unit", "minutes a day"], ["the bar that matters", "Practice"], ["conclusion", "Practice gets the least time. It helps the most."], ["source", "Example data"]],
    text: `Explain one point with one bar chart.

The question at the top: "{question}"
The data, in {unit}: {data}
The bar that matters: {the bar that matters}

1. The question stands alone for 1 second.
2. The bars start at zero and grow one after another, each in half a second. All are grey, and the numbers count up with them.
3. The bar that matters turns violet, and the camera moves slowly closer to it.
4. The sentence appears: "{conclusion}"

The axis starts at zero and all bars use the same scale. Write "{source}" in the corner. Do not change or round my numbers.

${film(8)}
${check}` },
  { id: "talking-reel", kind: "video", name: "A talking reel with effects", line: "You talk to the camera. Titles, a card and a ring join in.", uses: ["blur-title", "word-captions", "picture-card", "ring-draw", "stacked-words"],
    blanks: [["title", "start small"], ["what I show", "my first app"], ["pointing words", "this is the trick"], ["last words", "make one thing well"], ["colour", "violet"]],
    text: `I give you a vertical video in which I talk to the camera. Put graphics on it, made with code. Do not change my face, my voice or my words.

First listen to the sound and write down what I say, with the time of each word. Show me that list, and wait until I say it is right.

Then build these five moments. Each one starts exactly on the word it belongs to:
1. Start: "{title}" comes out of a blur above my head, letter by letter.
2. All the time: captions in the lower third, 3 to 5 words, with a {colour} box on the word that I am saying.
3. When I talk about {what I show}: a card with round corners flies in beside me and shows it. Ask me for the picture or the clip.
4. At the most important point: a pen draws a ring around the thing, with "{pointing words}" beside it.
5. End: "{last words}", one huge word at a time. Each new word pushes the others up.

Rules: only one effect at a time, apart from the captions. Nothing covers my eyes or my mouth. At least two seconds of quiet between two effects. White, black and {colour}, one bold font. For text behind me, cut me out first, and tell me if the edge is not clean.

Size: 1080 by 1920. Keep text away from the top 250 and the bottom 340 pixels, where the app puts its own buttons. Render to MP4 with my original sound.

${check}` },
  { id: "tips-reel", kind: "video", name: "Tips reel with a checklist", line: "Grey points turn dark and get a tick, one after another.", uses: ["checklist", "word-captions"],
    blanks: [["title", "Before you send your CV"], ["tip 1", "One page only"], ["tip 2", "Job title at the top"], ["tip 3", "A link that opens"], ["tip 4", "One real number"], ["last words", "Save this for later"]],
    text: `Make a vertical reel with four tips.

Title, always at the top: "{title}"
1. {tip 1}
2. {tip 2}
3. {tip 3}
4. {tip 4}

Movement: all four tips are visible from the start, but grey. Every 1.8 seconds, the next one turns dark, its box draws a tick, and the row grows by 4 percent. At the end, show "{last words}".

Captions: leave the lower third free. If I give you a voice recording, show 3 to 5 words at a time and put a violet box on the word that is spoken now.

Look: white with a thin grey grid, one bold font, black and one violet.

${film(10, "1080 by 1920")}
${check}` },
  { id: "loud-quote", kind: "video", name: "A quote that moves", line: "No pictures. Every word moves the way it means.", uses: ["kinetic-type", "zoom-through"],
    blanks: [["quote", "Start small. Fall. Get up. Grow."], ["who said it", "Our coach, every Monday"]],
    text: `Turn this sentence into moving type: "{quote}"

Show one or two words at a time, filling most of the frame. The movement of each word shows its meaning: a small word is really small, a word about falling drops and tilts, a word about growing gets larger until it fills the screen. Fly through the letter of the last word into a plain violet background. There, show: "{who said it}"

One font, black on white, one violet screen at the end. No icons, no pictures, no fades between the words.

Do not change the words of the quote. If you think it was said by a real person, ask me for the source first.

${film(7)}
${check}` },
  { id: "before-after", kind: "video", name: "Before and after", line: "Two sides play together, then the better one takes over.", uses: ["split-screen", "object-wipe"],
    blanks: [["subject", "a messy desk"], ["before", "papers, cables and three cups"], ["after", "one lamp, one notebook and space"], ["label", "Twenty minutes later"]],
    text: `Show a change in {subject}.

Left side, "Before": {before}
Right side, "After": {after}

1. Both sides appear next to each other with a 6 pixel gap. They have the same camera, the same size and the same light, so only the change is different.
2. Hold for 2 seconds, so that people can compare.
3. The gap slides to the left until the right side fills the frame.
4. The label appears: "{label}"

Draw both sides with simple shapes in the same style. Do not make the "before" side darker or uglier than it is. The change must be enough.

${film(7)}
${check}` },
  { id: "paper-story", kind: "video", name: "A short history in paper", line: "Torn pieces build a scene, step by step.", uses: ["paper-cut", "pull-back"],
    blanks: [["topic", "how the bicycle got its shape"], ["scene 1", "a wooden running machine, 1817"], ["scene 2", "a bicycle with one huge wheel, about 1870"], ["scene 3", "two equal wheels and a chain, 1885"], ["last line", "Then it hardly changed"]],
    text: `Tell this story in three scenes: {topic}.

Scene 1: {scene 1}
Scene 2: {scene 2}
Scene 3: {scene 3}
The end: "{last line}"

Every element is a piece of paper with a rough white edge and a small shadow. The pieces slide in at 12 frames per second and settle at a small angle. The paper texture stays still. At the end, the camera moves straight back, and all three scenes hang next to each other.

Check every year and every fact before you draw it. If you are not sure about one, write it to me instead of putting it in the video.

Look: pale violet table, black and white paper, one violet accent.

${film(12)}
${check}` },
  { id: "explain-with-lines", kind: "video", name: "Explain it with a drawing", line: "A pen draws the idea while the lines keep trembling.", uses: ["line-draw", "doodle-boil"],
    blanks: [["idea", "how a message travels over the internet"], ["for whom", "a twelve-year-old"], ["step 1", "Your phone cuts it into small packets"], ["step 2", "Each packet finds its own way"], ["step 3", "The other phone puts them together"]],
    text: `Explain {idea} to {for whom}, as a drawing that makes itself.

1. {step 1}
2. {step 2}
3. {step 3}

For each step, one thin line draws the objects as if by a pen, 1.5 seconds each. The caption for the step stands below, in at most eight words. Finished drawings stay on the screen, so that the last frame shows the whole idea.

All lines tremble a little: draw each one three times with small differences and switch between them at 8 frames per second. The shapes stay in place.

Look: black lines on white, violet only for the thing that moves. No people with detailed faces.

If one of my steps is wrong or too simple, tell me before you draw it.

${film(9)}
${check}` },
];
export const promptOf = (id: string) => prompts.find((p) => p.id === id);
