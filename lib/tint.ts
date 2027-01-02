/** Turns the lavender of the site into another colour. Only the hue and the strength change. The lightness stays, so text is as easy to read as before. */
type Lab = { l: number; c: number; h: number };
const line = (x: number) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4), curve = (x: number) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
export function toLch(hex: string): Lab {
  const [r, g, b] = [1, 3, 5].map((i) => line(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, q = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(a, q), h: ((Math.atan2(q, a) * 180) / Math.PI + 360) % 360 };
}
const rgb = ({ l, c, h }: Lab) => {
  const a = c * Math.cos((h * Math.PI) / 180), q = c * Math.sin((h * Math.PI) / 180), L = (l + 0.3963377774 * a + 0.2158037573 * q) ** 3, M = (l - 0.1055613458 * a - 0.0638541728 * q) ** 3, S = (l - 0.0894841775 * a - 1.291485548 * q) ** 3;
  return [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S];
};
/** A screen cannot show every colour. If one is too strong, it gets weaker until it fits, and never lighter or darker. */
export function toHex(x: Lab): string {
  let c = x.c; while (c > 0 && rgb({ ...x, c }).some((v) => v < -0.0005 || v > 1.0005)) c -= 0.002;
  return `#${rgb({ ...x, c: Math.max(0, c) }).map((v) => Math.round(Math.min(1, Math.max(0, curve(Math.min(1, Math.max(0, v))))) * 255).toString(16).padStart(2, "0")).join("")}`;
}
/** hue from 0 to 360. strength: 1 is as strong as our lavender, 0 is grey. */
export type Look = { hue: number; strength: number };
export const own: Look = { hue: 288, strength: 1 };
/** Is this one of our lavenders, or a grey with a little of it? The yellow marker, red and green stay as they are. */
export const ours = (hex: string) => { const { c, h } = toLch(hex); return c > 0.004 && h > 262 && h < 318; };
export function tint(hex: string, look: Look): string {
  if (!/^#[0-9a-f]{6}$/i.test(hex) || !ours(hex)) return hex;
  const x = toLch(hex); return toHex({ l: x.l, c: x.c * look.strength, h: (x.h - own.hue + look.hue + 360) % 360 });
}
const shine = (hex: string) => { const [r, g, b] = [1, 3, 5].map((i) => line(parseInt(hex.slice(i, i + 2), 16) / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
/** The contrast of two colours, from 1 to 21. Text needs 4.5. */
export const contrast = (a: string, b: string) => { const [x, y] = [shine(a), shine(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
/** The seven jobs of a colour in a theme. */
export function rolesOf(look: Look) {
  const at = (l: number, c: number) => toHex({ l, c: c * look.strength, h: look.hue });
  return { page: at(0.987, 0.006), soft: at(0.962, 0.016), line: at(0.9, 0.036), middle: at(0.78, 0.085), main: at(0.514, 0.131), deep: at(0.37, 0.11), ink: at(0.215, 0.022) };
}
export type Roles = ReturnType<typeof rolesOf>;
