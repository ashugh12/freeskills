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

/** A prompt students complete with their own details. {id} marks where a field goes. */
export type Prompt = {
  intro: string;
  template: string;
  fields: { id: string; label: string; value: string }[];
  /** Follow-up messages to send next. */
  then: string[];
  /** The right answer, when the example has one. */
  check?: string;
};

export type TrackLesson = Omit<Module, "hours" | "keys" | "watch"> & {
  gist: string;
  /** Shell commands to show before the Python sample. */
  terminal?: string;
  /** Replaces the code sample for people who do not code. */
  prompt?: Prompt;
  /** A file students copy and reuse, shown in full. */
  template?: string;
  /** Path in the repository to a full worked example. */
  example?: string;
};

export type Track = {
  slug: string;
  title: string;
  short: string;
  job: string;
  /** Replaces the default line about needing Python. */
  needs?: string;
  /** Foundation modules worth finishing first. */
  basics: string[];
  keys: Key[];
  lessons: TrackLesson[];
  opportunity: {
    /** Replaces the default headings when this is not a job. */
    labels?: { titles: string; asks: string; waysIn: string; example: string };
    /** Words to type into a job search. */
    titles: string[];
    asks: string[];
    waysIn: string[];
    /** A real listing, kept as an example of what employers ask for. */
    example: Link & { note: string };
  };
  project: { task: string; done: string[] };
};
