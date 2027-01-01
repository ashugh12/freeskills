/** Makes every size of the icon from public/icon.svg. Run it again only if the logo changes: npx tsx scripts/write-icons.ts */
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const svg = readFileSync("public/icon.svg", "utf8"), full = svg.replace('rx="9" fill="#17171b"', 'fill="#17171b"'); // phones cut the corners themselves
const png = (s: string, size: number) => sharp(Buffer.from(s), { density: 72 * (size / 32) * 2 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
async function main() {
  if (full === svg) throw new Error("public/icon.svg has changed: look at the line about the corners");
  for (const [name, s, size] of [["icon-96", svg, 96], ["icon-192", svg, 192], ["icon-512", svg, 512], ["apple-touch-icon", full, 180]] as const) writeFileSync(`public/${name}.png`, await png(s, size));
  // favicon.ico is a small list of pictures: 6 bytes, then 16 for each, then the pictures.
  const sizes = [16, 32, 48], pics = await Promise.all(sizes.map((x) => png(svg, x))), head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let at = head.length;
  sizes.forEach((x, i) => { const o = 6 + 16 * i; head[o] = x; head[o + 1] = x; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(pics[i].length, o + 8); head.writeUInt32LE(at, o + 12); at += pics[i].length; });
  writeFileSync("public/favicon.ico", Buffer.concat([head, ...pics]));
}
main();
