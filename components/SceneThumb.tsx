"use client";
import "@fontsource/instrument-serif/400-italic.css";
import { FilmThumb } from "@/components/FilmThumb";
import { singles } from "@/lib/studio/singles";

export default function SceneThumb({ id, name }: { id: string; name: string }) { const s = singles.find((x) => x.m.id === id)!; return <FilmThumb plan={s.plan} still={s.still} name={name} />; }
