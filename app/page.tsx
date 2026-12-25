import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BigMark } from "@/components/BigMark";
import { FieldIcon } from "@/components/FieldIcon";
import { Figure } from "@/components/Figures";
import { Continue } from "@/components/HomeMap";
import { fields } from "@/content/fields";
import { tracks } from "@/content/tracks";
import { site } from "@/lib/site";
import { fieldSteps, trackSteps } from "@/lib/steps";

export const metadata: Metadata = { alternates: { canonical: `${site.url}/` } };

const about = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: site.name, url: `${site.url}/`, description: site.description },
    { "@type": "EducationalOrganization", name: site.name, url: `${site.url}/`, sameAs: [site.repo] },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      <section className="front wrap">
        <div className="front-words">
          <h1>Learn new skills.<br />Free, always.</h1>
          <p className="lead">No login and no sign-up. Open a tile and look around.</p>
          <Link className="button" href="/learn/">See what you can learn</Link>
        </div>
        <BigMark />
      </section>

      <Continue maps={[
        ...fields.map((f) => ({ id: f.id as string, name: f.name, color: f.color, steps: fieldSteps(f).map(({ id, title, href }) => ({ id, title, href })) })),
        ...tracks.map((t) => ({ id: t.slug, name: t.title, color: "#17171b", steps: trackSteps(t).map(({ id, title, href }) => ({ id, title, href: href?.startsWith("#") ? `/roles/${t.slug}/${href}` : href })) })),
      ]} />

      <section className="taste wrap" aria-labelledby="taste">
        <div>
          <h2 id="taste">Learn something right now</h2>
          <p>AI does not know the next word. It gives every word a chance, then picks one. Move the slider and see when it starts talking nonsense.</p>
          <p><Link href="/learn/introduction-to-nlp/">Read the full lesson</Link></p>
        </div>
        <Figure slug="introduction-to-nlp" />
      </section>

      <section className="doors wrap" aria-labelledby="doors">
        <h2 id="doors">What do you already know?</h2>
        <ul>
          {fields.map((f) => (
            <li key={f.id} style={{ "--accent": f.color } as CSSProperties}>
              <Link href={`/fields/${f.id}/`}><FieldIcon id={f.id} />{f.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
