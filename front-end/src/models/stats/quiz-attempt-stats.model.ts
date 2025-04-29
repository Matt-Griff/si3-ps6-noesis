export interface QuizAttemptStats {
    avgTimePerQuestion: number;
    avgNumberOfAttempsPerQuestion: number;
    avgInteractionRemindersPerQuestion: number;
    //en %
    avgScore: number;
    avgRemovedAnswers: number;
    hintRate: number;
    skipRate: number;
}