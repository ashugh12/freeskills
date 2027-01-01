import { Frontend, frontendHead } from "@/components/InLanguage";

export const metadata = frontendHead("hi");
export default function Page() { return <Frontend lang="hi" />; }
