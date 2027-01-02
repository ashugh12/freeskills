import type { Metadata, Viewport } from "next";
import Link from "@/components/Go";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/caveat";
import "./globals.css";
import { Count } from "@/components/Count";
import { Look } from "@/components/Look";
import { Keep } from "@/components/Keep";
import { Grid } from "@/components/Grid";
import { Foot, Menu, Skip } from "@/components/Shell";
import { SideVideo } from "@/components/SideVideo";
import { TurnButtons } from "@/components/Turn";
import { Soft } from "@/components/Soft";
import { Mark } from "@/components/Mark";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: "FreeSkills: learn AI and tech skills free, step by step", template: "%s | FreeSkills" },
  description: site.description,
  ...shareCard("home"),
  // Fixed addresses, so that Google can find the icon again and show it in a search. Made by scripts/write-icons.ts.
  icons: {
    icon: [{ url: `${site.basePath}/favicon.ico`, sizes: "48x48" }, { url: `${site.basePath}/icon.svg`, type: "image/svg+xml", sizes: "any" }, { url: `${site.basePath}/icon-96.png`, type: "image/png", sizes: "96x96" }, { url: `${site.basePath}/icon-192.png`, type: "image/png", sizes: "192x192" }],
    apple: [{ url: `${site.basePath}/apple-touch-icon.png`, sizes: "180x180" }],
  },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <Look />
        <Keep />
        <Count />
        <Soft />
        <Grid />
        <Skip />
        <header className="site-header">
          <div className="wrap">
            <Link className="brand" href="/"><Mark /><span>FreeSkills</span></Link>
            <Menu />
          </div>
        </header>
        <main id="main">{children}</main>
        <TurnButtons />
        <SideVideo />
        <Foot />
      </body>
    </html>
  );
}
