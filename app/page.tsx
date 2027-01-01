import type { Metadata } from "next";
import { Film } from "@/components/Film";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";

// The second part shows Google Search Console who owns the site. It is public, and it has to stay here.
export const metadata: Metadata = { alternates: languages(site.url, "/"), verification: { google: "Ml7ZJdHh25NMHy80jinYjxIXdUaHoZ41HYkEXmaCEKU" } };

const about = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: site.name, alternateName: ["Free Skills", "The Free Skills", "thefreeskills.com"], url: `${site.url}/`, description: site.description },
    { "@type": "EducationalOrganization", name: site.name, url: `${site.url}/`, logo: `${site.url}/icon-512.png`, sameAs: [site.repo] },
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
