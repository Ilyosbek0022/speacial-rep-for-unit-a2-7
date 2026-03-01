export type QuestionType = 'fill' | 'order' | 'cloze' | 'spelling' | 'choice' | 'categorize';

export interface Question {
  id: string;
  type: QuestionType;
  instruction: string;
  text?: string; // For fill-in-the-blanks within a sentence
  options?: string[]; // For cloze or multiple choice
  placeholder?: string;
  words?: string[]; // For word order
  clue?: string; // For spelling or adjective hints
  isExample?: boolean; // Flag for example questions
  points?: number; // Custom points for the question
  image?: string; // Optional image URL for the question
  categories?: string[]; // For categorization
  correctAnswers: any; // Can be string[] or Record<string, string[]>
}

export interface Section {
  id: string;
  title: string;
  instruction: string;
  questions: Question[];
  options?: string[]; // Added options for the section (word box)
}

export interface UserAnswer {
  questionId: string;
  answer: string;
}
