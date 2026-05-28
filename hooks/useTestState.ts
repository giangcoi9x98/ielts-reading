"use client";
import { useState, useCallback } from "react";
import { testData, getBandScore } from "@/data/test";

export type Answers = Record<number, string>; // questionId -> answer string

export interface ScoreResult {
  correct: number;
  total: number;
  band: number;
  breakdown: { id: number; userAnswer: string; correctAnswer: string; isCorrect: boolean }[];
}

export function useTestState() {
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<ScoreResult | null>(null);

  const setAnswer = useCallback((questionId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const clearAnswer = useCallback((questionId: number) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  const submit = useCallback(() => {
    const breakdown = testData.questions.map((q) => {
      const userAnswer = (answers[q.id] ?? "").trim().toLowerCase();
      const correct = q.correctAnswer.trim().toLowerCase();
      return {
        id: q.id,
        userAnswer: answers[q.id] ?? "",
        correctAnswer: q.correctAnswer,
        isCorrect: userAnswer === correct,
      };
    });
    const correct = breakdown.filter((b) => b.isCorrect).length;
    setResult({
      correct,
      total: testData.questions.length,
      band: getBandScore(correct),
      breakdown,
    });
    setSubmitted(true);
  }, [answers]);

  const reset = useCallback(() => {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
  }, []);

  return { answers, setAnswer, clearAnswer, submitted, submit, result, reset };
}
