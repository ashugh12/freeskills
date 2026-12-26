"use client";
import type { ReactNode } from "react";
import dict from "@/content/i18n/fr-ui.json";
import { SayIn } from "@/lib/say";

export const Speak = ({ children }: { children: ReactNode }) => <SayIn lang="fr" dict={dict}><div lang="fr" className="other">{children}</div></SayIn>;
