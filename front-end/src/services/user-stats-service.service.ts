import { Injectable } from '@angular/core';
import { QUIZ_ATTEMPTS } from 'src/mocks/quiz-attempt.mock';
import { QuestionStats } from 'src/models/stats/question-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';

@Injectable({
  providedIn: 'root'
})
export class UserStatsService {

    private quizAttempts = QUIZ_ATTEMPTS;
    constructor() {}

  getQuizAttemptsByUserId(userId: number): QuizAttempt[] {
    return this.quizAttempts.filter(attempt => attempt.userId === userId);
  }
  
  getQuizAttemptQuestionsByUserId(userId: number, quizAttemptId: number): QuestionStats[]{
    return this.quizAttempts.find(attempt => attempt.userId === userId && attempt.id === quizAttemptId)?.questionStats || [];
  }

}
