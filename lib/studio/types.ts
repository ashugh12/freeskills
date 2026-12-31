/** A film is a storyboard: a list of scenes, counted in beats. Every cut falls on the beat, and any moment can be drawn from the time alone. */
export type Tone = "light" | "dark" | "colour";
export type Colour = "violet" | "coral" | "blue" | "green" | "ink";
export type Shape = "wide" | "tall" | "square";
export type Music = "pulse" | "soft" | "drive" | "none";
export type Into = "cut" | "circle" | "pixels" | "dots" | "push" | "rise" | "zoom";
export type Value = string | number | string[];
export type Scene = { use: string; beats?: number; tone?: Tone; back?: string; into?: Into } & Record<string, Value | undefined>;
export type FilmPlan = { title: string; shape?: Shape; colour?: Colour; bpm?: number; music?: Music; scenes: Scene[] };

/** What one field of a scene takes. The checker, the connector and the page all read this, so they always agree. */
export type Field = { kind: "text" | "list" | "number" | "pick"; about: string; example: Value; /** Longest text, or most items. */ most?: number; /** Longest item in a list. */ each?: number; least?: number; options?: string[]; needed?: boolean };
export type Sound = "kick" | "hat" | "clap" | "tick" | "pop" | "key" | "whoosh" | "rise" | "boom" | "chime" | "click";
/** `at` is in beats from the start of the scene. */
export type Cue = { at: number; play: Sound; power?: number; pitch?: number };
export type Palette = { bg: string; card: string; ink: string; soft: string; line: string; a1: string; a2: string; a3: string; a4: string; on: string; dark: boolean };
export type Shot = { c: CanvasRenderingContext2D; w: number; h: number; /** One hundredth of the shorter side. */ u: number; /** Seconds since the scene began. */ t: number; /** Beats since the scene began. */ b: number; beats: number; /** Seconds in one beat. */ beat: number; P: Palette; f: Record<string, Value>; tall: boolean; /** Tall or square: things stand below each other. */ slim: boolean };
export type Module = {
  id: string; name: string; /** What people see. */ line: string; /** Why it works, and when to use it. */ why: string; /** How it is made, for people who want to learn it. */ how: string[];
  fields: Record<string, Field>; beats: [least: number, good: number, most: number]; tone?: Tone;
  /** The words people have to read, to check the time they get. */ read: (f: Record<string, Value>) => string;
  draw: (s: Shot) => void; sounds?: (f: Record<string, Value>, beats: number) => Cue[];
};
