import { BranchIcon } from "@/components/BranchIcon";
import { FieldIcon } from "@/components/FieldIcon";
import type { FieldId } from "@/content/jobs";

/** Our own 3D tile: a thick block, seen from above, with a drawing on top. It rises when pointed at. */
export type Tone = "yellow" | "blue" | "ink" | "white";
export const Icon3D = ({ slug, tone = "yellow", big }: { slug: string; tone?: Tone; big?: boolean }) => <span className="d3" data-tone={tone} data-big={big} aria-hidden="true"><span className="d3-top"><BranchIcon slug={slug} /></span></span>;
export const Field3D = ({ id }: { id: FieldId }) => <span className="d3" data-tone="yellow" aria-hidden="true"><span className="d3-top"><FieldIcon id={id} /></span></span>;
