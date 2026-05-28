"use client";
import type { PeopleMatchQuestion } from "@/data/types";

interface Props {
  question: PeopleMatchQuestion;
  answer: string;
  onChange: (value: string) => void;
  submitted: boolean;
}

export default function PeopleMatchView({ question, answer, onChange, submitted }: Props) {
  const isCorrect = answer === question.correctAnswer;

  return (
    <div className="mb-4">
      <p className="text-sm text-gray-800 mb-2">
        <span className="font-bold text-blue-700 mr-2">{question.id}</span>
        {question.statement}
      </p>
      <div className="flex gap-2 flex-wrap">
        {question.people.map((person) => {
          const selected = answer === person.letter;
          let cls = "px-3 py-1.5 text-xs font-semibold rounded border cursor-pointer transition-colors ";
          if (submitted) {
            if (person.letter === question.correctAnswer) {
              cls += "bg-green-100 border-green-500 text-green-800";
            } else if (selected && !isCorrect) {
              cls += "bg-red-100 border-red-500 text-red-800";
            } else {
              cls += "bg-gray-50 border-gray-200 text-gray-400";
            }
          } else {
            cls += selected
              ? "bg-blue-600 border-blue-600 text-white"
              : "bg-white border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-400";
          }
          return (
            <button key={person.letter} className={cls} onClick={() => !submitted && onChange(person.letter)} disabled={submitted}>
              {person.letter}. {person.name}
            </button>
          );
        })}
      </div>
      {submitted && (
        <p className={`text-xs mt-1 ${isCorrect ? "text-green-700" : "text-red-700"}`}>
          {isCorrect ? "✓ Correct" : `✗ Answer: ${question.correctAnswer}${answer ? ` (Your answer: ${answer})` : " (No answer)"}`}
        </p>
      )}
    </div>
  );
}
