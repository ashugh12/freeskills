import type { Metadata } from "next";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { doors } from "@/content/explore";
import { site } from "@/lib/site";

type Props = { params: Promise<{ door: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => doors.map(({ id }) => ({ door: id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { door } = await params, d = doors.find((x) => x.id === door)!;
  return { title: d.name, description: `${d.line}. ${d.ways.map((w) => w.name).join(", ")}.`, alternates: { canonical: `${site.url}/explore/${d.id}/` } };
}

export default async function DoorPage({ params }: Props) {
  const { door } = await params, d = doors.find((x) => x.id === door)!;
  return (
    <div className="choose wrap">
      <h1>{d.ask}</h1>
      <p className="lead">{d.name}. <Link href="/explore/">Choose something else</Link></p>
      <ul className="bt">{d.ways.map((w) => <li key={w.href}><Link href={w.href}><Picture slug={w.icon} /><span><strong>{w.name}</strong><span>{w.line}</span></span></Link></li>)}</ul>
    </div>
  );
}
