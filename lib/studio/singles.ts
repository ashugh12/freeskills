import { check } from "./check";
import { moduleOf, modules } from "./scenes";
import type { FilmPlan } from "./types";

/** A film of one scene, with its own example words. */
export const example = (id: string): FilmPlan => { const m = moduleOf(id)!; return check({ title: m.name, shape: "wide", colour: "violet", music: "pulse", scenes: [{ use: id, ...Object.fromEntries(Object.entries(m.fields).map(([k, f]) => [k, f.example])) }] }).plan!; };
/** `still` is the second that shows the scene best. */
export const singles = modules.map((m) => ({ m, plan: example(m.id), still: m.id === "still-mark" ? 3.6 : m.id === "arc-word" ? 1.4 : m.beats[1] * 0.5 * 0.88 }));
