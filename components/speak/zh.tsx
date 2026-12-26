"use client";
import type { ReactNode } from "react";
import dict from "@/content/i18n/zh-ui.json";
import { SayIn } from "@/lib/say";

export const Speak = ({ children }: { children: ReactNode }) => <SayIn lang="zh" dict={dict}><div lang="zh" className="other">{children}</div></SayIn>;
