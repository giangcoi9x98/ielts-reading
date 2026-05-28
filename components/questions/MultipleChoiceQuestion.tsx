"use client";
import type { MultipleChoiceQuestion } from "@/data/types";

interface Props {
  question: MultipleChoiceQuestion;
  answer: string;
  onChange: (value: string) => void;
  submitted: boolean;
}

export default function MultipleChoiceView({ question, answer, onChange, submitted }: Props) {
  const isCorrect = answer === question.correctAnswer;

  return (
    <div className="mb-5">
      <p className="text-sm font-medium text-gray-800 mb-2">
        <span className="font-bold text-blue-700 mr-2">{question.id}</span>
        {question.question}
      </p>
      <div className="space-y-1.5">
        {question.options.map((opt) => {
          const selected = answer === opt.letter;
          let cls = "flex items-start gap-2 p-2 rounded border text-sm cursor-pointer transition-colors ";
          if (submitted) {
            if (opt.letter === question.correctAnswer) {
              cls += "bg-green-50 border-green-400 text-green-800";
            } else if (selected && !isCorrect) {
              cls += "bg-red-50 border-red-400 text-red-800";
            } else {
              cls += "bg-gray-50 border-gray-200 text-gray-500";
            }
          } else {
            cls += selected
              ? "bg-blue-50 border-blue-500 text-blue-900"
              : "bg-white border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-300";
          }
          return (
            <div key={opt.letter} className={cls} onClick={() => !submitted && onChange(opt.letter)}>
              <span className="font-bold min-w-[1.25rem]">{opt.letter}</span>
              <span>{opt.text}</span>
            </div>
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
