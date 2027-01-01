/** Finds owner and name in whatever somebody pastes: a full address, one with a folder behind it, or only owner/name. */
export function repoOf(text: string): string | null {
  const t = text.trim().replace(/^git@github\.com:/i, "").replace(/^(?:https?:\/\/)?(?:www\.)?github\.com\//i, "");
  if (/^[a-z]+:\/\//i.test(t) || /^[\w-]+\.[a-z]{2,}\//i.test(t)) return null;
  const m = /^([A-Za-z\d](?:[A-Za-z\d-]{0,38}))\/([\w.-]{1,100})(?:[/?#].*)?$/.exec(t); if (!m) return null;
  const name = m[2].replace(/\.git$/i, ""); return name && !/^\.+$/.test(name) && !/^(topics|search|orgs|settings|sponsors|features|marketplace|login|about)$/i.test(m[1]) ? `${m[1]}/${name}` : null;
}
export const goals = { understand: ["Understand it", "I want to understand it"], fix: ["Find a fix", "I want to find a small fix that I can make"], use: ["Decide to use it", "I want to decide if I should use it"] } as const;
export type Goal = keyof typeof goals;
/** Works with the skill, and is good enough for a chat that does not have it. */
export const askFor = (repo: string, goal: Goal) => `Use the read-a-repo skill on https://github.com/${repo}

${goals[goal][1]}. I have about twenty minutes, and 20 to 30 percent of the picture is enough.

If you do not have that skill: read first and run nothing. Explain it from first principles. What problem is it for? What goes in, and what comes out? Where does it begin? What happens to one thing on its way through? What does it remember? What can go wrong? What did they decide not to do? Name the file for each fact, and say "I think" for each guess. Then tell me if it is healthy${goal === "fix" ? ", and give me up to three small fixes that I can prove with a test" : ""}. At the end, ask me: use it, fix it, learn from it, or leave it?`;
