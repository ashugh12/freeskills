"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { Lang } from "@/lib/lang";

type Dict = Record<string, string>;
const Ctx = createContext<{ lang: Lang; dict: Dict }>({ lang: "en", dict: {} });
export type Say = (text: string, fill?: Record<string, string | number>) => string;
export const put = (text: string, fill?: Record<string, string | number>) => (fill ? text.replace(/\{(\w+)\}/g, (m, k) => String(fill[k] ?? m)) : text);
export const SayIn = ({ lang, dict, children }: { lang: Lang; dict: Dict; children: ReactNode }) => <Ctx.Provider value={{ lang, dict }}>{children}</Ctx.Provider>;
/** The English sentence is the key. Without a translation, the English one is shown. */
export function useSay(): Say { const { dict } = useContext(Ctx); return (text, fill) => put(dict[text] ?? text, fill); }
export const useLangNow = () => useContext(Ctx).lang;
/** For components that run on the server. */
export function T({ children, ...fill }: { children: string } & Record<string, string | number>) { return <>{useSay()(children, fill)}</>; }
