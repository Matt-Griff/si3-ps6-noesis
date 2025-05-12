import { Component, inject, input, InputSignal, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionStats } from 'src/models/stats/question-stats.model';
import { User } from 'src/models/user.model';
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
  roundsData: any = {};
  roundsList: number[] = [];
  isLoading = true;
  private userStatsService = inject(UserStatsService);
  public quizAttemptQuestionsStats: QuestionStats[] = [];
  constructor(
    private route: ActivatedRoute, 
    private statsService: StatsService = inject(StatsService)
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.quizId = Number(params.get('quizId')) || 0;
      if (this.quizId) {
        this.loadQuizDetailsByRound();
      }
      this.userId = Number(params.get('userId')) || 0;
    });

    this.quizAttemptQuestionsStats = this.userStatsService.getQuizAttemptQuestionsByUserId(this.userId,this.quizId)
    console.log(this.quizAttemptQuestionsStats);
  }

  loadQuizDetailsByRound(): void {
    const userId = this.statsService.getCurrentUserId();
    
    // this.statsService.getQuizDetailsByRound(userId, this.quizId)
    //   .subscribe({
    //     next: (groupedData) => {
    //       console.log('Grouped data:', groupedData); 
    //       this.roundsData = groupedData;
    //       this.roundsList = Object.keys(groupedData).map(Number).sort((a, b) => b - a);
    //       console.log('Rounds list:', this.roundsList); 
    //       this.isLoading = false;
    //       console.log('Grouped data:', groupedData);

    //     },
    //     error: (err) => {
    //       console.error('Error loading quiz details:', err);
    //       this.isLoading = false;
    //     }
    //   });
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
  
}