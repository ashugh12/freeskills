const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = (process.env.NEXT_PUBLIC_ORIGIN || "https://thefreeskills.com").replace("http://", "https://");

export const site = {
  name: "FreeSkills",
  origin,
  basePath,
  url: origin + basePath,
  repo: "https://github.com/ashugh12/freeskills",
  description:
    "One website, hundreds of free resources, in order. Learn AI, tech, humanities and business skills step by step. No login and no sign-up.",
};
