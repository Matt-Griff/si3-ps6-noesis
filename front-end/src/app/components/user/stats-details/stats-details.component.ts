import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StatsService } from 'src/services/user-stats.service';

@Component({
  selector: 'app-stats-details',
  templateUrl: './stats-details.component.html',
  styleUrls: ['./stats-details.component.scss']
})
export class StatsDetailsComponent implements OnInit {
  quizId!: string;
  roundsData: any = {};
  roundsList: number[] = [];
  isLoading = true;

  constructor(
    private route: ActivatedRoute, 
    private statsService: StatsService = inject(StatsService)
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.quizId = params.get('quizId') || '';
      if (this.quizId) {
        this.loadQuizDetailsByRound();
      }
    });
  }

  loadQuizDetailsByRound(): void {
    const userId = this.statsService.getCurrentUserId();
    
    this.statsService.getQuizDetailsByRound(userId, this.quizId)
      .subscribe({
        next: (groupedData) => {
          console.log('Grouped data:', groupedData); 
          this.roundsData = groupedData;
          this.roundsList = Object.keys(groupedData).map(Number).sort((a, b) => b - a);
          console.log('Rounds list:', this.roundsList); 
          this.isLoading = false;
          console.log('Grouped data:', groupedData);

        },
        error: (err) => {
          console.error('Error loading quiz details:', err);
          this.isLoading = false;
        }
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
  
}