import Link from "@/components/Go";

/** One thing to do after this page, and never two. */
export const NextStep = ({ href, name, line, count }: { href: string; name: string; line: string; count?: string }) => <Link className="next-step" href={href} data-count={count}><span>{line}</span><strong>{name}</strong></Link>;
