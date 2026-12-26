"use client";
import { useEffect, useSyncExternalStore } from "react";

/** Where the Next button leads. A page can say it, and a screen inside a page can say it more exactly. */
export type Turn = { label: string; href?: string; go?: () => void };
export type Turns = { next?: Turn; back?: Turn };
type Level = "page" | "screen";
let said: Record<Level, Turns | null> = { page: null, screen: null };
const listeners = new Set<() => void>(), none = said;
const tell = () => listeners.forEach((f) => f());
const say = (level: Level, t: Turns | null) => { said = { ...said, [level]: t }; tell(); };

export function useTurns(level: Level, t: Turns | null, key: string) {
  useEffect(() => { say(level, t); return () => say(level, null); }, [key]); // the key says what changed
}
export const useSaid = () => useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, () => said, () => none);

type Nav = EventTarget & { canGoBack: boolean; canGoForward: boolean };
const nav = () => (typeof window === "undefined" ? undefined : (window as unknown as { navigation?: Nav }).navigation);
const watch = (f: () => void) => { const n = nav(); n?.addEventListener("currententrychange", f); addEventListener("popstate", f); return () => { n?.removeEventListener("currententrychange", f); removeEventListener("popstate", f); }; };
/** Only screens of this site count, so Back never throws anybody out. */
export const useCanBack = () => useSyncExternalStore(watch, () => nav()?.canGoBack ?? false, () => false);
export const useCanForward = () => useSyncExternalStore(watch, () => nav()?.canGoForward ?? false, () => false);
/** A new screen on the same page, so that Back returns to the one before. */
export const enter = (hash: string) => history.pushState(null, "", `#${hash}`);
