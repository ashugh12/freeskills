export type Platform = {
  id: string;
  name: string;
  work: string;
  start: string;
  where: string;
  know: string;
  url: string;
  /**
   * Your referral link. Leave it out until you have one.
   * When it is set, the button uses it and the page says that you may be paid.
   */
  referral?: string;
  source: string;
  checked: string;
};

const checked = "2026-12-25";

/** Always in alphabetical order, so a referral can never buy a better place. */
export const platforms: Platform[] = [
  {
    id: "begun", name: "Begun", work: "AI training, expert calls, advisory work and roles.",
    start: "Create a profile in the expert portal and apply to matching work.",
    where: "No public country list found. Check the payout countries in the portal.",
    know: "It was called Ethos until 24 November 2026. Old Ethos links still lead to it for now.",
    url: "https://app.begun.com", source: "https://app.begun.com/news/begun", checked,
  },
  {
    id: "dataannotation", name: "DataAnnotation", work: "Writing, coding, languages and specialist fields.",
    start: "Choose a track and take its starter assessment, about one to two hours.",
    where: "It says it works globally but gives no country list.",
    know: "You get one attempt at the assessment, with no retakes.",
    url: "https://www.dataannotation.tech", source: "https://dataannotation.tech/faq", checked,
  },
  {
    id: "handshake", name: "Handshake AI", work: "Part-time projects for students, graduates and professionals.",
    start: "Apply, verify your identity, get matched and complete the training.",
    where: "Its main page lists the US, Canada, Guatemala, India, Mexico, Puerto Rico, Spain and the UK.",
    know: "One of its help pages still says US only, so confirm your country before you spend time on it.",
    url: "https://joinhandshake.com/ai/", source: "https://joinhandshake.com/ai/", checked,
  },
  {
    id: "mercor", name: "Mercor", work: "Expert projects in finance, law, health, software and more.",
    start: "Create a profile, then take a short evaluation and an AI interview.",
    where: "It gives no country list on its expert page. Each role shows its own locations.",
    know: "It had a data breach in March 2026 that exposed contractors' information, and lawsuits followed.",
    url: "https://work.mercor.com/explore", source: "https://www.mercor.com/experts/", checked,
  },
  {
    id: "micro1", name: "micro1", work: "Expert projects in engineering, finance, health, languages and more.",
    start: "Apply to a role or prove a skill in an AI interview.",
    where: "It hires in most countries and publishes a list of the ones it cannot.",
    know: "Being certified does not guarantee that you will get a project.",
    url: "https://www.micro1.ai/experts", source: "https://www.micro1.ai/experts", checked,
  },
  {
    id: "outlier", name: "Outlier, by Scale AI", work: "Writing prompts, ranking answers and improving them.",
    start: "Set up in 30 to 90 minutes: profile, skill screening and ID check.",
    where: "117 countries and territories, including India.",
    know: "You must work from your own country, and hiding your location with a VPN is not allowed.",
    url: "https://outlier.ai", source: "https://outlier.ai/legal/flexible-working-guidelines", checked,
  },
  {
    id: "snorkel", name: "Snorkel AI", work: "Creating, reviewing and evaluating expert data.",
    start: "Apply through its expert portal.",
    where: "Selected locations only, confirmed when you apply.",
    know: "Projects usually ask for an advanced degree.",
    url: "https://snorkel.ai/expert-community/", source: "https://snorkel.ai/expert-community/", checked,
  },
  {
    id: "turing", name: "Turing", work: "Remote AI projects, many of them for developers.",
    start: "Browse the roles on its site and apply to one that fits.",
    where: "Not stated on its main jobs page. Check each role.",
    know: "We could not confirm more from its public pages, so read each role carefully.",
    url: "https://work.turing.com/jobs", source: "https://work.turing.com/jobs", checked,
  },
];

export const hasReferrals = platforms.some((p) => p.referral);
