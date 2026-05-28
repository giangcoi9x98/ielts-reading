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
import type { NoteCompletionGroup } from "@/data/types";
import type { Answers } from "@/hooks/useTestState";

interface Props {
  group: NoteCompletionGroup;
  answers: Answers;
  onSetAnswer: (id: number, val: string) => void;
  onClearAnswer: (id: number) => void;
  submitted: boolean;
  correctAnswers: Record<number, string>;
}

function WordToken({ id, word, disabled }: { id: string; word: string; disabled: boolean }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id, disabled });
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`px-2 py-1 text-xs font-medium rounded border select-none cursor-grab active:cursor-grabbing transition-opacity ${
        isDragging ? "opacity-30" : "opacity-100"
      } ${disabled ? "cursor-default" : ""} bg-blue-50 border-blue-300 text-blue-800`}
    >
      {word}
    </div>
  );
}

function BlankDropZone({
  questionId,
  value,
  submitted,
  correct,
  correctAnswer,
}: {
  questionId: number;
  value: string;
  submitted: boolean;
  correct: boolean;
  correctAnswer: string;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: `blank-${questionId}` });

  let cls = "inline-flex items-center justify-center min-w-[80px] max-w-[120px] h-7 px-2 mx-1 text-xs font-medium rounded border-2 border-dashed align-middle transition-colors ";
  if (submitted) {
    cls += correct
      ? "bg-green-50 border-green-400 text-green-800"
      : "bg-red-50 border-red-400 text-red-800";
  } else if (value) {
    cls += isOver ? "bg-blue-100 border-blue-500" : "bg-blue-50 border-blue-400 text-blue-800";
  } else {
    cls += isOver ? "bg-blue-50 border-blue-400" : "bg-gray-50 border-gray-300 text-gray-400";
  }

  return (
    <span ref={setNodeRef} className={cls}>
      {value || (submitted ? <span className="text-red-400">({correctAnswer})</span> : <span>drop here</span>)}
      {submitted && !correct && value && (
        <span className="ml-1 text-red-500 text-[10px]">→{correctAnswer}</span>
      )}
    </span>
  );
}

export default function NoteCompletion({ group, answers, onSetAnswer, onClearAnswer, submitted, correctAnswers }: Props) {
  const [activeWord, setActiveWord] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  );

  // Words currently placed in a blank
  const placedWords = new Set(
    group.questionIds.map((id) => answers[id]).filter(Boolean)
  );

  const availableWords = group.wordBank.filter((w) => !placedWords.has(w));

  const handleDragStart = useCallback((e: DragStartEvent) => {
    setActiveWord(String(e.active.id));
  }, []);

  const handleDragEnd = useCallback(
    (e: DragEndEvent) => {
      setActiveWord(null);
      const { active, over } = e;
      if (!over) {
        // Dropped outside — if word was in a blank, return it to pool
        const word = String(active.id);
        const qId = group.questionIds.find((id) => answers[id] === word);
        if (qId) onClearAnswer(qId);
        return;
      }

      const overId = String(over.id);
      const word = String(active.id);

      if (overId === "word-pool") {
        // Return to pool
        const qId = group.questionIds.find((id) => answers[id] === word);
        if (qId) onClearAnswer(qId);
        return;
      }

      if (overId.startsWith("blank-")) {
        const targetQId = parseInt(overId.replace("blank-", ""));
        // If word was already placed elsewhere, clear that slot first
        const prevQId = group.questionIds.find((id) => answers[id] === word);
        if (prevQId && prevQId !== targetQId) onClearAnswer(prevQId);
        // If target already has a word, return that word to pool
        if (answers[targetQId] && answers[targetQId] !== word) onClearAnswer(targetQId);
        onSetAnswer(targetQId, word);
      }
    },
    [answers, group.questionIds, onSetAnswer, onClearAnswer]
  );

  // Parse template into React nodes
  const renderTemplate = () => {
    const parts = group.template.split(/(\{\{Q\d+\}\})/g);
    return parts.map((part, i) => {
      const match = part.match(/\{\{Q(\d+)\}\}/);
      if (match) {
        const qId = parseInt(match[1]);
        const val = answers[qId] ?? "";
        const correct = val.toLowerCase() === (correctAnswers[qId] ?? "").toLowerCase();
        return (
          <BlankDropZone
            key={i}
            questionId={qId}
            value={val}
            submitted={submitted}
            correct={correct}
            correctAnswer={correctAnswers[qId] ?? ""}
          />
        );
      }
      return (
        <span key={i} className="whitespace-pre-wrap">
          {part}
        </span>
      );
    });
  };

  const { setNodeRef: poolRef, isOver: poolOver } = useDroppable({ id: "word-pool" });

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="mb-6">
        <div className="text-sm leading-8 text-gray-800 bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
          {renderTemplate()}
        </div>

        {!submitted && (
          <div
            ref={poolRef}
            className={`flex flex-wrap gap-2 p-3 rounded-lg border-2 border-dashed transition-colors min-h-[48px] ${
              poolOver ? "bg-blue-50 border-blue-400" : "bg-white border-gray-300"
            }`}
          >
            <p className="w-full text-[11px] text-gray-400 mb-1">Word Bank — drag to blanks above</p>
            {availableWords.map((word) => (
              <WordToken key={word} id={word} word={word} disabled={submitted} />
            ))}
            {availableWords.length === 0 && (
              <span className="text-xs text-gray-400 italic">All words placed</span>
            )}
          </div>
        )}
      </div>

      <DragOverlay>
        {activeWord && (
          <div className="px-2 py-1 text-xs font-medium rounded border bg-blue-100 border-blue-400 text-blue-900 shadow-lg">
            {activeWord}
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
