import { PartPage, partMeta } from "@/components/PartPage";
import { pieceOf, pieces } from "@/content/ux";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => pieces.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props) => partMeta(pieceOf((await params).id)!, "ux");
export default async function Page({ params }: Props) { return <PartPage p={pieceOf((await params).id)!} room="ux" list={pieces} />; }
