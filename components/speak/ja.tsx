"use client";
import type { ReactNode } from "react";
import dict from "@/content/i18n/ja-ui.json";
import { SayIn } from "@/lib/say";

export const Speak = ({ children }: { children: ReactNode }) => <SayIn lang="ja" dict={dict}><div lang="ja" className="other">{children}</div></SayIn>;
