import { Component, inject, input, InputSignal, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { Quiz } from 'src/models/quiz.model';
import { QuizAttemptStats } from 'src/models/stats/quiz-attempt-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { QuizService } from 'src/services/quiz-service.service';
import { UserStatsService } from 'src/services/user-stats-service.service';
import {AngularMultiSelectModule } from 'angular2-multiselect-dropdown'

Chart.register(...registerables); 
@Component({
  selector: 'app-user-stats-charts',
  templateUrl: './user-stats-charts.component.html',
  styleUrls: ['./user-stats-charts.component.scss'],
  
})
export class UserStatsChartsComponent implements OnInit {

  public userQuizAttempts : InputSignal<QuizAttempt[]> = input.required<QuizAttempt[]>();
  public selectedMetric: keyof QuizAttemptStats= 'avgScore';
  public selectedMonths: number = 3;
  public config: any = {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: '',
        data: [],
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true, 
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  };

  chart: any;
  public quizAttemptStatsLabels: { [key in keyof QuizAttemptStats]: string } = {
    avgTimePerQuestion: 'Temps moyen par question',
    avgNumberOfAttempsPerQuestion: 'Nombre d\'essais moyen par question',
    avgInteractionRemindersPerQuestion: 'Nombre moyen de rappels d\'interaction par question',
    avgScore: 'Score',
    avgRemovedAnswers: 'Nombe moyens de réponses supprimées par question',
    hintRate: 'Taux d’utilisation des indices',
    skipRate: 'Taux de questions passées'
  };
  public quizAttemptStats: (keyof QuizAttemptStats)[];
  private quizService = inject(QuizService);
  public quizzes: Quiz[] = [];
  public quizList: { item_id: number; item_text: string }[] = []; // Liste des quiz pour le dropdown
  public selectedQuizzes: { item_id: number; item_text: string }[] = []; // Quiz sélectionnés
  dropdownList: { id: number; itemName: string }[] = [];
  selectedItems: { id: number; itemName: string }[] = [];
  dropdownSettings = {};
  constructor(){
    this.quizAttemptStats = Object.keys(this.quizAttemptStatsLabels) as (keyof QuizAttemptStats)[];
  
  }
  
  ngOnInit(): void {
    this.chart = new Chart('performanceChart', this.config);
    this.updateChart();
    this.quizzes = this.quizService.getAllQuizzes();

        
  }

  private filterByMonths(data: QuizAttempt[], months: number): QuizAttempt[]{
    console.log(data);
    const now =new Date();
    const dateLimit = new Date(now);
    dateLimit.setMonth(now.getMonth() - months);
    return data.filter(quizAttempt => new Date(quizAttempt.date)>=dateLimit);
  }

  private getChartData(data: QuizAttempt[]): {labels: string[], values: number[] } {
    return {
      labels: data.map(quiz => `${quiz.id} (${new Date(quiz.date).toLocaleDateString()})`),
      values: data.map(quiz => quiz.globalStats[this.selectedMetric as keyof QuizAttemptStats]) 
    };
  }

  private updateChart(){
    const filteredData = this.filterByMonths(this.userQuizAttempts(), this.selectedMonths);
    const chartData=this.getChartData(filteredData);

    this.chart.data.labels = chartData.labels;
    this.chart.data.datasets[0].data = chartData.values;
    this.chart.data.datasets[0].label = this.selectedMetric;
    this.chart.options.scales.y.suggestedMax = Math.max(...chartData.values) * 1.1; 
    this.chart.update();
  }

  public onMetricChange(event:any){
    this.selectedMetric = event.target.value as keyof QuizAttemptStats;
    this.updateChart();
  }

  public onDateChange(event:any){
    this.selectedMonths = parseInt(event.target.value);
  }


  
  
}
