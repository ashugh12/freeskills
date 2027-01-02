import type { CSSProperties } from "react";
import type { FieldId } from "@/content/jobs";

/* One pen for every icon: a dark line, one soft shape that moves, and a pale disc behind them. */
const art: Record<string, [line: string, fill: string]> = {
  "ai-system-design": ["M6 9h14v11H6zM28 9h14v11H28zM17 31h14v11H17zM13 20v5h22v-5M24 25v6", "M24 34a2.500 2.500 0 1 0 .1 0z"],
  "basics-dsa": ["M24 6a5 5 0 1 0 .1 0zM12 22a5 5 0 1 0 .1 0zM36 22a5 5 0 1 0 .1 0zM21 15l-6 8M27 15l6 8M12 32v4", "M12 36a4 4 0 1 0 .1 0z"],
  "basics-system": ["M17 5h14v10H17zM5 33h12v10H5zM31 33h12v10H31zM24 15v9M11 33v-9h26v9", "M24 21a3 3 0 1 0 .1 0z"],
  "basics-sql": ["M8 11c0-3 7-5 16-5s16 2 16 5-7 5-16 5-16-2-16-5zM8 11v26c0 3 7 5 16 5s16-2 16-5V11", "M8 24c0 3 7 5 16 5s16-2 16-5"],
  "basics-api": ["M16 14L6 24l10 10M32 14l10 10-10 10", "M28 10l-8 28"],
  "basics-services": ["M6 6h14v14H6zM28 6h14v14H28zM6 28h14v14H6z", "M28 28h14v14H28z"],
  "basics-networks": ["M24 6a18 18 0 1 0 .1 0zM6 24h36M24 6c-14 12-14 24 0 36", "M24 6c14 12 14 24 0 36"],
  "basics-linux": ["M5 8h38v32H5zM5 16h38", "M12 23l6 5-6 5M22 33h9"],
  "ai-training": ["M8 9h32v24H26l-8 7v-7H8zM15 21l5 5 12-11", "M30 29a7 7 0 1 0 .1 0z"],
  "forward-deployed-engineer": ["M6 40V18l14-8v30M20 22h22v18M4 40h40M12 20v.1M12 27v.1M12 34v.1M27 29h.1M35 29h.1", "M31 6a4.500 4.500 0 1 0 .1 0zM25 20c0-4 2.500-6 6-6s6 2 6 6z"],
  accessibility: ["M24 5a19 19 0 1 0 .1 0M13 19l11 3 11-3M24 22v8M24 30l-5 9M24 30l5 9", "M24 11a3.500 3.500 0 1 0 .1 0z"],
  seo: ["M31 31l12 12M21 6a15 15 0 1 0 .1 0", "M21 14a7 7 0 1 0 .1 0z"],
  frontend: ["M6 10h36v28H6zM6 18h36M11 14h.1M16 14h.1", "M11 23h12v10H11z"],
  backend: ["M8 8h32v10H8zM8 30h32v10H8zM24 18v12M32 13h.1M32 35h.1", "M13 11h7v4h-7zM13 33h7v4h-7z"],
  "full-stack": ["M8 30l16 8 16-8M8 23l16 8 16-8", "M24 8l16 8-16 8-16-8z"],
  "agentic-engineer": ["M14 40c0-6 4-10 10-10s10 4 10 10M39 14a18 18 0 0 1 2 14M9 14a18 18 0 0 0-2 14", "M15 10h18v14H15zM20 17h.1M28 17h.1"],
  "harness-engineer": ["M6 12h7M6 24h7M6 36h7M35 12h7M35 24h7M35 36h7M13 6h22v36H13z", "M18 18h12v12H18z"],
  "eval-engineer": ["M10 6h28v36H10zM16 14h9M16 24h9M16 34h9", "M29 11h5v5h-5zM29 21h5v5h-5zM29 31h5v5h-5z"],
  "rl-engineer": ["M38 18A15 15 0 0 0 11 16M10 30a15 15 0 0 0 27 2M11 7v9h9M37 41v-9h-9", "M24 19a5 5 0 1 0 .1 0z"],
  "ai-inference": ["M6 34a18 18 0 1 1 36 0M12 34h.1M36 34h.1M24 16v.1M24 34l9-12", "M24 30a4 4 0 1 0 .1 0z"],
  "ai-infra": ["M24 15v8M12 33v-5h24v5M24 23v5", "M17 5h14v10H17zM6 33h12v10H6zM30 33h12v10H30z"],
  "data-engineer": ["M8 12v24c0 3 7 6 16 6s16-3 16-6V12M8 24c0 3 7 6 16 6s16-3 16-6", "M24 6c9 0 16 3 16 6s-7 6-16 6-16-3-16-6 7-6 16-6z"],
  security: ["M15 22v-6a9 9 0 0 1 18 0v6", "M10 22h28v20H10zM24 30v5"],
  quant: ["M6 42h36M6 6v36M12 30l8-8 6 5 14-17", "M36 6a4 4 0 1 0 .1 0z"],
  embedded: ["M6 14h36v20H6zM12 34v6M20 34v6M28 34v6M36 34v6M12 21h.1M12 27h.1", "M19 19h14v10H19z"],
  ai: ["M19 10c1.500 10 4.500 13 14 14.500-9.500 1.500-12.500 4.500-14 14.500-1.500-10-4.500-13-14-14.500C14.500 23 17.500 20 19 10zM37 5v8M33 9h8M37 35v6M34 38h6", "M19 17c.8 5 2.500 6.700 7.500 7.500-5 .8-6.700 2.500-7.500 7.500-.8-5-2.500-6.700-7.500-7.500 5-.8 6.700-2.500 7.500-7.500z"],
  software: ["M16 14L6 24l10 10M32 14l10 10-10 10", "M20 20h8v8h-8z"],
  cloud: ["M16 34v7M24 34v9M32 34v7", "M14 32a8 8 0 0 1 0-16 11 11 0 0 1 21-2 9 9 0 0 1 0 18z"],
  blockchain: ["M18 13h12M13 18v12M35 18v12M18 35h12", "M8 8h10v10H8zM30 8h10v10H30zM8 30h10v10H8zM30 30h10v10H30z"],
  civil: ["M4 34h40M14 34V10M34 34V10M4 26C9 24 13 18 14 12c3 10 17 10 20 0 1 6 5 12 10 14M20 34V20M28 34V20", "M10 34h8v8h-8zM30 34h8v8h-8z"],
  mechanical: ["M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5M24 11a13 13 0 1 0 .1 0z", "M24 19a5 5 0 1 0 .1 0z"],
  electrical: ["M6 42h36", "M27 4L11 27h11l-3 15 18-23H26z"],
  electronics: ["M17 12V5M24 12V5M31 12V5M17 43v-7M24 43v-7M31 43v-7M12 17H5M12 24H5M12 31H5M43 17h-7M43 24h-7M43 31h-7M12 12h24v24H12z", "M19 19h10v10H19z"],
  robotics: ["M8 42h18M17 42V30M17 24L30 12M30 12l10 6M40 18l-4 7M40 18l4 6", "M17 21a5 5 0 1 0 .1 0zM30 7a5 5 0 1 0 .1 0z"],
  aerospace: ["M16 30l-7 4 2-10 5-4M32 30l7 4-2-10-5-4M24 38v6", "M24 4c7 6 8 16 7 28H17C16 20 17 10 24 4z"],
  chemical: ["M18 5h12M20 5v13L8 38c-1 3 0 5 3 5h26c3 0 4-2 3-5L28 18V5", "M15 28h18l6 11c.6 2 0 3-2 3H11c-2 0-2.600-1-2-3z"],
  biotech: ["M14 4c0 14 20 26 20 40M34 4c0 14-20 26-20 40M16 10h16M16 38h16", "M19 18h10v3H19zM19 27h10v3H19z"],
  energy: ["M24 3v5M24 40v5M3 24h5M40 24h5M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4", "M24 14a10 10 0 1 0 .1 0z"],
  business: ["M18 14V9h12v5M6 25h36M8 14h32a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V16a2 2 0 0 1 2-2z", "M20 21h8v8h-8z"],
  humanities: ["M24 13C19 9 12 8 5 9v28c7-1 14 0 19 4 5-4 12-5 19-4V9c-7-1-14 0-19 4zM24 13v28M11 17c3 0 5 .4 7 1.200M11 24c3 0 5 .4 7 1.200", "M30 11c3-1 5-1.300 8-1.300V26l-4-4-4 4.500z"],
  fluent: ["M8 8h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-10 8v-8H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z", "M24 12l2.500 6.500L33 21l-6.500 2.500L24 30l-2.500-6.500L15 21l6.500-2.500z"],
  psychology: ["M18 43v-7h-6v-8l-5-2 5-8C12 9 18 5 25 5c10 0 16 7 16 15 0 7-4 10-6 13v10", "M27 12a8 8 0 1 0 .1 0z"],
  sociology: ["M24 5a5 5 0 1 0 .1 0M10 17a5 5 0 1 0 .1 0M38 17a5 5 0 1 0 .1 0M3 41c0-7 3-11 7-11M45 41c0-7-3-11-7-11", "M14 41c0-13 4-21 10-21s10 8 10 21z"],
  philosophy: ["M17 41h14M19 36h10M16 30a14 14 0 1 1 16 0c-2 2-3 3-3 6H19c0-3-1-4-3-6z", "M24 12a7 7 0 1 0 .1 0z"],
  history: ["M8 42h32M6 16L24 5l18 11zM12 42V20M36 42V20", "M19 21h10v21H19z"],
  languages: ["M4 36L13 10l9 26M7 28h12M28 12h16M36 7v5M42 12c-1 9-6 16-14 20M31 18c2 6 6 11 13 14", "M27 37h16v5H27z"],
  literature: ["M40 6C24 6 12 16 10 34l-4 9M10 34c14 0 26-8 30-28M14 28l14-11", "M22 25l12-1c-4 6-12 10-22 10z"],
  society: ["M6 42h36M9 42V22M39 42V22M5 22h38M24 5v6", "M12 22a12 11 0 0 1 24 0zM19 29h10v13H19z"],
  culture: ["M16 6h16M18 6v7C10 17 7 23 7 29c0 8 7 14 17 14s17-6 17-14c0-6-3-12-11-16V6", "M8 25h32v8H8z"],
  media: ["M12 8h24v26a6 6 0 0 0 6 6H12a6 6 0 0 1-6-6V18h6M36 18h6v22M18 28h12M18 34h12", "M18 14h12v9H18z"],
  arts: ["M24 5C12 5 4 13 4 24s8 19 18 19c4 0 5-3 3-6s0-6 4-6h6c6 0 9-4 9-9C44 12 35 5 24 5z", "M14 18a3.500 3.500 0 1 0 .1 0zM24 11a3.500 3.500 0 1 0 .1 0zM34 17a3.500 3.500 0 1 0 .1 0z"],
  teaching: ["M4 8h40v26H4zM16 43l4-9M32 43l-4-9M20 22h16", "M9 14h8v13H9z"],
  law: ["M24 8v32M14 41h20M9 14h30M9 14L4 27M9 14l5 13M39 14l-5 13M39 14l5 13", "M4 27h10a5 5 0 0 1-10 0zM34 27h10a5 5 0 0 1-10 0z"],
  medicine: ["M24 41C10 32 5 25 5 17a9.500 9.500 0 0 1 19-3 9.500 9.500 0 0 1 19 3c0 8-5 15-19 24z", "M21 17h6v5h5v6h-5v5h-6v-5h-5v-6h5z"],
  certificate: ["M16 29l-4 14 12-6 12 6-4-14M18 18l4 4 8-8", "M24 5a13 13 0 1 0 .1 0z"],
  hackathon: ["M14 7h20v13a10 10 0 0 1-20 0zM14 11H6c0 7 3 11 9 11M34 11h8c0 7-3 11-9 11M24 30v7M14 42h20", "M17 37h14v5H17z"],
  role: ["M14 15v-5h12v5M5 15h30v17H5zM5 23h15", "M35 24a9 9 0 1 0 .1 0zM35 29v8M32 31h5"],
  trust: ["M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z", "M24 14l9 3v7c0 5-4 9-9 11-5-2-9-6-9-11v-7z"],
  advice: ["M8 7h24a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H18l-8 7v-7H8a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4zM12 14h16M12 19h9", "M25 28h15a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4v4l-6-4h-9a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4z"],
  repo: ["M13 14v20M13 28c14 0 21-3 21-9M13 5a4.500 4.500 0 1 0 .1 0zM13 34a4.500 4.500 0 1 0 .1 0z", "M34 9a5 5 0 1 0 .1 0z"],
  path: ["M4 42h13v-9h12v-9h13M36 24V6", "M36 6l-12 5 12 5z"],
  today: ["M24 10a16 16 0 1 0 .1 0zM20 4h8M24 4v6M37 12l3-3", "M24 26V16a10 10 0 0 1 10 10z"],
};
/** Five soft colours, so that neighbours never look the same. */
const tones = ["blue", "peach", "mint", "butter", "lilac"], order = Object.keys(art);
const own: Record<string, string> = { path: "blue", certificate: "blue", repo: "blue", hackathon: "peach", role: "mint", trust: "mint", advice: "lilac", humanities: "lilac", today: "butter" };
/** Always beside a name, so silent for screen readers. */
export const Icon = ({ slug, big, i }: { slug: string; big?: boolean; i?: number }) => (
  <span className="vi" data-big={big} data-tone={own[slug] ?? tones[order.indexOf(slug) % 5]} style={i === undefined ? undefined : ({ "--i": i } as CSSProperties)} aria-hidden="true">
    <svg viewBox="0 0 64 64"><circle className="vi-back" cx="33" cy="33" r="27" /><g transform="translate(8 8)"><path className="vi-hot" d={art[slug][1]} /><path className="vi-line" pathLength="1" d={art[slug][0]} /></g></svg>
  </span>
);
export const FieldIcon = ({ id }: { id: FieldId }) => <Icon slug={id === "tech" ? "software" : id} />;
