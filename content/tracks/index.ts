import { everyday } from "./everyday-ai";
import { openSource } from "./open-source";
import { trainer } from "./ai-trainer";
import { harness } from "./agent-harness-engineer";
import { benchmarks } from "./benchmark-engineer";
import { evals } from "./eval-engineer";
import { rl } from "./rl-environment-engineer";
import { shuffleQuiz } from "../shuffle";

/** Jobs for people who code. */
export const isEngineering = (slug: string) => !["ai-trainer", "open-source", "everyday-ai"].includes(slug);

export const tracks = [everyday, trainer, rl, evals, benchmarks, harness, openSource].map((track, t) => ({
  ...track,
  lessons: track.lessons.map((lesson, i) => ({
    ...lesson,
    number: i + 1,
    /** Used for progress, so it never clashes with a foundation module. */
    id: `${track.slug}/${lesson.slug}`,
    quiz: shuffleQuiz(lesson.quiz, t + i),
  })),
}));
