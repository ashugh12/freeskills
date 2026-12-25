import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { Mark } from "@/components/Mark";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: "FreeSkills: teach and test AI with what you know", template: "%s | FreeSkills" },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap">
            <Link className="brand" href="/"><Mark />FreeSkills</Link>
            <nav aria-label="Main">
              <Link href="/#fields">Fields</Link>
              <Link href="/jobs/">Roles</Link>
              <Link href="/repos/">Repos</Link>
              <Link href="/roles/open-source/">Open source</Link>
              <Link href="/earn/">Earn</Link>
              <Link href="/about/">About</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>FreeSkills is free and open source. Your progress stays in this browser.</p>
            <p><a href={site.repo}>GitHub</a><a href={`${site.repo}/issues/new`}>Report a problem</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
