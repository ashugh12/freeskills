import "@fontsource-variable/anek-devanagari";
import "@fontsource/kalam/devanagari-700.css";
import { Speak } from "@/components/speak/hi";

export default function Layout({ children }: { children: React.ReactNode }) { return <Speak>{children}</Speak>; }
