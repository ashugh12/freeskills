"use client";
import type { ReactNode } from "react";
import dict from "@/content/i18n/hi-ui.json";
import { SayIn } from "@/lib/say";

/** Everything inside speaks Hindi. */
export const Hindi = ({ children }: { children: ReactNode }) => <SayIn lang="hi" dict={dict}><div lang="hi" className="hindi">{children}</div></SayIn>;
