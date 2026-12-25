import { agents } from "./agents";
import { foundations } from "./foundations";
import { models } from "./models";
import { production } from "./production";
import { retrieval } from "./retrieval";

export const stages = [foundations, models, retrieval, agents, production];

export const modules = stages.flatMap((stage) =>
  stage.modules.map((module) => ({ ...module, stage: stage.title })),
).map((module, i) => ({
  ...module,
  number: i + 1,
  // Rotate the options so the correct one is not always in the same place.
  quiz: module.quiz.map((question, n) => {
    const size = question.options.length;
    const shift = (i * 2 + n) % size;
    return {
      ...question,
      options: question.options.map((_, j) => question.options[(j + shift) % size]),
      answer: (question.answer - shift + size) % size,
    };
  }),
}));

export const totalHours = modules.reduce((sum, m) => sum + m.hours, 0);

/** What the client needs for progress. Keeps lesson text out of shared bundles. */
export const outline = stages.map((stage) => ({
  id: stage.id,
  title: stage.title,
  modules: stage.modules.map(({ slug, title }) => ({ slug, title })),
}));

export type Outline = typeof outline;
