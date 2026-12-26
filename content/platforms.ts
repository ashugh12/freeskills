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
    url: "https://app.begun.com", referral: "https://app.begun.com/refer/qqum3tpr7drp",
    source: "https://app.begun.com/news/begun", checked,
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
    url: "https://work.mercor.com/explore", referral: "https://t.mercor.com/l0DEA",
    source: "https://www.mercor.com/experts/", checked,
  },
  {
    id: "micro1", name: "micro1", work: "Expert projects in engineering, finance, health, languages and more.",
    start: "Apply to a role or prove a skill in an AI interview.",
    where: "It hires in most countries and publishes a list of the ones it cannot.",
    know: "Being certified does not guarantee that you will get a project.",
    url: "https://www.micro1.ai/experts",
    referral: "https://refer.micro1.ai/referral/jobs?referralCode=e8d2f950-f3de-4e55-a983-c3cb39d786fc&utm_source=referral&utm_medium=share&utm_campaign=job_referral",
    source: "https://www.micro1.ai/experts", checked,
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

/** A dated sample of real listings, to show how wide the work is. Refresh it or remove it when it gets old. */
export const roleSample = {
  platform: "micro1",
  checked,
  total: 347,
  fields: [
    { field: "Health", roles: [["Family medicine physician", "$100 to $120"], ["Clinical psychologist", "$50 to $70"], ["Medical coder", "$50 to $70"]] },
    { field: "Law and finance", roles: [["Funds attorney", "$90 to $150"], ["Senior accounting expert", "$35 to $60"]] },
    { field: "Science and maths", roles: [["Materials science expert", "$60 to $120"], ["AI trainer, mathematics and statistics", "$60 to $120"], ["Math programmer, Lean 4", "$60 to $120"]] },
    { field: "Software and AI", roles: [["AI trainer, ML engineering", "$60 to $120"], ["Cybersecurity expert", "$60 to $120"], ["GPU programming engineer", "$50 to $120"]] },
    { field: "Making and media", roles: [["Manufacturing specialist, Fusion 360", "$60 to $100"], ["Media programmer, audio and video", "$60 to $120"]] },
    { field: "Everyday skills", roles: [["Professional shopper", "$20 to $44"], ["Home video recorder, in Portuguese", "$6"]] },
  ],
};

/** Mercor lets a link open one listing and still say who sent you. This is the code behind the short link above. */
const mercorCode = "51eaf95b-5508-4dc0-bb86-561f281ee01c";
export const roleLink = (platform: string, list?: string) => { const p = platforms.find((x) => x.id === platform)!; return list ? `https://work.mercor.com/jobs/${list}?referralCode=${mercorCode}` : p.referral ?? p.url; };
/** Where a new account starts, for the platforms with a referral link. */
export const joins: { id: string; line: string }[] = [
  { id: "begun", line: "For people with a few years of work behind them." },
  { id: "mercor", line: "Lists for each field that stay open all year." },
  { id: "micro1", line: "Many open roles, and most show the pay." },
];
export const hasReferrals = platforms.some((p) => p.referral);
