/* One pen for all branches: a dark line and one yellow shape. */
const art: Record<string, [line: string, fill: string]> = {
  ai: ["M12 14l12-6M12 14l12 10M12 34l12-10M12 34l12 6M24 8l12 16M24 24h12M24 40l12-16", "M36 19a5 5 0 1 0 .1 0zM12 10a4 4 0 1 0 .1 0zM12 30a4 4 0 1 0 .1 0z"],
  web: ["M6 10h36v28H6zM6 18h36M11 14h.1M16 14h.1", "M11 23h12v10H11z"],
  software: ["M16 14L6 24l10 10M32 14l10 10-10 10", "M20 20h8v8h-8z"],
  data: ["M8 12v24c0 3 7 6 16 6s16-3 16-6V12M8 24c0 3 7 6 16 6s16-3 16-6", "M24 6c9 0 16 3 16 6s-7 6-16 6-16-3-16-6 7-6 16-6z"],
  cybersecurity: ["M15 22v-6a9 9 0 0 1 18 0v6", "M10 22h28v20H10zM24 30v5"],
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
};
export const BranchIcon = ({ slug }: { slug: string }) => (
  <svg className="branch-icon" viewBox="0 0 48 48" aria-hidden="true"><path d={art[slug][0]} /><path className="hue" d={art[slug][1]} /></svg>
);
