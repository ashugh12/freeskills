import type { Metadata } from "next";
import Link from "@/components/Go";
import { Checked } from "@/components/Checked";
import { OpeningCard } from "@/components/OpeningCard";
import { fullTime, interns, openingsRead } from "@/content/openings";
import { areas } from "@/content/skills";
import { tile } from "@/lib/branch-tiles";
import { countries, countriesOf, type CountryId } from "@/lib/country";
import { homeOf } from "@/lib/home-of";
import { Trail } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ country: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => countries.map(({ slug }) => ({ country: slug }));
const MOST = 12;
const find = (slug: string) => countries.find((c) => c.slug === slug)!;
const here = (id: CountryId) => ({ intern: interns.filter((j) => countriesOf(j.place).includes(id)), full: fullTime.filter((j) => countriesOf(j.place).includes(id)) });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).country);
  return { title: `Internships and full-time jobs in ${c.short}`, description: `Open internships and full-time jobs in ${c.full}, in tech, design, business and law. Read from company job boards every night. Free, no login.`, alternates: { canonical: `${site.url}/jobs/in/${c.slug}/` } };
}

/** The jobs of one country, and the skills their titles name. */
export default async function CountryPage({ params }: Props) {
  const c = find((await params).country), { intern, full } = here(c.id), all = [...intern, ...full];
  const known = new Set<string>(areas.flatMap((a) => a.items)), times = new Map<string, number>();
  for (const j of all) for (const s of new Set(j.skills)) if (known.has(s)) times.set(s, (times.get(s) ?? 0) + 1);
  const top = [...times].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 6);
  return (
    <div className="jobs-page country wrap">
      <Trail to={[["Jobs", "/jobs/"], [c.name, `/jobs/in/${c.slug}/`]]} />
      <h1>Internships and jobs in {c.full}</h1>
      <Checked read={openingsRead} />
      {!all.length && <p className="job-none">Nothing from {c.full} in the last list. <Link href="/jobs/internships/">See all internships</Link></p>}
      {([["Internships", intern, "internships", "intern"], ["Full time", full, "full-time", "full"]] as const).map(([name, list, page, id]) => list.length > 0 && (
        <section key={id} aria-labelledby={id}>
          <h2 id={id}>{name}</h2>
          <ul className="jobs16">{list.slice(0, MOST).map((j) => <OpeningCard key={j.url} j={j} />)}</ul>
          {list.length > MOST && <p><Link className="button quiet" href={`/jobs/${page}/?where=${c.id}`}>See all {list.length}</Link></p>}
        </section>
      ))}
      {top.length > 1 && <section aria-labelledby="ask">
        <h2 id="ask">Skills these jobs name most</h2>
        <p>Counted from the titles of {all.length} jobs. Each one opens a free path.</p>
        <ul className="country-skills">{top.map(([s, n]) => <li key={s}><Link href={homeOf(s)}>{tile(s).name}<small>{n} jobs</small></Link></li>)}</ul>
      </section>}
      <section className="about-more board-end">
        <details><summary>Can I apply from another country?</summary><p>Sometimes. Many roles need the right to work in {c.full}, and the post usually says if the company helps with a visa. We cannot see that from the list, so read the post before you spend time on it.</p></details>
        <details><summary>Where this list comes from</summary><p>We read the public job boards of about 150 companies each night and show a few roles from each. Every card opens the job on the company&apos;s own board. Titles that say senior are left out, but some roles still ask for experience. No company pays to be here.</p></details>
      </section>
      <nav className="job-places" aria-label="Other countries"><h2>Other countries</h2><ul>{countries.filter((x) => x.id !== c.id).map((x) => <li key={x.id}><Link href={`/jobs/in/${x.slug}/`}>{x.name}</Link></li>)}</ul></nav>
    </div>
  );
}
