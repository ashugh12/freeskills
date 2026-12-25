export type Link = {
  title: string;
  by: string;
  url: string;
  /** Date the page was last opened and read. Leave out if nobody has re-checked it. */
  checked?: string;
};

export type Question = {
  q: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  why: string;
};

export type Module = {
  slug: string;
  title: string;
  hours: number;
  outcome: string;
  lesson: string[];
  mistake: string;
  watch?: Link & { why: string };
  read: (Link & { why: string })[];
  build: { task: string; done: string[] };
  quiz: Question[];
};

export type Stage = { id: string; title: string; summary: string; modules: Module[] };
