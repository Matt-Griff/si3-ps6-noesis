import { Component, inject, input, InputSignal, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Chart, registerables, Tooltip } from 'chart.js';
import { Quiz } from 'src/models/quiz.model';
import { QuizAttemptStats } from 'src/models/stats/quiz-attempt-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { QuizService } from 'src/services/quiz-service.service';
import { UserStatsService } from 'src/services/user-stats-service.service';
import {AngularMultiSelectModule } from 'angular2-multiselect-dropdown'
import { User } from 'src/models/user.model';
import { callback } from 'chart.js/dist/helpers/helpers.core';

Chart.register(...registerables); 
@Component({
  selector: 'app-user-stats-charts',
  templateUrl: './user-stats-charts.component.html',
  styleUrls: ['./user-stats-charts.component.scss'],
  
})
export class UserStatsChartsComponent implements OnInit {
  
  public userQuizAttempts : InputSignal<QuizAttempt[]> = input.required<QuizAttempt[]>();
  public selectedMetric: keyof QuizAttemptStats= 'avgScore';
  public selectedMonths: string = "30";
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
    avgScore: 'Score',
    avgTimePerQuestion: 'Temps moyen par question',
    avgNumberOfAttempsPerQuestion: 'Nombre d\'essais moyen par question',
    avgInteractionRemindersPerQuestion: 'Nombre moyen de rappels d\'interaction par question',
    avgRemovedAnswers: 'Nombe moyens de réponses supprimées par question',
    hintRate: 'Taux d’utilisation des indices',
    skipRate: 'Taux de questions passées'
  };
  public quizAttemptStats: (keyof QuizAttemptStats)[];
  private quizService = inject(QuizService);
  public quizzes: Quiz[] = [];
  public quizList: { item_id: number; item_text: string }[] = []; 
  public selectedQuizzes: { item_id: number; item_text: string }[] = []; 
  dropdownList: { id: string; itemName: string }[] = [];
  selectedItems: { id: string; itemName: string }[] = [];
  dropdownSettings = {};

  public user: InputSignal<User> = input.required<User>();

  constructor(){
    this.quizAttemptStats = Object.keys(this.quizAttemptStatsLabels) as (keyof QuizAttemptStats)[];
   
  }
  
  ngOnInit(): void {
    this.chart = new Chart('performanceChart', this.config);
    this.updateChart();
    this.quizzes = this.quizService.getAllQuizzes();
    //On reucupère uniquement les quiz qui ont été tentés par l'utilisateur
    this.quizzes = this.quizzes.filter(quiz => this.userQuizAttempts().some(attempt => attempt.quizId.toString() === quiz.id));

    
    this.dropdownList = this.quizzes.map(quiz => ({
      id: quiz.id,
      itemName: `${quiz.id} - ${quiz.name}`
    }));
  
    this.selectedItems = [...this.dropdownList];
  
    this.dropdownSettings = { 
      singleSelection: false, 
      text: "Sélectionnez des quiz",
      selectAllText: 'Tout sélectionner',
      unSelectAllText: 'Tout désélectionner',
      enableSearchFilter: true,
      allowSearchFilter: true
    };
    this.updateChart();

        
  }

  private filterByMonths(data: QuizAttempt[], period: string): QuizAttempt[]{
    const now =new Date();
    const dateLimit = new Date(now);
  
    console.log("period", period);
    if (period === 'allTime'){
      const userDate = this.user().dateOfCreation;
      if (userDate) {
        dateLimit.setFullYear(userDate.getFullYear(), userDate.getMonth(), userDate.getDate());
      }
    }else{
      const days = parseInt(period, 10);
      dateLimit.setDate(now.getDate()-days);
    }
        

    
    const filteredData= data.filter(quizAttempt => new Date(quizAttempt.date)>=dateLimit);
    return filteredData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  private getChartData(data: QuizAttempt[]): {labels: string[], values: number[], tooltips: string[] } {
    return {
      labels: data.map(quizAttempt=>{
        const quizDate = new Date(quizAttempt.date).toLocaleDateString(); // Format de la date
        return `${quizAttempt.quizId} - ${quizDate}`;
      }),
      values: data.map(quizAttempt => quizAttempt.globalStats[this.selectedMetric as keyof QuizAttemptStats]),
      tooltips: data.map(quizAttempt => {
        const quiz = this.quizzes.find(q =>q.id === quizAttempt.quizId.toString());
        return quiz?quiz.name : `Quiz ${quizAttempt.quizId}`;
      })
    };
  }

  public updateChart(){
    const filteredByMonths = this.filterByMonths(this.userQuizAttempts(), this.selectedMonths);
    console.log(filteredByMonths);
    const filteredData = this.filterBySelectedQuizzes(filteredByMonths);
    console.log(filteredData);
    const chartData=this.getChartData(filteredData);

    this.chart.data.labels = chartData.labels;
    this.chart.data.datasets[0].data = chartData.values;
    this.chart.data.datasets[0].label = this.selectedMetric;

    this.chart.options.plugins = {
      tooltip: {
        callbacks:{
          label: (context: any)=>{
            const index = context.dataIndex;
            const quizName = chartData.tooltips[index];
            const value = chartData.values[index];
            return `${quizName} : ${value}`;
          }
        }
      }
    }

    this.chart.options.scales.y.suggestedMax = Math.max(...chartData.values) * 1.1; 
    this.chart.update();
  }

  public onMetricChange(event:any){
    this.selectedMetric = event.target.value as keyof QuizAttemptStats;
    this.updateChart();
  }

  public onDateChange(event:any){
    this.selectedMonths = (event.target.value);
    this.updateChart();
  }

  private filterBySelectedQuizzes(data: QuizAttempt[]): QuizAttempt[] {
    // Récupère les IDs des quiz sélectionnés
    const selectedQuizIds = this.selectedItems.map(item => item.id);
  
    console.log('Selected quiz IDs:', selectedQuizIds); // Debug
    // Filtre les données pour ne garder que les tentatives correspondant aux quiz sélectionnés
    return data.filter(quizAttempt => selectedQuizIds.includes(quizAttempt.quizId.toString()));
  }
  
  
}
