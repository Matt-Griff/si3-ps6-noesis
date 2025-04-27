import { Component, Input } from '@angular/core';
import { QuizResult } from 'src/models/quiz-result.model';
import { QuizService } from 'src/services/quiz-service.service';
import { UserService } from 'src/services/user-service.service';
import { StatsService } from 'src/services/user-stats.service';

@Component({
  selector: 'app-user-stats-history',
  templateUrl: './user-stats-history.component.html',
  styleUrls: ['./user-stats-history.component.scss']
})
export class UserStatsHistoryComponent {
  @Input() quizHistory: any[] = [];
  quizStats: any[] = [];
  constructor(
    private statsService: StatsService,
    private userService: UserService,
    private quizService: QuizService
  ) {}
  loadHistory() {
    const userId = this.userService.getCurrentUserId();
    const allResults = this.statsService.getUserResults(userId);
    
    const resultsByQuiz = this.groupResultsByQuiz(allResults);
    
    this.quizHistory = resultsByQuiz.map(quizGroup => {
      const quiz = this.quizService.getQuizById(quizGroup.quizId);
  
      return {
        quizId: quizGroup.quizId,
        //quizTitle: quiz?.name || `Quiz ${quizGroup.quizId}`, 
        date: new Date(quizGroup.timestamp),
        questions: quizGroup.questions.map((result: QuizResult) => {
          //const question = quiz?.questions.find(q => q.id === result.questionId);
          return {
            questionId: result.questionId,
            //questionText: question?.intitule || `Question ${result.questionId}`,
            responseTime: result.responseTime,
            isCorrect: result.isCorrect,
            attempts: result.attempts
          };
        }),
        totalQuestions: quizGroup.questions.length,
        correctAnswers: quizGroup.questions.filter((q: QuizResult) => q.isCorrect).length,
        totalTime: quizGroup.questions.reduce((sum: number, q: QuizResult) => sum + q.responseTime, 0)
      };
    });
  }

  private groupResultsByQuiz(results: QuizResult[]): { quizId: string, quizTitle: string, timestamp: number, questions: QuizResult[] }[] {
    const groups: { [quizId: string]: { quizId: string, quizTitle: string, timestamp: number, questions: QuizResult[] } } = {};

    results.forEach(result => {
        if (!groups[result.quizId]) {
            groups[result.quizId] = {
                quizId: result.quizId,
                quizTitle: `Quiz ${result.quizId}`,
                timestamp: result.timestamp,
                questions: []
            };
        }
        groups[result.quizId].questions.push(result);
    });

    return Object.values(groups);
  }
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
  
  calculateScore(game: any): number {
    if (!game.correctAnswers || !game.totalQuestions) {
      return 0;
    }
    return (game.correctAnswers / game.totalQuestions) * 100;
  }
  
  calculateTotalTime(game: any): number {
    if (!game.startTime || !game.endTime) {
      return 0;
    }
    const start = new Date(game.startTime).getTime();
    const end = new Date(game.endTime).getTime();
    return Math.round((end - start) / 1000); // En secondes
  }

selectedQuizId: string | null = null;

showDetails(quizId: string) {
  this.selectedQuizId = quizId;
}

  

}
