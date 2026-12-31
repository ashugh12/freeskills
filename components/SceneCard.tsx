"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Thumb = dynamic(() => import("@/components/SceneThumb"), { ssr: false });
/** One film scene. The drawing code loads only when somebody comes near it. */
export function SceneCard({ id, name }: { id: string; name: string }) {
  const box = useRef<HTMLSpanElement>(null), [near, setNear] = useState(false);
  useEffect(() => { const eye = new IntersectionObserver((l) => { if (l.some((x) => x.isIntersecting)) { eye.disconnect(); setNear(true); } }, { rootMargin: "300px" }); eye.observe(box.current!); return () => eye.disconnect(); }, []);
  return <span ref={box} className="scene">{near ? <Thumb id={id} name={name} /> : <span className="fx" />}</span>;
}
