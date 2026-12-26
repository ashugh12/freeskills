import { BranchIcon } from "@/components/BranchIcon";
import { FieldIcon } from "@/components/FieldIcon";
import type { FieldId } from "@/content/jobs";

/** Our own 3D tile: a thick block, seen from above, with a drawing on top. It rises when pointed at. */
type Tone = "yellow" | "blue" | "ink" | "white";
export const Icon3D = ({ slug, tone = "yellow", big }: { slug: string; tone?: Tone; big?: boolean }) => <span className="d3" data-tone={tone} data-big={big} aria-hidden="true"><span className="d3-top"><BranchIcon slug={slug} /></span></span>;
export const Field3D = ({ id }: { id: FieldId }) => <span className="d3" data-tone="yellow" aria-hidden="true"><span className="d3-top"><FieldIcon id={id} /></span></span>;

/** Each platform has one colour here, so a list can be read at a glance. These are our tiles, not their logos. */
const tones: Record<string, Tone> = { mercor: "blue", begun: "yellow", micro1: "ink" };
export const toneOf = (platform: string): Tone => tones[platform] ?? "white";
export const Company3D = ({ id, name }: { id: string; name: string }) => <span className="d3" data-tone={toneOf(id)} aria-hidden="true"><span className="d3-top"><b>{name[0].toUpperCase()}</b></span></span>;

const kinds: [RegExp, string][] = [
  [/gpu|cuda|kernel expert|trainium|model speed/i, "ai-inference"], [/security|cyber|vulnerab|penetration|safety/i, "security"], [/embedded|firmware|chip|hardware|electrical|electromag|pcb|robot|vivado|sysml|systems and integration/i, "embedded"],
  [/full.stack/i, "full-stack"], [/frontend|web|design|interface|game|android/i, "frontend"], [/environment|\brl\b/i, "rl-engineer"], [/evaluat|rubric|audit|bench/i, "eval-engineer"], [/agent|ai-native|ai engineer|workflow|advocate/i, "agentic-engineer"],
  [/quant|trad|math|codeforces/i, "quant"], [/data|analy|statistic|intelligence/i, "data-engineer"], [/devops|aws|kubernetes|platform|reliability|network|cloud/i, "cloud"], [/machine learning|scientist|research/i, "ai"], [/backend/i, "backend"],
];
/** A drawing that suits the title of a role. */
export const iconFor = (title: string) => kinds.find(([k]) => k.test(title))?.[1] ?? "software";
