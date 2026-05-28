"use client";
import { testData } from "@/data/test";
import type { Answers } from "@/hooks/useTestState";
import TrueFalseView from "./questions/TrueFalseQuestion";
import MultipleChoiceView from "./questions/MultipleChoiceQuestion";
import SectionMatchView from "./questions/SectionMatchQuestion";
import PeopleMatchView from "./questions/PeopleMatchQuestion";
import NoteCompletion from "./questions/NoteCompletion";
import SentenceEnding from "./questions/SentenceEnding";
import type { TrueFalseQuestion, MultipleChoiceQuestion, SectionMatchQuestion, PeopleMatchQuestion } from "@/data/types";

interface Props {
  passageId: number;
  answers: Answers;
  setAnswer: (id: number, val: string) => void;
  clearAnswer: (id: number) => void;
  submitted: boolean;
}

export default function QuestionBlock({ passageId, answers, setAnswer, clearAnswer, submitted }: Props) {
  const passage = testData.passages.find((p) => p.id === passageId)!;
  const [qStart, qEnd] = passage.questionRange;
  const questions = testData.questions.filter((q) => q.id >= qStart && q.id <= qEnd);

  const correctAnswers = Object.fromEntries(
    testData.questions.map((q) => [q.id, q.correctAnswer])
  );

  if (passageId === 1) {
    const tfQuestions = questions.filter((q) => q.type === "true_false") as TrueFalseQuestion[];
    const noteGroup = testData.noteCompletionGroups.find((g) => g.id === "kakapo-notes")!;
    return (
      <div>
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 1–6</h3>
          <p className="text-xs text-gray-500 mb-3">
            Do the following statements agree with the information given in Reading Passage 1?<br />
            <span className="font-semibold">TRUE</span> — agrees · <span className="font-semibold">FALSE</span> — contradicts · <span className="font-semibold">NOT GIVEN</span> — no information
          </p>
          {tfQuestions.map((q) => (
            <TrueFalseView
              key={q.id}
              question={q}
              answer={answers[q.id] ?? ""}
              onChange={(v) => setAnswer(q.id, v)}
              submitted={submitted}
            />
          ))}
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 7–13</h3>
          <p className="text-xs text-gray-500 mb-3">
            Complete the notes below. Choose <span className="font-semibold">ONE WORD AND/OR A NUMBER</span> from the passage for each answer.
          </p>
          <NoteCompletion
            group={noteGroup}
            answers={answers}
            onSetAnswer={setAnswer}
            onClearAnswer={clearAnswer}
            submitted={submitted}
            correctAnswers={correctAnswers}
          />
        </div>
      </div>
    );
  }

  if (passageId === 2) {
    const sectionQs = questions.filter((q) => q.type === "section_match") as SectionMatchQuestion[];
    const peopleQs = questions.filter((q) => q.type === "people_match") as PeopleMatchQuestion[];
    const noteGroup = testData.noteCompletionGroups.find((g) => g.id === "elm-notes")!;

    return (
      <div>
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 14–18</h3>
          <p className="text-xs text-gray-500 mb-3">
            Reading Passage 2 has seven sections, <strong>A–G</strong>. Which section contains the following information?<br />
            <em>You may use any letter more than once.</em>
          </p>
          {sectionQs.map((q) => (
            <SectionMatchView
              key={q.id}
              question={q}
              answer={answers[q.id] ?? ""}
              onChange={(v) => setAnswer(q.id, v)}
              submitted={submitted}
            />
          ))}
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 19–23</h3>
          <p className="text-xs text-gray-500 mb-3">
            Match each statement with the correct person, <strong>A, B, or C</strong>.<br />
            <em>You may use any letter more than once.</em>
          </p>
          {peopleQs.map((q) => (
            <PeopleMatchView
              key={q.id}
              question={q}
              answer={answers[q.id] ?? ""}
              onChange={(v) => setAnswer(q.id, v)}
              submitted={submitted}
            />
          ))}
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 24–26</h3>
          <p className="text-xs text-gray-500 mb-3">
            Complete the summary below. Choose <span className="font-semibold">ONE WORD ONLY</span> from the passage for each answer.
          </p>
          <NoteCompletion
            group={noteGroup}
            answers={answers}
            onSetAnswer={setAnswer}
            onClearAnswer={clearAnswer}
            submitted={submitted}
            correctAnswers={correctAnswers}
          />
        </div>
      </div>
    );
  }

  if (passageId === 3) {
    const mcQs = questions.filter((q) => q.type === "multiple_choice") as MultipleChoiceQuestion[];
    const sentenceGroup = testData.sentenceEndingGroups.find((g) => g.id === "stress-endings")!;
    const ynQs = questions.filter((q) => q.type === "true_false") as TrueFalseQuestion[];

    return (
      <div>
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 27–30</h3>
          <p className="text-xs text-gray-500 mb-3">Choose the correct letter, A, B, C or D.</p>
          {mcQs.map((q) => (
            <MultipleChoiceView
              key={q.id}
              question={q}
              answer={answers[q.id] ?? ""}
              onChange={(v) => setAnswer(q.id, v)}
              submitted={submitted}
            />
          ))}
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 31–35</h3>
          <p className="text-xs text-gray-500 mb-3">
            Complete each sentence with the correct ending, <strong>A–G</strong>, below.
          </p>
          <SentenceEnding
            group={sentenceGroup}
            answers={answers}
            onSetAnswer={setAnswer}
            onClearAnswer={clearAnswer}
            submitted={submitted}
            correctAnswers={correctAnswers}
          />
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-1">Questions 36–40</h3>
          <p className="text-xs text-gray-500 mb-3">
            Do the following statements agree with the claims of the writer?<br />
            <span className="font-semibold">YES</span> — agrees · <span className="font-semibold">NO</span> — contradicts · <span className="font-semibold">NOT GIVEN</span> — impossible to say
          </p>
          {ynQs.map((q) => (
            <TrueFalseView
              key={q.id}
              question={q}
              answer={answers[q.id] ?? ""}
              onChange={(v) => setAnswer(q.id, v)}
              submitted={submitted}
              passage3
            />
          ))}
        </div>
      </div>
    );
  }

  return null;
}
