"use client";
import type { TrueFalseQuestion } from "@/data/types";

interface Props {
  question: TrueFalseQuestion;
  answer: string;
  onChange: (value: string) => void;
  submitted: boolean;
  passage3?: boolean; // passage 3 uses YES/NO/NOT GIVEN
}

const OPTIONS_TF = ["TRUE", "FALSE", "NOT GIVEN"] as const;
const OPTIONS_YN = ["YES", "NO", "NOT GIVEN"] as const;

export default function TrueFalseQuestionView({ question, answer, onChange, submitted, passage3 }: Props) {
  const options = passage3 ? OPTIONS_YN : OPTIONS_TF;
  const isCorrect = answer.toLowerCase() === question.correctAnswer.toLowerCase();

  return (
    <div className="mb-4">
      <p className="text-sm font-medium text-gray-800 mb-2">
        <span className="font-bold text-blue-700 mr-2">{question.id}</span>
        {question.statement}
      </p>
      <div className="flex gap-2 flex-wrap">
        {options.map((opt) => {
          const selected = answer === opt;
          let cls = "px-3 py-1.5 text-xs font-semibold rounded border cursor-pointer transition-colors ";
          if (submitted) {
            if (opt === question.correctAnswer) {
              cls += "bg-green-100 border-green-500 text-green-800";
            } else if (selected && !isCorrect) {
              cls += "bg-red-100 border-red-500 text-red-800";
            } else {
              cls += "bg-gray-50 border-gray-300 text-gray-500";
            }
          } else {
            cls += selected
              ? "bg-blue-600 border-blue-600 text-white"
              : "bg-white border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-400";
          }
          return (
            <button key={opt} className={cls} onClick={() => !submitted && onChange(opt)} disabled={submitted}>
              {opt}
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
