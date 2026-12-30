/** What the telephone can do: press one number, or dial a word letter by letter. */
export type Dialler = { dial: (what: string | number) => Promise<void> };
/** The order on the dial, from the first hole against the clock. */
export const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const LETTERS = ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"];
/** The number of a letter, as on an old telephone. */
const digit = (c: string) => (/\d/.test(c) ? +c : LETTERS.findIndex((x) => x.includes(c)) + 2) % 10;
/** One number stays one number. A word gives its first three letters. */
export const digits = (what: string | number) => (typeof what === "number" ? [what] : [...what.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 3)].map(digit));
