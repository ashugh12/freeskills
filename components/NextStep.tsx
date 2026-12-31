import Link from "@/components/Go";

/** One thing to do after this page, and never two. */
export const NextStep = ({ href, name, line }: { href: string; name: string; line: string }) => <Link className="next-step" href={href}><span>{line}</span><strong>{name}</strong></Link>;
