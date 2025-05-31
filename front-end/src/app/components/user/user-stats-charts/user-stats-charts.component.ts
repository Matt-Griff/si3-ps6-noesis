import { Component, inject, input, InputSignal, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Chart, registerables, Tooltip } from 'chart.js';
import { Quiz } from 'src/models/quiz.model';
import { QuizAttemptStats } from 'src/models/stats/quiz-attempt-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { QuizService } from 'src/services/quiz-service.service';
import { User } from 'src/models/user.model';

Chart.register(...registerables); 
@Component({
  selector: 'app-user-stats-charts',
  templateUrl: './user-stats-charts.component.html',
  styleUrls: ['./user-stats-charts.component.scss'],
  
})
export class UserStatsChartsComponent implements OnInit, OnChanges {
  
  @Input()
  public userQuizAttempts : QuizAttempt[] |null = null;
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
    avgNumberOfAttemptsPerQuestion: 'Nombre d\'essais moyen par question',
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
    this.quizzes = this.quizService.getAllQuizzes();
      //On reucupère uniquement les quiz qui ont été tentés par l'utilisateur
      this.quizzes = this.quizzes.filter(quiz => 
        this.userQuizAttempts && this.userQuizAttempts.some(
          attempt => attempt.quizId.toString() === quiz.id.toString())
      );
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

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userQuizAttempts']) {
      this.quizzes = this.quizService.getAllQuizzes();
      //On reucupère uniquement les quiz qui ont été tentés par l'utilisateur
      this.quizzes = this.quizzes.filter(quiz => 
        this.userQuizAttempts && this.userQuizAttempts.some(
          attempt => attempt.quizId.toString() === quiz.id.toString())
      );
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
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  private filterByMonths(data: QuizAttempt[], period: string): QuizAttempt[]{
    const now =new Date();
    const dateLimit = new Date(now);
      if (period === 'allTime'){
      let userDate = this.user().dateOfCreation;
      if (userDate) {
         userDate = new Date(userDate);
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

    const meanStatsPerDay = this.getMeanStatsPerDay(data);
    return {
      labels: meanStatsPerDay.map(stat =>stat.date),
      values: meanStatsPerDay.map(stat =>stat.meansStats[this.selectedMetric]),
      tooltips: meanStatsPerDay.map(dayStat => `Moyenne du ${dayStat.date}`)
    };
  }

  //methode qui renvoie les moyennes des données par quiz attempt fait le meme jour
  private getMeanStatsPerDay(data :QuizAttempt[]): {
    date: string,
    meansStats: { [K in keyof QuizAttemptStats]: number}
  }[] {
    //quiz attempt regroupés par jour
    const quizAttemptGrouped : { [date:string]: QuizAttempt[] } ={};
    data.forEach(attempt => {
      //recupere les 10premiers char donc YYYY-MM--DD
      const day=new Date(attempt.date).toISOString().slice(0,10);
      if(!quizAttemptGrouped[day]) quizAttemptGrouped[day] = [];
      quizAttemptGrouped[day].push(attempt);
    });

    //moyenne des stats
    const statKeys = Object.keys(this.quizAttemptStatsLabels) as (keyof QuizAttemptStats) [];
    return Object.entries(quizAttemptGrouped).map(([date,attempts]) => {
      const meansStats: any = {};
      statKeys.forEach(stat => {
        const values = attempts
        .map(attempt => attempt.globalStats[stat])
        .filter(v=> typeof v ==='number' &&!isNaN(v));
        meansStats[stat] = values.length ? Number((values.reduce((sum, v) => sum + (v as number), 0) / values.length).toFixed(2)) : 0;
      });
      return {date, meansStats};
    }) ;
  }
  public updateChart(){
    if (!this.chart) return;
    const filteredByMonths = this.filterByMonths(this.userQuizAttempts ?? [], this.selectedMonths);
    const filteredData = this.filterBySelectedQuizzes(filteredByMonths);
    const chartData=this.getChartData(filteredData);
    this.chart.data.labels = chartData.labels;
    this.chart.data.datasets[0].data = chartData.values;
    this.chart.data.datasets[0].label = this.quizAttemptStatsLabels[this.selectedMetric];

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
    const selectedQuizIds = this.selectedItems.map(item => item.id.toString());
  
    return data.filter(quizAttempt => selectedQuizIds.includes(quizAttempt.quizId.toString()));
  } 
}