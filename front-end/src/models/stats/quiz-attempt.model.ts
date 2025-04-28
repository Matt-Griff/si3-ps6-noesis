import { QuestionStats } from "./question-stats.model";
import { QuizAttemptStats } from "./quiz-attempt-stats.model";

export interface QuizAttempt {
    id: number;
    userId: number;
    quizId: number;
    date: Date;
    globalStats: QuizAttemptStats;
    questionStats: { [questionId: number] : QuestionStats}//utile pr l'affichage détaillé pour chaque question



}