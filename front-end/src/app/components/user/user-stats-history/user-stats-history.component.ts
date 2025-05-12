import { Component, input, Input, InputSignal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { QuizResult } from 'src/models/quiz-result.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { User } from 'src/models/user.model';
import { QuizService } from 'src/services/quiz-service.service';
import { UserService } from 'src/services/user-service.service';
import { StatsService } from 'src/services/user-stats.service';

@Component({
  selector: 'app-user-stats-history',
  templateUrl: './user-stats-history.component.html',
  styleUrls: ['./user-stats-history.component.scss']
})
export class UserStatsHistoryComponent implements OnInit {
  public userQuizAttempts : InputSignal<QuizAttempt[]> = input.required<QuizAttempt[]>();
  public user: InputSignal<User> = input.required<User>();
  private quizDetailRouter: Router;
  quizHistory: any[] = [];
  quizStats: any[] = [];
  constructor(
    private statsService: StatsService,
    private userService: UserService,
    private quizService: QuizService,
    private router:Router
    
  ) {
    this.quizDetailRouter = router;
  }
  ngOnInit(): void {
    this.loadHistory();
    this.statsService.statsUpdated.subscribe(() => {
      this.loadHistory();
    });
  }
  loadHistory() {
    const userId = this.userService.getCurrentUserId();
    const allResults = this.statsService.getUserResults(userId);
    
    const resultsByQuiz = this.groupResultsByQuiz(allResults);
    
    this.quizHistory = resultsByQuiz.map(quizGroup => {
      const quiz = this.quizService.getQuizById(quizGroup.quizId);
  
      let quizTitle = `Quiz ${quizGroup.quizId}`;
      this.quizService.getQuizById(quizGroup.quizId).subscribe(quiz => {
        quizTitle = quiz.name; // Met à jour le titre du quiz
      });
      return {
        quizId: quizGroup.quizId,
        //on recupere le nom via l'id avec le service quiz
        quizTitle: quizTitle,
        date: new Date(quizGroup.timestamp),
        questions: quizGroup.questions.map((result: QuizResult) => {
          //const question = quiz?.questions.find(q => q.id === result.questionId);
          return {
            questionId: result.questionId,
            //questionText: question?.intitule || `Question ${result.questionId}`,
            responseTime: result.responseTime,
            isCorrect: result.isCorrect,
            attempts: result.attempts,
            hintUsed: result.hintUsed,

          };
        }),
        totalQuestions: quizGroup.questions.length,
        correctAnswers: quizGroup.questions.filter((q: QuizResult) => q.isCorrect).length ,
        totalTime: quizGroup.questions.reduce((sum: number, q: QuizResult) => sum + q.responseTime, 0),
        avgAttempts: quizGroup.questions.reduce((sum: number, q: QuizResult) => sum + q.attempts, 0) / quizGroup.questions.length,
        skipRate: quizGroup.questions.filter((q: QuizResult) => !q.isCorrect).length / quizGroup.questions.length * 100,
        hintUsed: quizGroup.questions.filter((q: QuizResult) => q.hintUsed).length / quizGroup.questions.length * 100,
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

    console.log('Grouped results:', groups); // Debug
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
    console.log("Start time:", game.startTime); // Debug
    if (!game.startTime || !game.endTime) {
      return 0;
    }
    const start = new Date(game.startTime).getTime();
    const end = new Date(game.endTime).getTime();
    return Math.round((end - start) / 1000); // En secondes
  }

  calculateTimePerQuestion(game: any): number {
    if (!game.totalTime || !game.totalQuestions) {
      return 0;
    }
    return Math.round(game.totalTime / game.totalQuestions); 
  }

  calculateAvgAttempts(game: any): number {
    // if (!game.totalQuestions) {
    //   return 0;
    // }
    console.log("Avg attempts:", game.avgAttempts); 
    console.log("Total questions:", game.totalQuestions);
    return Math.round(game.avgAttempts / game.totalQuestions); 
  }

  calculateHintRate(game: any): number {
    if (!game.hintUsed || !game.totalQuestions) {
      return 0;
    }
    return Math.round((game.hintUsed / game.totalQuestions) * 100); 
  }

  calculateSkipRate(game: any): number {
    //la question a été skip si isCorrect est faux
    if (!game.isCorrect || !game.totalQuestions) {
      return 0;
    }
    return Math.round((game.isCorrect / game.totalQuestions) * 100); // En pourcentage
  }

selectedQuizId: string | null = null;

showDetails(quizId: string) {
  this.selectedQuizId = quizId;
}

goToQuizDetails(quizId:number){

  console.log("route : ",)
  this.quizDetailRouter.navigate(["/statistiques/accueilli/"+this.user().id+"/quiz/"+quizId]);
}

  

}
