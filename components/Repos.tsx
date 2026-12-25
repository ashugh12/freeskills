import { firstUrl, repoUrl, type Repo } from "@/content/repos";

export function Repos({ repos }: { repos: Repo[] }) {
  return (
    <ul className="repos">
      {repos.map((r) => (
        <li key={r.repo}>
          <div className="repo-head">
            <a href={repoUrl(r)} target="_blank" rel="noopener noreferrer">{r.repo}<span className="sr-only"> (opens in a new tab)</span></a>
            <span>{r.size}</span>
          </div>
          <p>{r.what}</p>
          <dl>
            <div><dt>Open first</dt><dd><a href={firstUrl(r)} target="_blank" rel="noopener noreferrer">{r.first}<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
            <div><dt>Find out</dt><dd><mark>{r.find}</mark></dd></div>
          </dl>
          {r.note && <p className="repo-note">{r.note}</p>}
          <p className="repo-note">Licence: {r.licence}</p>
        </li>
      ))}
    </ul>
  );
}
