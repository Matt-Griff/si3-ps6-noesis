import { Component, inject, input, InputSignal, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Question } from 'src/models/question.model';
import { QuestionStats } from 'src/models/stats/question-stats.model';
import { User } from 'src/models/user.model';
import { QuizService } from 'src/services/quiz-service.service';
import { UserStatsService } from 'src/services/user-stats-service.service';
import { StatsService } from 'src/services/user-stats.service';

@Component({
  selector: 'app-stats-details',
  templateUrl: './stats-details.component.html',
  styleUrls: ['./stats-details.component.scss']
})
export class StatsDetailsComponent implements OnInit {
  public quizId!: number;
  public userId!: number;
  public quizAttemptId!: number;
  roundsData: any = {};
  roundsList: number[] = [];
  isLoading = true;
  private userStatsService = inject(UserStatsService);
  public quizAttemptQuestionsStats: QuestionStats[] = [];
  public questions: Question[] = [];
  constructor(
    private route: ActivatedRoute, 
    private statsService: StatsService = inject(StatsService),
    private quizService: QuizService = inject(QuizService)
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.quizId = Number(params.get('quizId')) || 0;
      this.quizAttemptId = Number(params.get('quizAttemptId')) || 0;
      this.userId = Number(params.get('userId')) || 0;
    });
    console.log("Quiz ID:", this.quizId);
    console.log("User ID:", this.userId);

    this.userStatsService.getQuizQuestionsByQuizAttemptId(this.quizAttemptId).subscribe(questionStats =>
      {
        this.quizAttemptQuestionsStats = questionStats;
        this.quizService.getQuestionsByQuizId(this.quizId).subscribe(questions => {
          this.questions = questions;
        });
      });
  }

  

  calculateRoundStats(roundResults: any[]): any {
    if (!roundResults || !Array.isArray(roundResults)) {
      return {
        correctAnswers: 0,
        totalQuestions: 0,
        accuracy: '0%',
        averageTime: '0s'
      };
    }
  
    const correct = roundResults.filter(r => r.isCorrect).length;
    const total = roundResults.length;
    const totalTime = roundResults.reduce((sum, r) => sum + r.responseTime, 0);
    
    return {
      correctAnswers: correct,
      totalQuestions: total,
      accuracy: total ? (correct / total * 100).toFixed(2) + '%' : '0%',
      averageTime: total ? (totalTime / total).toFixed(2) + 's' : '0s'
    };
  }

  getQuestionLabel(questionId: number): string {
    const question = this.questions.find(q => Number(q.id) === questionId);
    return question?.intitule || 'Non trouvé';
}
  
}