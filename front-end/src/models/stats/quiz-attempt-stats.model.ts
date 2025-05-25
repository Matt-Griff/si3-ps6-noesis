export interface QuizAttemptStats {
    avgTimePerQuestion: number;
    avgNumberOfAttemptsPerQuestion: number;
    avgInteractionRemindersPerQuestion: number;
    //en %
    avgScore: number;
    avgRemovedAnswers: number;
    hintRate: number;
    skipRate: number;
}