"use client";
import { Mini } from "@/components/Mini";
import { useState } from "react";
import type { Question } from "@/content/types";

export function Quiz({ questions }: { questions: Question[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const right = questions.filter((q, i) => picked[i] === q.answer).length;
  return (
    <div className="quiz">
      {questions.map((question, i) => {
        const choice = picked[i];
        const locked = choice !== undefined;
        return (
          <fieldset key={question.q}>
            <legend>{question.q}</legend>
            {question.options.map((option, j) => {
              const state = !locked ? "" : j === question.answer ? " right" : j === choice ? " wrong" : " dim";
              return (
                <button
                  key={option}
                  type="button"
                  className={`option${state}`}
                  aria-disabled={locked}
                  onClick={() => !locked && setPicked({ ...picked, [i]: j })}
                >
                  <span>{option}</span>
                  {locked && j === question.answer && <b>Correct</b>}
                  {locked && j === choice && j !== question.answer && <b>Your answer</b>}
                </button>
              );
            })}
            <p className="why" role="status">{locked ? question.why : ""}</p>
          </fieldset>
        );
      })}
      {answered === questions.length && (
        <p className="score">
          {right} of {questions.length} correct.{" "}
          <Mini icon="again" onClick={() => setPicked({})}>Try again</Mini>
        </p>
      )}
    </div>
  );
}
