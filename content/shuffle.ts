import type { Question } from "./types";

/** Rotates the options so the correct one is not always in the same place. */
export const shuffleQuiz = (quiz: Question[], seed: number): Question[] =>
  quiz.map((question, n) => {
    const size = question.options.length;
    const shift = (seed * 2 + n) % size;
    return {
      ...question,
      options: question.options.map((_, j) => question.options[(j + shift) % size]),
      answer: (question.answer - shift + size) % size,
    };
  });
