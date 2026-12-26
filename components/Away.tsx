import { T } from "@/lib/say";
import { player } from "@/lib/video";

/** Says in words, for screen readers, what a link will do. */
export const Away = ({ url }: { url: string }) => <span className="sr-only">{" "}<T>{player(url) ? "(plays beside the page)" : "(opens in a new tab)"}</T></span>;
