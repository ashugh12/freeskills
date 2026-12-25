const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = (process.env.NEXT_PUBLIC_ORIGIN || "https://thefreeskills.com").replace("http://", "https://");

export const site = {
  name: "FreeSkills",
  origin,
  basePath,
  url: origin + basePath,
  repo: "https://github.com/ashugh12/freeskills",
  description:
    "Learn AI skills for free, in small steps. Clear maps for tech, business, humanities, law and medicine. No login and no sign-up.",
};
