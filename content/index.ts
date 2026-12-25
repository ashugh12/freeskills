import { agents } from "./agents";
import { foundations } from "./foundations";
import { models } from "./models";
import { production } from "./production";
import { retrieval } from "./retrieval";
import { shuffleQuiz } from "./shuffle";

export const stages = [foundations, models, retrieval, agents, production];

export const modules = stages.flatMap((stage) =>
  stage.modules.map((module) => ({ ...module, stage: stage.title })),
).map((module, i) => ({
  ...module,
  number: i + 1,
  quiz: shuffleQuiz(module.quiz, i),
}));

export const totalHours = modules.reduce((sum, m) => sum + m.hours, 0);

/** What the client needs for progress. Keeps lesson text out of shared bundles. */
export const outline = stages.map((stage) => ({
  id: stage.id,
  title: stage.title,
  modules: stage.modules.map(({ slug, title }) => ({ slug, title })),
}));

export type Outline = typeof outline;
