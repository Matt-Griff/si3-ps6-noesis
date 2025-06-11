import { Component, inject, input, InputSignal, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Chart, registerables, Tooltip } from 'chart.js';
import { Quiz } from 'src/models/quiz.model';
import { QuizAttemptStats } from 'src/models/stats/quiz-attempt-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { QuizService } from 'src/services/quiz-service.service';
import { User } from 'src/models/user.model';
import 'chartjs-adapter-date-fns';
Chart.register(...registerables); 
@Component({
  selector: 'app-user-stats-charts',
  templateUrl: './user-stats-charts.component.html',
  styleUrls: ['./user-stats-charts.component.scss'],
  
})
export class UserStatsChartsComponent implements OnInit {
  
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
        x: {
          type: 'time',
          distribution: 'linear',
          time: {
            unit: 'day',
            tooltipFormat: 'dd-MM-yyyy'
          },
          ticks: {
            source: 'auto',
            autoSkip: true,
            maxRotation: 0
          }
        },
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
        itemName: `${quiz.name}`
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
  public updateChart(): void {
  if (!this.chart) {
    return;
  }
  const filteredByMonths = this.filterByMonths(this.userQuizAttempts ?? [], this.selectedMonths);
  const selectedQuizIds = this.selectedItems.map(i => i.id.toString());
  const filteredData = filteredByMonths.filter(a => selectedQuizIds.includes(a.quizId.toString()));

  const stats = this.getMeanStatsPerInterval(filteredData);
  const points = stats.map(i => {
     const [year, month, day] = i.label.split('-').map(Number);
  return {
    x: new Date(year, month - 1, day),
    y: i.meansStats[this.selectedMetric]
  };
  }
  );
  console.log('Points for chart:', points);
  this.chart.data.datasets[0].data = points;
  this.chart.data.datasets[0].label = this.quizAttemptStatsLabels[this.selectedMetric];

  const now = new Date();
  let dateLimit = new Date(now);
  if (this.selectedMonths === 'allTime') {
    const created = new Date(this.user().dateOfCreation || now);
    dateLimit = created;
  } else {
    dateLimit.setDate(now.getDate() - parseInt(this.selectedMonths, 10));
  }

  let unit: 'day'|'week'|'month';
  let stepSize: number;
  switch (this.selectedMonths) {
    case '7':
      unit = 'day';    stepSize = 1;   break;
    case '30':
      unit = 'week';   stepSize = 1;   break;
    case '180':
    case '365':
      unit = 'month';  stepSize = 1;   break;
    case 'allTime':
      const ageDays = Math.ceil((now.getTime() - new Date(this.user().dateOfCreation||now).getTime())
                                / (1000*60*60*24));
      if (ageDays > 730) { unit = 'month'; stepSize = 6; }
      else { unit = 'month'; stepSize = 1; }
      break;
    default:
      unit = 'day'; stepSize = 1;
  }

  const xScale = this.chart.options.scales.x;
  xScale.time.unit     = unit;
  xScale.time.stepSize = stepSize;
  xScale.min           = dateLimit;
  xScale.max           = now;

  this.chart.update();
}

private getMeanStatsPerInterval(data: QuizAttempt[]): {
  label: string,
  meansStats: { [K in keyof QuizAttemptStats]: number }
}[] {
  if (!data.length) return [];
  const now = Date.now();
  let accountAgeDays = 0;
  if (this.selectedMonths === 'allTime') {
    const created = new Date(this.user().dateOfCreation || now).getTime();
    accountAgeDays = Math.ceil((now - created) / (1000*60*60*24));
  }

  type Granularity = 'day'|'week'|'month'|'semester';
  let gran: Granularity;
  switch (this.selectedMonths) {
    case '7':
      gran = 'day';
      break;
    case '30':
      gran = 'week';
      break;
    case '180':
    case '365':
      gran = 'month';
      break;
    case 'allTime':
      gran = accountAgeDays > 730 ? 'semester' : 'month';
      break;
    default:
      gran = 'day';
  }

  const groups: Record<string, QuizAttempt[]> = {};
  data.forEach(attempt => {
    const d = new Date(attempt.date);
    let key: string, label: string;

    if (gran === 'day') {
      key   = d.toISOString().slice(0,10);
      label = key;
    }
    else if (gran === 'week') {
      const dayNum = d.getUTCDay() || 7;
      const monday = new Date(d);
      monday.setUTCDate(d.getUTCDate() + 1 - dayNum);
      label = monday.toISOString().slice(0,10);
      const year = monday.getUTCFullYear();
      const week = Math.ceil((((+monday - +new Date(Date.UTC(year,0,1))) / 86400000)+1)/7);
      key = `${year}-W${String(week).padStart(2,'0')}`;
    }
    else if (gran === 'month') {
      const m = d.getUTCMonth()+1;
      label = `${d.getUTCFullYear()}-${String(m).padStart(2,'0')}-01`;
      key   = `${d.getUTCFullYear()}-${String(m).padStart(2,'0')}`;
    }
    else { // semester
      const month = d.getUTCMonth();        // 0=Jan
      const semStartMonth = month < 6 ? 0 : 6;
      label = `${d.getUTCFullYear()}-${String(semStartMonth+1).padStart(2,'0')}-01`;
      key   = `${d.getUTCFullYear()}-S${semStartMonth<6?1:2}`;
    }

    if (!groups[key]) groups[key] = [];
    groups[key].push(attempt);
  });

  const statKeys = Object.keys(this.quizAttemptStatsLabels) as (keyof QuizAttemptStats)[];
  return Object.entries(groups)
    .sort((a,b) => {
      const la = a[1].length ? a[0] : '';
      const lb = b[1].length ? b[0] : '';
      return la.localeCompare(lb);
    })
    .map(([grpKey, attempts]) => {
      let label: string;
      if (gran === 'week' || gran === 'semester') {
        const d0 = new Date(attempts[0].date);
        if (gran === 'week') {
          const dayNum = d0.getUTCDay() || 7;
          const monday = new Date(d0);
          monday.setUTCDate(d0.getUTCDate() + 1 - dayNum);
          label = monday.toISOString().slice(0,10);
        } else {
          const month = d0.getUTCMonth();
          const semStart = month < 6 ? 0 : 6;
          label = `${d0.getUTCFullYear()}-${String(semStart+1).padStart(2,'0')}-01`;
        }
      } else {
        label = (gran === 'day')
          ? grpKey
          : `${grpKey}-01`;
      }

      const meansStats = {} as { [K in keyof QuizAttemptStats]: number };
      statKeys.forEach(stat => {
        const vals = attempts
          .map(a => a.globalStats[stat])
          .filter(v => typeof v === 'number' && !isNaN(v as any)) as number[];
        meansStats[stat] = vals.length
          ? Number((vals.reduce((sum,n) => sum + n, 0) / vals.length).toFixed(2))
          : 0;
      });

      return { label, meansStats };
    });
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