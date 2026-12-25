"use client";
import { useEffect, useRef, useState } from "react";
import { readNote, saveNote } from "@/lib/notes";

export function Answer({ id, question, answer }: { id: string; question: string; answer: string }) {
  const box = useRef<HTMLTextAreaElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => { if (box.current) box.current.value = readNote(id); }, [id]);
  return (
    <div className="answer">
      <label htmlFor={`note-${id}`}>{question}</label>
      <textarea id={`note-${id}`} ref={box} rows={4} placeholder="Write your answer first. It is saved in this browser only." onChange={(e) => saveNote(id, e.target.value)} />
      {!shown && <button type="button" className="button quiet" onClick={() => setShown(true)}>Compare with our answer</button>}
      <div role="status">{shown && <p className="our-answer"><b>Our answer.</b> {answer}</p>}</div>
    </div>
  );
}
