import type { Metadata } from "next";
import Link from "next/link";
import { BigMark } from "@/components/BigMark";
import { site } from "@/lib/site";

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
    </>
  );
}
