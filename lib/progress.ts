"use client";
import { useSyncExternalStore } from "react";

const KEY = "freeskills-path-v1";
const NONE: string[] = [];
const listeners = new Set<() => void>();
let done: string[] | null = null;

function load(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
const read = () => (done ??= load());
const notify = () => listeners.forEach((listener) => listener());

function onStorage(event: StorageEvent) {
  if (event.key === KEY) {
    done = load();
    notify();
  }
}
function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function toggleDone(slug: string) {
  const current = read();
  done = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
  try {
    localStorage.setItem(KEY, JSON.stringify(done));
  } catch {
    // Private windows may block storage. Progress still works until the tab closes.
  }
  notify();
}

export function markDone(id: string) {
  if (!read().includes(id)) toggleDone(id);
}

export const useDone = () => useSyncExternalStore(subscribe, read, () => NONE);
