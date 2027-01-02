"use client";
import { useEffect } from "react";
import { freshen } from "@/lib/look";

/** Runs before the first paint, so a visitor with an own theme never sees the lavender first. */
export const first = 'try{var c=localStorage.getItem("freeskills-look-css");if(c){var s=document.createElement("style");s.id="look";s.textContent=c;document.head.append(s)}}catch(e){}';
export function Look() { useEffect(() => { freshen(); }, []); return <script dangerouslySetInnerHTML={{ __html: first }} />; }
