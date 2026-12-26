import { deep as dataEngineer } from "./data-engineer";
import { deep as fullStack } from "./full-stack";
import { deep as agentic } from "./agentic-engineer";
import { deep as harness } from "./harness-engineer";
import { deep as evals } from "./eval-engineer";
import { deep as rl } from "./rl-engineer";
import { deep as inference } from "./ai-inference";
import { deep as infra } from "./ai-infra";
import { deep as cloud } from "./cloud";
import { deep as security } from "./security";
import { deep as quant } from "./quant";
import { deep as embedded } from "./embedded";
import type { Deep } from "./types";

/** Frontend and backend have pages of their own. All other skills share this form. */
export const deeps: Record<string, Deep> = { "data-engineer": dataEngineer, "full-stack": fullStack, "agentic-engineer": agentic, "harness-engineer": harness, "eval-engineer": evals, "rl-engineer": rl, "ai-inference": inference, "ai-infra": infra, cloud, security, quant, embedded };
