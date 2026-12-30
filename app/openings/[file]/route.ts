import { fullTime, interns } from "@/content/openings";
import { jobs } from "@/content/jobs";
import { pack } from "@/lib/openings-file";

/** The whole lists behind the job pages. */
const files: Record<string, () => unknown> = { "internships.json": () => pack("intern", interns), "full-time.json": () => pack("full", fullTime), "contract.json": () => jobs };
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(files).map((file) => ({ file }));
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) { return Response.json(files[(await params).file]()); }
