"use client";
import type { ReactNode } from "react";
import dict from "@/content/i18n/de-ui.json";
import { SayIn } from "@/lib/say";

export const Speak = ({ children }: { children: ReactNode }) => <SayIn lang="de" dict={dict}><div lang="de" className="other">{children}</div></SayIn>;
