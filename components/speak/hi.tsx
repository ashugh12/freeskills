"use client";
import type { ReactNode } from "react";
import dict from "@/content/i18n/hi-ui.json";
import { SayIn } from "@/lib/say";

export const Speak = ({ children }: { children: ReactNode }) => <SayIn lang="hi" dict={dict}><div lang="hi" className="other hindi">{children}</div></SayIn>;
