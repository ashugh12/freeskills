import type { Metadata } from "next";
import Link from "next/link";
import { BranchIcon } from "@/components/BranchIcon";
import { Route } from "@/components/Branches";
import { branch, branches, branchesTested, stepId, stepNames } from "@/content/branches";
import { site } from "@/lib/site";

type Props = { params: Promise<{ branch: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => branches.map(({ slug }) => ({ branch: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = branch((await params).branch);
  return { title: `Learn ${b.name === b.name.toUpperCase() || b.slug === "ai" ? b.name : b.name.toLowerCase()} for free`, description: `${b.line} Five trusted sources in order: ${b.steps.map((s) => s.title).join(", ")}.`, alternates: { canonical: `${site.url}/tech/${b.slug}/` } };
}

export default async function BranchPage({ params }: Props) {
  const b = branch((await params).branch);
  return (
    <div className="branch wrap">
      <header>
        <p><Link href="/tech/">All branches</Link></p>
        <BranchIcon slug={b.slug} />
        <h1>{b.name}</h1>
        <p className="lead">{b.line}</p>
      </header>
      <div>
        <Route steps={b.steps.map((s) => ({ ...s, id: stepId(b, s), kind: stepNames[s.kind] }))} />
        <section className="mix" aria-labelledby="mix">
          <h2 id="mix">Mix it with</h2>
          <p>Two skills together are harder to replace than one.</p>
          <ul>{b.mix.map(([slug, why]) => <li key={slug}><Link href={`/tech/${slug}/`}><BranchIcon slug={slug} /><span><strong>{branch(slug).name}</strong>{why}</span></Link></li>)}</ul>
        </section>
        {b.ours && (
          <section aria-labelledby="ours">
            <h2 id="ours">Also on FreeSkills</h2>
            <ul className="ours">{b.ours.map(([href, title]) => <li key={href}><Link href={href}>{title}</Link></li>)}</ul>
          </section>
        )}
        <p className="fine">Links tested {branchesTested}. Found a better source? <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer">Tell us<span className="sr-only"> (opens in a new tab)</span></a>.</p>
      </div>
    </div>
  );
}
