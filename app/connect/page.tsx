import type { Metadata } from "next";
import { Connect } from "@/components/Connect";
import { JobSkills } from "@/components/JobSkill";
import { CopyBox } from "@/components/CopyBox";
import Link from "@/components/Go";
import { Qube } from "@/components/Qube";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Use FreeSkills in Claude, Codex and Gemini",
  description: "Add FreeSkills to your AI app and learn any skill in the chat: the path, 3,000 keywords, short lessons and open roles. Free, no login and no key.",
  ...shareCard("connect"),
  alternates: { canonical: `${site.url}/connect/` },
};
const asks: [string, string][] = [
  ["Check a screen", "Check this screen with the FreeSkills UX laws."],
  ["Get an app ready", "Use FreeSkills to find what my app needs before real users come."],
  ["Start a skill", "Teach me agentic engineering with FreeSkills. I am a beginner."],
  ["Get ready for an interview", "Practise five backend interview words with me, using FreeSkills."],
  ["Understand a word", "What is a context window? Use FreeSkills."],
  ["Make a video", "Make a 20 second video about my cycling club with FreeSkills."],
  ["Find an effect", "Show me the FreeSkills effects that make a product look important, then write the prompt for the best one."],
  ["Look for work", "Find internships on FreeSkills that fit a data engineer."],
];

export default function ConnectPage() {
  return (
    <div className="connect wrap">
      <header><Qube size={110} mood="happy" /><h1>FreeSkills in your AI app</h1><p className="lead">Add it once, and your AI has every skill, lesson, prompt and design part of this site.</p></header>
      {site.connector && <section className="about-more"><h2>One click</h2><p>Your app opens and asks if you want to add FreeSkills.</p><p className="connect-click"><a className="button" data-count="connect/cursor" href={`cursor://anysphere.cursor-deeplink/mcp/install?name=freeskills&config=${encodeURIComponent(Buffer.from(JSON.stringify({ url: site.connector })).toString("base64"))}`}>Add to Cursor</a><a className="button quiet" data-count="connect/vscode" href={`vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: "freeskills", type: "http", url: site.connector }))}`}>Add to VS Code</a></p><p className="fine">Nothing happens? Then the app is not installed on this computer.</p></section>}
      {site.connector && <section className="about-more connect-web"><h2>In Claude, without a download</h2><p>Copy the address and add it to your Claude account once. No key and no login.</p><CopyBox label="The address of the connector" text={site.connector} /><ol><li>Open <a href="https://claude.ai/customize/connectors" target="_blank" rel="noopener noreferrer">Connectors in Claude</a>.</li><li>Choose Add, then Add custom connector.</li><li>Write FreeSkills as the name, paste the address and press Add.</li><li>In a chat, say: use FreeSkills.</li></ol><p className="fine">The free plan of Claude allows one custom connector. In a team, the owner adds it.</p></section>}
      <Connect url={`${site.url}/freeskills-mcp.tgz`} file={`${site.basePath}/freeskills.mcpb`} />
      <section className="about-more"><h2>Skills that come with it</h2><JobSkills /></section>
      <section><h2>Then ask</h2><div className="connect-asks">{asks.map(([a, b]) => <CopyBox key={a} label={a} text={b} />)}</div></section>
      <section id="prompts" className="about-more"><h2>The prompt library, in three ways</h2>
        <details name="library" open><summary>Ask for it</summary><p>Describe what you want to see, such as &ldquo;the background stretches, but the person stays the same&rdquo;. Your AI app finds the effect and writes the whole prompt. Ask for a price card or a moving headline, and it gets tested code. <Link href="/prompts/">See the library</Link></p></details>
        <details name="library"><summary>Choose it from the menu</summary><p>In Claude and many other apps, FreeSkills adds prompts with blanks to fill: one for each finished piece, one for video effects and one for website effects. In Claude Code, type a slash and the word freeskills.</p></details>
        <details name="library"><summary>Attach it to a chat</summary><p>Every effect, prompt and skill is also a text that you can attach, if your app supports MCP resources. In Claude Code, type @ and choose one from FreeSkills.</p></details>
      </section>
      <section className="about-more">
        <h2>Good to know</h2>
        <details name="connect"><summary>I use ChatGPT or another chat in the browser</summary><p>Open <Link href="/tech/">a skill</Link>, press Copy this skill and paste it in your chat. It works in every app.</p></details>
        <details name="connect"><summary>What does it do on my computer?</summary><p>It is a small open source program. It reads public pages from this site and gives them to your AI app. It does not open your files, and it sends nothing about you. The question itself goes to the AI app you use, as always. <a href={`${site.repo}/tree/main/mcp`} target="_blank" rel="noopener noreferrer">Read the code</a></p></details>
        <details name="connect"><summary>Do I have to update it?</summary><p>No. It reads the site each time, so new skills and roles appear by themselves.</p></details>
        <details name="connect"><summary>Does it show referral links?</summary><p>Only when you ask for contract roles, and each one is marked. If you are hired, I may earn some money. You pay nothing.</p></details>
      </section>
    </div>
  );
}
