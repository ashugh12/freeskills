import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { cards } from "@/lib/share";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(cards).map((id) => ({ file: `${id}.png` }));
const from = (f: string) => readFileSync(join(process.cwd(), "assets/share", f));
const cube = `data:image/png;base64,${from("cube.png").toString("base64")}`;
const fonts = ([500, 600] as const).map((weight) => ({ name: "Instrument Sans", data: from(`instrument-sans-${weight}.ttf`), weight, style: "normal" as const }));

/** Much empty space on purpose. X writes the title of the page over the lower left corner, so that stays free. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { name, line } = cards[(await params).file.replace(/\.png$/, "")];
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#efebfb", color: "#17171b", fontFamily: "Instrument Sans" }}>
      <div style={{ position: "absolute", left: 80, top: 68, display: "flex", alignItems: "center", fontSize: 30, fontWeight: 600, letterSpacing: "-0.02em" }}>
        <svg width="42" height="42" viewBox="0 0 32 32" style={{ marginRight: 13 }}><rect width="32" height="32" rx="9" fill="#17171b" /><rect x="7" y="7" width="8" height="8" rx="2.5" fill="#fff" /><rect x="17" y="7" width="8" height="8" rx="2.5" fill="#fff" opacity=".75" /><rect x="7" y="17" width="8" height="8" rx="2.5" fill="#fff" opacity=".75" /><rect x="17" y="17" width="8" height="8" rx="2.5" fill="#fff" opacity=".45" /></svg>
        FreeSkills
      </div>
      <div style={{ position: "absolute", left: 80, top: 160, width: 690, height: 330, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: name.length > 22 ? 80 : 98, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.05em" }}>{name}</div>
        <div style={{ marginTop: 26, fontSize: line.length > 42 ? 31 : 36, fontWeight: 500, lineHeight: 1.25, letterSpacing: "-0.02em", color: "#5c5a68" }}>{line}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cube} alt="" width={330} style={{ position: "absolute", right: 70, bottom: 110 }} />
    </div>,
    { width: 1200, height: 630, fonts },
  );
}
