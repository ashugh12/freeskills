import type { Metadata } from "next";
import { formatDate } from "@/components/Lesson";
import { Repos } from "@/components/Repos";
import { repoGroups, reposChecked } from "@/content/repos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "GitHub repos worth reading",
  description: "A short list of open repositories for AI roles, with the one file to open first and a question to answer.",
  alternates: { canonical: `${site.url}/repos/` },
};

export default function ReposPage() {
  const count = repoGroups.reduce((n, g) => n + g.repos.length, 0);
  return (
    <div className="repos-page wrap">
      <header>
        <h1>GitHub repos worth reading</h1>
        <p className="lead">Just {count}, all free to read. Each one tells you which file to open first and gives you a question to answer.</p>
        <ol className="before">
          <li><b>Open only the first file.</b> Do not start at the top of the repository.</li>
          <li><b>Answer the question in your own words.</b> Write it down before you look anything up.</li>
          <li><b>Change one thing and run it.</b> Reading tells you what the code does. Breaking it tells you why.</li>
        </ol>
      </header>
      {repoGroups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`}>
          <h2 id={`${g.id}-title`}>{g.title}</h2>
          <Repos repos={g.repos} />
        </section>
      ))}
      <p className="muted">Every repository and first file was opened on {formatDate(reposChecked)}. Links are tested again each week.</p>
    </div>
  );
}
