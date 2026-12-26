import type { Metadata } from "next";
import { BranchTiles } from "@/components/Branches";
import { branchTiles } from "@/lib/branch-tiles";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Learn tech and engineering for free",
  description: `${branchTiles.length} branches, from AI and web to civil, mechanical, electrical and aerospace. Five trusted free sources for each, in the right order.`,
  alternates: { canonical: `${site.url}/tech/` },
};

export default function Tech() {
  return (
    <div className="tech wrap">
      <header>
        <h1>Tech and engineering</h1>
        <p className="lead">Pick a branch. Each has five trusted sources in order: watch, learn, go deeper, practise, prove it.</p>
      </header>
      {["Computing", "Engineering"].map((group) => (
        <section key={group} aria-labelledby={group}>
          <h2 id={group}>{group}</h2>
          <BranchTiles tiles={branchTiles.filter((t) => t.group === group)} />
        </section>
      ))}
      <p className="promise">We do not make these courses. We choose them, put them in order and test the links every week.</p>
    </div>
  );
}
