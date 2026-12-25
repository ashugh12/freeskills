export type Link = {
  title: string;
  by: string;
  url: string;
  /** Date the page was last opened and read. Leave out if nobody has re-checked it. */
  checked?: string;
};
export type Source = Link & { why: string };

export type Question = {
  q: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  why: string;
};

/** One word or idea from the 20% that does most of the work. */
export type Key = { term: string; def: string };

/** One small idea. Wrap the phrase worth remembering in **two stars**. */
export type Piece = { title: string; text: string };

export type Module = {
  slug: string;
  title: string;
  hours: number;
  outcome: string;
  keys: Key[];
  lesson: Piece[];
  mistake: string;
  watch?: Source;
  read: Source[];
  build: { task: string; done: string[] };
  quiz: Question[];
};

export type Stage = { id: string; title: string; summary: string; modules: Module[] };

export type TrackLesson = Omit<Module, "hours" | "keys" | "watch"> & { gist: string };

export type Track = {
  slug: string;
  title: string;
  short: string;
  job: string;
  /** Foundation modules worth finishing first. */
  basics: string[];
  keys: Key[];
  lessons: TrackLesson[];
  opportunity: {
    /** Words to type into a job search. */
    titles: string[];
    asks: string[];
    waysIn: string[];
    /** A real listing, kept as an example of what employers ask for. */
    example: Link & { note: string };
  };
  project: { task: string; done: string[] };
};
