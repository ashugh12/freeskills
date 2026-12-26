import type { Metadata } from "next";
import { Film } from "@/components/Film";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: languages(site.url, "/") };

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
      <Film />
    </>
  );
}
