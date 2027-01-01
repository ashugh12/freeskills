const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = (process.env.NEXT_PUBLIC_ORIGIN || "https://thefreeskills.com").replace("http://", "https://");

export const site = {
  name: "FreeSkills",
  origin,
  basePath,
  url: origin + basePath,
  /** The address of the online connector for Claude. Empty until it is online, and the Connect page then says nothing about it. */
  connector: "https://freeskills.thefreeskills.workers.dev/mcp",
  repo: "https://github.com/ashugh12/freeskills",
  maker: { name: "Ashutosh Mishra", x: "ashu_agentic_07", linkedin: "https://www.linkedin.com/in/ashutosh-mishra97/" },
  description:
    "One website, hundreds of free resources, in order. Learn AI, tech, humanities and business skills step by step. No login and no sign-up.",
};
