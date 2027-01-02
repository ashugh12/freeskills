import { aiSystemDesign } from "./ai-system-design";
import { aiTraining } from "./ai-training";
import { accessibility } from "./accessibility";
import { forwardDeployed } from "./forward-deployed";
import type { Pick } from "./types";

/** Newest first. The Learn page shows the first hot one and the first underdog. */
export const picks: Pick[] = [aiSystemDesign, aiTraining, forwardDeployed, accessibility];
export const pickOf = (id: string) => picks.find((p) => p.id === id);
export const pickReads = (p: Pick) => p.stages.flatMap((s) => s.reads);
