import Link from "@/components/Go";
import { DoneMark } from "@/components/Progress";
import { repoGuides } from "@/content/repo-guides";
import type { Repo } from "@/content/repos";

export function Repos({ repos }: { repos: Repo[] }) {
  return (
    <ul className="repos">
      {repos.map((r) => {
        const guide = repoGuides[r.repo];
        return (
          <li key={r.repo}>
            <Link href={`/repos/${guide.slug}/`}>
              <DoneMark slug={`repo/${guide.slug}`} />
              <span><strong>{guide.name}</strong><span>{r.what}</span></span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
