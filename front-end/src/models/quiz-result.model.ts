import { Difficulty } from "./question.model";

export interface QuizResult {
    quizId: string;
    questionId: string;
    isCorrect: boolean;
    responseTime: number; //en secondes
    date: Date;
    timestamp: number;
    userId: number;
    attempts: number;
    roundId: number;
    difficulty: Difficulty;
    hintUsed: boolean;
  }