import "@/app/styles/magic.css";
import { Away } from "@/components/Away";
import Link from "@/components/Go";
import { formatDate } from "@/components/Lesson";
import { Magic } from "@/components/Magic";
import { quick, topics } from "@/content/dial";
import book from "@/content/dial.json";
import { repoGuides } from "@/content/repo-guides";
import { short, Trail } from "@/lib/seo";
import type { Entry } from "@/lib/repo-score";

const all = book.topics as Record<string, Entry[]>;
export const listed = topics.filter((t) => all[t.id]?.length >= 5);
export const lead = (id: string) => { const t = listed.find((x) => x.id === id)!; return short(`${all[id].length} open source repositories to learn ${t.name}, scored for relevance, depth and structure. First: ${all[id].slice(0, 3).map((e) => e.repo.split("/")[1]).join(", ")}. Free.`); };
const groups = [...new Set(listed.map((t) => t.group))];

/** The telephone, open at one topic. The front page and each topic page are the same thing. */
export function MagicPage({ topic }: { topic?: string }) {
  const at = listed.find((t) => t.id === topic);
  return (
    <div className="magic-wrap wrap">
      <Trail to={at ? [["Build", "/build/"], ["Find a repo", "/github/"], [at.name, `/github/${at.id}/`]] : [["Build", "/build/"], ["Find a repo", "/github/"]]} />
      <h1>{at ? `GitHub repos for ${at.name}` : "Find a repo"}</h1>
      <p className="lead">GitHub Magic: say a word, get ten projects worth opening, each with three scores.</p>
      <Magic topics={listed.map(({ id, name, also, group }) => ({ id, name, also, group }))} quick={quick} start={topic ?? "eval"} book={{ [topic ?? "eval"]: all[topic ?? "eval"] }} guides={Object.fromEntries(Object.entries(repoGuides).map(([r, g]) => [r, g.slug]))} />
      <section className="magic-hand" aria-labelledby="hand">
        <div><h2 id="hand">Learn it like this</h2><p>Read a paper. Close it. Then write the idea in code, without looking at anybody else&apos;s. Where you get stuck, your understanding has a hole.</p><p>Naivedyam does this with the paper behind every AI chat, in plain C++ without any AI library. It is not finished, and that is what makes it worth reading.</p></div>
        <div className="magic-ways"><Link className="button" href="/repos/transformer-in-plain-cpp/">Read the guide, find the missing part</Link><a className="button quiet" href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener noreferrer">The paper, free<Away url="https://arxiv.org/" /></a><a className="button quiet" href="https://www.elenkus.in/c/attention-is-all-you-need-essential-path-to-deep-understandi" target="_blank" rel="noopener noreferrer">The paper as a course, Elenkus<Away url="https://www.elenkus.in/" /></a><p className="fine">Naivedyam recommends the Elenkus course. An AI tutor teaches it, and it may ask you to sign in.</p></div>
      </section>
      <section className="magic-book" aria-labelledby="book"><h2 id="book">The whole phone book</h2><p className="magic-more"><Link className="button small" href="/read-a-repo/">Read any repo with your AI</Link> <Link className="button quiet small" href="/roles/open-source/">Make your first contribution</Link> <Link className="button quiet small" href="/repos/">Repos that we explain</Link></p>{groups.map((g) => <div key={g}><h3>{g}</h3><ul>{listed.filter((t) => t.group === g).map((t) => <li key={t.id}><Link href={`/github/${t.id}/`} aria-current={t.id === topic ? "page" : undefined}>{t.name}</Link></li>)}</ul></div>)}</section>
      <section className="about-more">
        <h2>How the scores work</h2>
        <details name="magic"><summary>Relevance</summary><p>How clearly a repository is about your word. We look at its name, its topics, its own description and its README. Up to 2 of the 10 points come from other people. We count the curated lists and articles about your word that recommend it. &quot;In 5 guides&quot; below an entry means five different writers. A live search has no such count.</p></details>
        <details name="magic"><summary>Depth</summary><p>How much there is to learn from. We count code files, documents, examples and tests, and look at how much the README explains.</p></details>
        <details name="magic"><summary>Structure</summary><p>How easily you find your way. Is there a README with headings, a docs folder, examples, tests, a licence and a guide for helpers?</p></details>
        <details name="magic"><summary>Can I trust a score?</summary><p>It tells you where to look first. A program counts files. It cannot see if the code is good or the text is true. Read a project before you run it on your computer.</p></details>
        <details name="magic"><summary>Who decides the order?</summary><p>A few classics for each word come first. We chose those by hand, and for the big topics we read articles by other people first. Everything after them is found by a program, which also reads curated lists and articles on the web. Relevance counts for 40 percent, and depth and structure for 30 percent each. Stars only decide a draw. We begin with repositories that have more than 300 stars, so a small or new project can be missing. Nobody can pay to be here.</p></details>
        <details name="magic"><summary>What happens when I search for another word?</summary><p>Our phone book has {listed.length} topics, last filled on {formatDate(book.on)}. For any other word, your browser asks GitHub directly, with your word and your internet address. GitHub allows only a few of these searches each hour. Results stay in your browser for a day. We do not see the word.</p></details>
      </section>
    </div>
  );
}
