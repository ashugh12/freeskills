import { PartPage, partMeta } from "@/components/PartPage";
import { motionOf, motions } from "@/content/ux/motion";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => motions.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props) => partMeta(motionOf((await params).id)!, "motion");
export default async function Page({ params }: Props) { return <PartPage p={motionOf((await params).id)!} room="motion" list={motions} />; }
