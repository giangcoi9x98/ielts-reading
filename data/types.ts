export type QuestionType =
  | "true_false"
  | "note_completion"
  | "section_match"
  | "people_match"
  | "multiple_choice"
  | "sentence_ending";

export interface BasQuestion {
  id: number;
  type: QuestionType;
  correctAnswer: string;
}

export interface TrueFalseQuestion extends BasQuestion {
  type: "true_false";
  statement: string;
  correctAnswer: "TRUE" | "FALSE" | "NOT GIVEN";
}

export interface NoteCompletionQuestion extends BasQuestion {
  type: "note_completion";
  correctAnswer: string; // single word or number
}

export interface SectionMatchQuestion extends BasQuestion {
  type: "section_match";
  statement: string;
  correctAnswer: string; // A-G
  options: { letter: string; label: string }[];
}

export interface PeopleMatchQuestion extends BasQuestion {
  type: "people_match";
  statement: string;
  correctAnswer: string; // A, B, or C
  people: { letter: string; name: string }[];
}

export interface MultipleChoiceQuestion extends BasQuestion {
  type: "multiple_choice";
  question: string;
  options: { letter: string; text: string }[];
  correctAnswer: string; // A-D
}

export interface SentenceEndingQuestion extends BasQuestion {
  type: "sentence_ending";
  stem: string;
  correctAnswer: string; // A-G
}

export type Question =
  | TrueFalseQuestion
  | NoteCompletionQuestion
  | SectionMatchQuestion
  | PeopleMatchQuestion
  | MultipleChoiceQuestion
  | SentenceEndingQuestion;

export interface NoteCompletionGroup {
  id: string;
  title: string;
  template: string; // uses {{Q7}}, {{Q8}} etc as placeholders
  questionIds: number[];
  wordBank: string[];
}

export interface SentenceEndingGroup {
  id: string;
  stems: { questionId: number; text: string }[];
  endings: { letter: string; text: string }[];
}

export interface Passage {
  id: number;
  title: string;
  subtitle?: string;
  body: string[];
  questionRange: [number, number];
}

export interface TestData {
  title: string;
  passages: Passage[];
  questions: Question[];
  noteCompletionGroups: NoteCompletionGroup[];
  sentenceEndingGroups: SentenceEndingGroup[];
}
