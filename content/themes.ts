import type { Look } from "@/lib/tint";

export const needs = ["Calm", "Trust", "Fresh", "Warm", "Playful", "Serious"] as const;
export type Need = (typeof needs)[number];
export type Theme = Look & { id: string; name: string; feels: string; fits: string; careful: string; needs: Need[]; show: [name: string, line: string, button: string] };
/** The feelings are habits of many designers, not laws of nature. The page says so. */
export const themes: Theme[] = [
  { id: "lavender", name: "Lavender", hue: 288, strength: 1, feels: "Quiet and a little curious", fits: "Learning, writing and AI tools", careful: "Many AI products use violet. Add something of your own.", needs: ["Calm", "Playful"], show: ["Night School", "Learn one thing tonight", "Begin"] },
  { id: "plum", name: "Plum", hue: 322, strength: 1, feels: "Rich and creative", fits: "Music, events and studios", careful: "Gets heavy on large areas. Keep it for small things.", needs: ["Playful", "Warm"], show: ["Velvet Hall", "Jazz, every Thursday", "Get a seat"] },
  { id: "berry", name: "Berry", hue: 352, strength: 1.15, feels: "Lively and sweet", fits: "Gifts, beauty and social apps", careful: "Too close to red for error messages. Use an icon and words as well.", needs: ["Playful", "Warm"], show: ["Little Ribbon", "Gifts that say it for you", "Choose one"] },
  { id: "coral", name: "Coral", hue: 24, strength: 1.15, feels: "Warm and quick", fits: "Food, delivery and small shops", careful: "People read red as danger or as a loss. Not for money.", needs: ["Warm", "Playful"], show: ["Hot Pan", "Dinner in 20 minutes", "Order"] },
  { id: "clay", name: "Clay", hue: 45, strength: 0.85, feels: "Earthy and handmade", fits: "Pottery, interiors and cafes", careful: "Looks dull next to dark photos. Use bright pictures.", needs: ["Warm", "Calm"], show: ["Two Hands", "Bowls made on a wheel", "See bowls"] },
  { id: "honey", name: "Honey", hue: 78, strength: 0.9, feels: "Sunny and friendly", fits: "Bakeries, children and travel", careful: "Real yellow is too light for text. Here only the pale tones are yellow.", needs: ["Warm", "Playful"], show: ["Sunday Bread", "Warm from six o'clock", "Reserve"] },
  { id: "olive", name: "Olive", hue: 118, strength: 0.85, feels: "Natural and slow", fits: "Farms, tea and outdoor things", careful: "Can look old. Give it much white space.", needs: ["Calm", "Fresh"], show: ["Hill Tea", "Picked by hand in May", "Taste it"] },
  { id: "leaf", name: "Leaf", hue: 142, strength: 1.05, feels: "Fresh and alive", fits: "Plants, groceries and sport", careful: "Green also means done. Give finished things a tick as well.", needs: ["Fresh", "Playful"], show: ["Fern & Leaf", "Plants that forgive you", "Shop plants"] },
  { id: "forest", name: "Forest", hue: 160, strength: 0.85, feels: "Steady and healthy", fits: "Health, savings and nature", careful: "Hard to tell from red for some people. Never use the two alone as yes and no.", needs: ["Fresh", "Calm", "Trust"], show: ["Slow Savings", "A little, every month", "Start small"] },
  { id: "teal", name: "Teal", hue: 190, strength: 0.8, feels: "Clean and clear", fits: "Clinics, water and science", careful: "Screens show it quite differently. Look at it on a phone too.", needs: ["Fresh", "Trust", "Calm"], show: ["Clear Dental", "No waiting, no surprises", "Book a visit"] },
  { id: "sky", name: "Sky", hue: 232, strength: 0.9, feels: "Open and light", fits: "Travel, weather and schools", careful: "Links are blue as well. Underline them, so they stand out.", needs: ["Fresh", "Calm"], show: ["Kite Trips", "Where does the wind go?", "Find a trip"] },
  { id: "ocean", name: "Ocean", hue: 256, strength: 1.15, feels: "Calm and sure", fits: "Banks, work tools and health", careful: "The most used colour on the web. Safe, and easy to forget.", needs: ["Trust", "Serious"], show: ["Harbour Bank", "Know what you have", "Open account"] },
  { id: "indigo", name: "Indigo", hue: 274, strength: 1.3, feels: "Deep and modern", fits: "Software, data and finance", careful: "Very strong. One button on each screen is enough.", needs: ["Trust", "Serious", "Playful"], show: ["Graphline", "See what changed today", "Try it free"] },
  { id: "slate", name: "Slate", hue: 256, strength: 0.28, feels: "Sober and tidy", fits: "Law, reports and dashboards", careful: "Everything looks equally important. Work with size and weight.", needs: ["Serious", "Trust", "Calm"], show: ["Hart & Daughters", "Contracts in plain words", "Ask us"] },
  { id: "sand", name: "Sand", hue: 85, strength: 0.28, feels: "Soft like paper", fits: "Reading, museums and weddings", careful: "Cream pages are everywhere now. The type must carry the character.", needs: ["Calm", "Warm", "Serious"], show: ["The Reading Room", "Open late on Fridays", "Plan a visit"] },
  { id: "graphite", name: "Graphite", hue: 288, strength: 0, feels: "Plain and exact", fits: "Photos, architecture and fashion", careful: "No colour to lead the eye. The main button must be black.", needs: ["Serious"], show: ["Studio North", "Houses with good light", "See work"] },
];
/** How we picked our own colours. Each step can be tried on the page. */
export const steps: [title: string, text: string][] = [
  ["Say the feeling in one word", "Ours was calm. People come here to learn, often after a long day. One word rules out most colours at once."],
  ["Pick one main colour", "One, not three. It marks what matters: the next button, the step you are on, the word to remember."],
  ["Make it paler and darker", "Keep the hue and change only how light it is. You get a whole family: page, card, line, button and text."],
  ["Use very little of it", "About 60 percent page, 30 percent quiet tones and 10 percent main colour. It is a rule of thumb, not a law."],
  ["Measure the contrast", "Normal text needs 4.5 to 1, large text and icons need 3 to 1. Do not trust your eyes. Yours are used to your screen."],
  ["Never let colour speak alone", "About 1 in 12 men sees some colours differently. Add a word, an icon or a line, and everybody understands."],
];
export const sources: [string, string][] = [["WCAG 2.2: contrast, the minimum for text", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"], ["WCAG 2.2: do not use colour alone", "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"], ["Colour blindness, National Eye Institute", "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness"], ["OKLCH, a way to write colours, on MDN", "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch"]];
