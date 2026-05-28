"use client";
import { useState } from "react";
import { testData } from "@/data/test";
import { useTestState } from "@/hooks/useTestState";
import Timer from "@/components/Timer";
import PassageText from "@/components/PassageText";
import QuestionBlock from "@/components/QuestionBlock";
import ScoreCard from "@/components/ScoreCard";

export default function TestPage() {
  const [activePassage, setActivePassage] = useState(1);
  const { answers, setAnswer, clearAnswer, submitted, submit, result, reset } = useTestState();

  const answeredCount = Object.keys(answers).length;
  const totalQ = testData.questions.length;

  if (submitted && result) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <ScoreCard result={result} onRetry={reset} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="font-bold text-blue-700 text-sm">IELTS Reading</span>
          <span className="text-xs text-gray-400">Cambridge 20 · Test 1</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">{answeredCount}/{totalQ} answered</span>
          <Timer onExpire={submit} autoStart />
          <button
            onClick={submit}
            className="px-4 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Submit
          </button>
        </div>
      </header>

      {/* Passage tabs */}
      <div className="bg-white border-b border-gray-200 px-4 flex gap-1">
        {testData.passages.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePassage(p.id)}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors ${
              activePassage === p.id
                ? "border-blue-600 text-blue-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            Passage {p.id}
            <span className="ml-1 text-[10px] text-gray-400">Q{p.questionRange[0]}–{p.questionRange[1]}</span>
          </button>
        ))}
      </div>

      {/* Main split layout */}
      <div className="flex-1 flex overflow-hidden" style={{ height: "calc(100vh - 88px)" }}>
        {/* Left: passage */}
        <div className="w-1/2 overflow-y-auto p-6 border-r border-gray-200 bg-white">
          {testData.passages
            .filter((p) => p.id === activePassage)
            .map((p) => (
              <PassageText key={p.id} passage={p} />
            ))}
        </div>

        {/* Right: questions */}
        <div className="w-1/2 overflow-y-auto p-6 bg-gray-50">
          <QuestionBlock
            passageId={activePassage}
            answers={answers}
            setAnswer={setAnswer}
            clearAnswer={clearAnswer}
            submitted={submitted}
          />

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-4 border-t border-gray-200">
            <button
              onClick={() => setActivePassage((p) => Math.max(1, p - 1))}
              disabled={activePassage === 1}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-100 transition-colors"
            >
              ← Previous
            </button>
            {activePassage < testData.passages.length ? (
              <button
                onClick={() => setActivePassage((p) => p + 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={submit}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                Submit Test
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
