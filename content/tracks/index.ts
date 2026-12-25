import { trainer } from "./ai-trainer";
import { harness } from "./agent-harness-engineer";
import { benchmarks } from "./benchmark-engineer";
import { evals } from "./eval-engineer";
import { rl } from "./rl-environment-engineer";
import { shuffleQuiz } from "../shuffle";

export const tracks = [trainer, rl, evals, benchmarks, harness].map((track, t) => ({
  ...track,
  lessons: track.lessons.map((lesson, i) => ({
    ...lesson,
    number: i + 1,
    /** Used for progress, so it never clashes with a foundation module. */
    id: `${track.slug}/${lesson.slug}`,
    quiz: shuffleQuiz(lesson.quiz, t + i),
  })),
}));
