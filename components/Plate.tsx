import { Icon as Picture } from "@/components/Icon";
/** One important word inside a sentence, on a small plate with its icon. */
export const Plate = ({ icon, tone, end, children }: { icon: string; tone?: "ink"; end?: string; children: React.ReactNode }) => <span className="plate-in"><span className="plate" data-tone={tone}><Picture slug={icon} />{children}</span>{end}</span>;
