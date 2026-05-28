"use client";
import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import type { SentenceEndingGroup } from "@/data/types";
import type { Answers } from "@/hooks/useTestState";

interface Props {
  group: SentenceEndingGroup;
  answers: Answers;
  onSetAnswer: (id: number, val: string) => void;
  onClearAnswer: (id: number) => void;
  submitted: boolean;
  correctAnswers: Record<number, string>;
}

function EndingToken({ id, text, disabled }: { id: string; text: string; disabled: boolean }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id, disabled });
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`px-2 py-1 text-xs rounded border select-none cursor-grab active:cursor-grabbing transition-opacity ${
        isDragging ? "opacity-30" : "opacity-100"
      } bg-purple-50 border-purple-300 text-purple-800`}
    >
      <span className="font-bold mr-1">{id.split("-")[1]}</span>{text}
    </div>
  );
}

function StemDropZone({
  questionId,
  value,
  submitted,
  correct,
  correctAnswer,
  endings,
}: {
  questionId: number;
  value: string;
  submitted: boolean;
  correct: boolean;
  correctAnswer: string;
  endings: { letter: string; text: string }[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: `stem-${questionId}` });
  const endingText = endings.find((e) => e.letter === value)?.text ?? "";
  const correctText = endings.find((e) => e.letter === correctAnswer)?.text ?? "";

  let cls = "inline-flex items-center min-w-[140px] max-w-xs h-8 px-2 mx-1 text-xs rounded border-2 border-dashed transition-colors ";
  if (submitted) {
    cls += correct ? "bg-green-50 border-green-400 text-green-800" : "bg-red-50 border-red-400 text-red-800";
  } else {
    cls += value
      ? isOver ? "bg-purple-100 border-purple-500 text-purple-800" : "bg-purple-50 border-purple-400 text-purple-800"
      : isOver ? "bg-purple-50 border-purple-400" : "bg-gray-50 border-gray-300 text-gray-400";
  }

  return (
    <span ref={setNodeRef} className={cls}>
      {value ? (
        <>
          <span className="font-bold mr-1">{value}</span>
          <span className="truncate">{endingText}</span>
          {submitted && !correct && (
            <span className="ml-1 text-red-500 text-[10px] shrink-0">→{correctAnswer}</span>
          )}
        </>
      ) : submitted ? (
        <span className="text-red-400">({correctAnswer}: {correctText.slice(0, 20)}…)</span>
      ) : (
        <span>drop ending</span>
      )}
    </span>
  );
}

export default function SentenceEnding({ group, answers, onSetAnswer, onClearAnswer, submitted, correctAnswers }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  );

  // Placed letter → questionId map
  const placedLetters = new Map<string, number>(
    group.stems
      .map((s): [string, number] | null => {
        const ans = answers[s.questionId];
        return ans ? [ans, s.questionId] : null;
      })
      .filter((x): x is [string, number] => x !== null)
  );

  const availableEndings = group.endings.filter((e) => !placedLetters.has(e.letter));

  const handleDragStart = useCallback((e: DragStartEvent) => {
    setActiveId(String(e.active.id));
  }, []);

  const handleDragEnd = useCallback((e: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = e;
    const dragId = String(active.id); // e.g. "ending-B" or "ending-C"
    const letter = dragId.split("-")[1];

    if (!over) {
      // Return to pool if was placed
      const qId = placedLetters.get(letter);
      if (qId) onClearAnswer(qId);
      return;
    }

    const overId = String(over.id);

    if (overId === "ending-pool") {
      const qId = placedLetters.get(letter);
      if (qId) onClearAnswer(qId);
      return;
    }

    if (overId.startsWith("stem-")) {
      const targetQId = parseInt(overId.replace("stem-", ""));
      // Clear from previous slot if any
      const prevQId = placedLetters.get(letter);
      if (prevQId && prevQId !== targetQId) onClearAnswer(prevQId);
      // Return displaced letter to pool
      if (answers[targetQId] && answers[targetQId] !== letter) onClearAnswer(targetQId);
      onSetAnswer(targetQId, letter);
    }
  }, [answers, placedLetters, onSetAnswer, onClearAnswer]);

  const { setNodeRef: poolRef, isOver: poolOver } = useDroppable({ id: "ending-pool" });
  const activeEnding = activeId ? group.endings.find((e) => `ending-${e.letter}` === activeId) : null;

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="mb-6">
        <div className="space-y-2 mb-4">
          {group.stems.map((stem) => {
            const val = answers[stem.questionId] ?? "";
            const correct = val === (correctAnswers[stem.questionId] ?? "");
            return (
              <div key={stem.questionId} className="text-sm text-gray-800">
                <span className="font-bold text-blue-700 mr-2">{stem.questionId}</span>
                {stem.text}{" "}
                <StemDropZone
                  questionId={stem.questionId}
                  value={val}
                  submitted={submitted}
                  correct={correct}
                  correctAnswer={correctAnswers[stem.questionId] ?? ""}
                  endings={group.endings}
                />
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div
            ref={poolRef}
            className={`flex flex-wrap gap-2 p-3 rounded-lg border-2 border-dashed transition-colors min-h-[48px] ${
              poolOver ? "bg-purple-50 border-purple-400" : "bg-white border-gray-300"
            }`}
          >
            <p className="w-full text-[11px] text-gray-400 mb-1">Sentence endings — drag to complete each sentence</p>
            {availableEndings.map((e) => (
              <EndingToken key={e.letter} id={`ending-${e.letter}`} text={e.text} disabled={submitted} />
            ))}
            {availableEndings.length === 0 && (
              <span className="text-xs text-gray-400 italic">All endings placed</span>
            )}
          </div>
        )}

        {submitted && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs font-semibold text-gray-600 mb-2">All endings:</p>
            <div className="space-y-1">
              {group.endings.map((e) => (
                <p key={e.letter} className="text-xs text-gray-700">
                  <span className="font-bold">{e.letter}.</span> {e.text}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>

      <DragOverlay>
        {activeEnding && (
          <div className="px-2 py-1 text-xs rounded border bg-purple-100 border-purple-400 text-purple-900 shadow-lg">
            <span className="font-bold mr-1">{activeEnding.letter}</span>{activeEnding.text}
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
