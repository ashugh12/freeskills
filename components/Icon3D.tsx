import type { FieldId } from "@/content/jobs";
import { site } from "@/lib/site";

/** Our own objects, modelled and rendered in Blender. The models are in scripts/icons. Always beside a name, so silent for screen readers. */
export const Icon3D = ({ slug, big }: { slug: string; big?: boolean }) => <span className="i3" data-big={big} aria-hidden="true"><img src={`${site.basePath}/icons/${slug}.webp`} width={256} height={256} alt="" loading={big ? "eager" : "lazy"} decoding="async" /></span>;
export const Field3D = ({ id }: { id: FieldId }) => <Icon3D slug={id === "tech" ? "software" : id} />;
