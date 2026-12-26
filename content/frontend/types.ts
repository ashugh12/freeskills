/** One thing to read. It opens beside the page, and also has a page of its own. */
export type Read = {
  slug: string;
  title: string;
  /** Shown on the card. */
  hook: string;
  what: string;
  /** How it works, or how to do it, in order. */
  points: string[];
  /** Something to copy: code or a prompt. */
  copy?: { label: string; text: string };
  /** Words worth using, with what each one does. */
  words?: [word: string, meaning: string][];
  mistake?: string;
  tryIt?: string;
  links?: [title: string, url: string][];
};
export type Pack = { id: string; name: string; line: string; reads: Read[] };
export type Card = Pick<Read, "slug" | "title" | "hook">;
