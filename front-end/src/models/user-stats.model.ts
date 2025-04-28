export interface UserStats {
    totalQuestions: number;
    correctAnswers: number;
    averageTime: number;
    gamesPlayed: number
}

export interface UserStatsDisplay {
    overall: {
        totalQuestions: number;
        correctAnswers: number;
        accuracy: number;
        averageTime: number;
        gamesPlayed: number;
      };
}