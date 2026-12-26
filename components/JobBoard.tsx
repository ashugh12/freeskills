"use client";
import { CompanyLogo, LogoNote } from "@/components/CompanyLogo";
import { useEffect, useState } from "react";
import type { FieldId, Job } from "@/content/jobs";

type Named = { id: string; name: string };
type Place = Named & { url: string; referral: boolean; seen: string };

export function JobBoard({ jobs, fields, platforms }: { jobs: Job[]; fields: Named[]; platforms: Place[] }) {
  const [field, setField] = useState<FieldId | "all">("all");
  const [platform, setPlatform] = useState("all");
  const [india, setIndia] = useState(false);
  const [term, setTerm] = useState("");
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get("field");
    if (!asked || !fields.some((f) => f.id === asked)) return;
    const t = setTimeout(() => setField(asked as FieldId), 0);
    return () => clearTimeout(t);
  }, [fields]);

  const q = term.trim().toLowerCase();
  const shown = jobs.filter((j) =>
    (field === "all" || j.field === field) && (platform === "all" || j.platform === platform) && (!india || j.india) &&
    (!q || `${j.title} ${j.needs ?? ""}`.toLowerCase().includes(q)));
  const groups = platforms.map((p) => ({ p, list: shown.filter((j) => j.platform === p.id) })).filter((g) => g.list.length);

  return (
    <div className="board">
      <div className="chips" role="group" aria-label="Field">
        {[{ id: "all", name: "All fields" }, ...fields].map((f) => (
          <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => setField(f.id as FieldId | "all")}>{f.name}</button>
        ))}
      </div>
      <div className="board-tools">
        <label><span>Search roles</span><input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="For example, teacher" /></label>
        <label><span>Platform</span>
          <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
            <option value="all">All platforms</option>
            {platforms.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
        <label className="board-check"><input type="checkbox" checked={india} onChange={(e) => setIndia(e.target.checked)} />Names India</label>
      </div>
      <p className="muted" aria-live="polite">{shown.length} {shown.length === 1 ? "role" : "roles"}</p>
      <p className="fine"><LogoNote /></p>
      {groups.length === 0 && <p>No role matches. Try another word, or choose all fields.</p>}
      {groups.map(({ p, list }) => (
        <section key={p.id} aria-labelledby={`jobs-${p.id}`}>
          <div className="board-head">
            <CompanyLogo id={p.id} name={p.name} />
            <div><h2 id={`jobs-${p.id}`}>{p.name}</h2><p>{p.seen}</p></div>
            <div>
              <a className="button small" href={p.url} target="_blank" rel={p.referral ? "sponsored noopener noreferrer" : "noopener noreferrer"}>Apply on {p.name}<span className="sr-only"> (opens in a new tab)</span></a>
              {p.referral && <p className="paid">Referral link. I may be paid if you join.</p>}
            </div>
          </div>
          <ul className="board-list">
            {list.map((j, i) => <li key={`${j.title}${j.needs}${i}`}><span><b>{j.title}</b>{j.needs && <span>{j.needs}</span>}</span><span>{j.pay}</span></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
