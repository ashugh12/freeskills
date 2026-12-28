import { files } from "@/lib/ai-data";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(files).map((file) => ({ file }));
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) { return Response.json(files[(await params).file]()); }
