import { listed } from "@/components/MagicPage";
import book from "@/content/dial.json";

/** The ten entries of one topic, so that a second topic costs a few kilobytes and not the whole book. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => listed.map((t) => ({ file: `${t.id}.json` }));
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) { return Response.json((book.topics as Record<string, unknown>)[(await params).file.replace(/\.json$/, "")]); }
