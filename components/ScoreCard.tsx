"use client";
import type { ScoreResult } from "@/hooks/useTestState";

interface Props {
  result: ScoreResult;
  onRetry: () => void;
}

export default function ScoreCard({ result, onRetry }: Props) {
  const pct = Math.round((result.correct / result.total) * 100);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Test Complete</h2>
        <div className="text-6xl font-extrabold text-blue-700 my-4">{result.band.toFixed(1)}</div>
        <p className="text-gray-500 text-sm">Estimated IELTS Band Score</p>
        <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-100">
          <div>
            <p className="text-3xl font-bold text-gray-900">{result.correct}<span className="text-lg text-gray-400">/{result.total}</span></p>
            <p className="text-xs text-gray-500 mt-1">Correct answers</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">{pct}<span className="text-lg text-gray-400">%</span></p>
            <p className="text-xs text-gray-500 mt-1">Score</p>
          </div>
        </div>
        <button
          onClick={onRetry}
          className="mt-6 px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>

      <h3 className="text-sm font-bold text-gray-700 mb-3">Question by Question</h3>
      <div className="space-y-1.5">
        {result.breakdown.map((b) => (
          <div
            key={b.id}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
              b.isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
            }`}
          >
            <span className={`font-bold w-6 text-right ${b.isCorrect ? "text-green-700" : "text-red-700"}`}>
              {b.id}
            </span>
            <span className={`w-4 text-center ${b.isCorrect ? "text-green-600" : "text-red-600"}`}>
              {b.isCorrect ? "✓" : "✗"}
            </span>
            <span className="flex-1 text-gray-700">
              Your answer: <span className="font-medium">{b.userAnswer || "—"}</span>
            </span>
            {!b.isCorrect && (
              <span className="text-green-700 font-medium">
                Correct: {b.correctAnswer}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
