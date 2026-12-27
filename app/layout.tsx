import type { Metadata, Viewport } from "next";
import Link from "@/components/Go";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/caveat";
import "./globals.css";
import { Count } from "@/components/Count";
import { Keep } from "@/components/Keep";
import { Grid } from "@/components/Grid";
import { AskLang, Foot, Menu, Skip } from "@/components/Shell";
import { SideVideo } from "@/components/SideVideo";
import { TurnButtons } from "@/components/Turn";
import { Mark } from "@/components/Mark";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: "FreeSkills: learn AI and tech skills free, step by step", template: "%s | FreeSkills" },
  description: site.description,
  ...shareCard("home"),
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Keep />
        <Count />
        <Grid />
        <Skip />
        <header className="site-header">
          <div className="wrap">
            <Link className="brand" href="/"><Mark />FreeSkills</Link>
            <Menu />
          </div>
        </header>
        <main id="main">{children}</main>
        <TurnButtons />
        <SideVideo />
        <AskLang />
        <Foot />
      </body>
    </html>
  );
}
