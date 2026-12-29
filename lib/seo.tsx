import { site } from "@/lib/site";

/** "Agentic engineer" becomes "agentic engineer", and "RL engineer" stays as it is. */
export const plain = (name: string) => (name[1] === name[1].toUpperCase() ? name : name[0].toLowerCase() + name.slice(1));
export const an = (name: string) => `${/^[aeiou]|^RL/i.test(name) ? "an" : "a"} ${plain(name)}`;
/** Cuts at the end of a word, so a search result never stops in the middle of one. */
export const short = (text: string, most = 158) => (text.length <= most ? text : `${text.slice(0, most - 1).replace(/\s+\S*$/, "").replace(/[,.:;]$/, "")}…`);

/** A search result shows about 65 letters. A long title loses its middle part first, then the name of the site. */
export const fitTitle = (title: string, part: string) => [[title, part, site.name], [title, site.name], [title]].map((x) => x.join(" | ")).find((x) => x.length <= 65) ?? title;

/** Tells a search engine where a page sits: Home, Skills, Agentic engineer. The visitor sees nothing. */
export function Trail({ to }: { to: [name: string, path: string][] }) {
  const list = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["FreeSkills", "/"], ...to].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list).replace(/</g, "\\u003c") }} />;
}
