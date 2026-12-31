import { PartPage, partMeta } from "@/components/PartPage";
import { ideaOf, ideas } from "@/content/ideas";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ideas.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props) => partMeta(ideaOf((await params).id)!, "app");
export default async function Page({ params }: Props) { return <PartPage p={ideaOf((await params).id)!} room="app" list={ideas} />; }
