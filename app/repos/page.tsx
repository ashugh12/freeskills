import type { Metadata } from "next";
import { formatDate } from "@/components/Lesson";
import Link from "@/components/Go";
import { Repos } from "@/components/Repos";
import { repoGroups, reposChecked } from "@/content/repos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "GitHub repos, explained",
  description: "Short guides to open repositories for AI roles: what is inside, the main ideas and a small version you can run.",
  alternates: { canonical: `${site.url}/repos/` },
};

export default function ReposPage() {
  const count = repoGroups.reduce((n, g) => n + g.repos.length, 0);
  return (
    <div className="repos-page wrap">
      <header>
        <h1>GitHub repos, explained</h1>
        <p className="lead">We read {count} open repositories so that you know what to look for. Each guide explains the main ideas here, before you open the real code. Most include a small version you can run.</p>
        <p><Link className="button" href="/read-a-repo/">Read a repo of your own</Link></p>
      </header>
      {repoGroups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`}>
          <h2 id={`${g.id}-title`}>{g.title}</h2>
          <Repos repos={g.repos} />
        </section>
      ))}
      <p className="muted">We read every repository on {formatDate(reposChecked)}. Links are tested each week.</p>
    </div>
  );
}
