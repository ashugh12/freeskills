"use client";
import { createContext } from "react";
/** Inside a course, a part of a screen can be the one that leads on, such as the last word card. */
export const Flow = createContext<{ name: string; go: () => void } | null>(null);
