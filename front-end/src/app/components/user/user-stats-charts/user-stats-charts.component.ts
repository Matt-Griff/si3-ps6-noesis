import {
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {
  _adapters,
  Chart,
  DateAdapter,
  registerables,
  Tooltip,
} from 'chart.js';
import { Quiz } from 'src/models/quiz.model';
import { QuizAttemptStats } from 'src/models/stats/quiz-attempt-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { QuizService } from 'src/services/quiz-service.service';
import { User } from 'src/models/user.model';
import 'chartjs-adapter-date-fns';
import { fr } from 'date-fns/locale';

Chart.register(...registerables);

@Component({
  selector: 'app-user-stats-charts',
  templateUrl: './user-stats-charts.component.html',
  styleUrls: ['./user-stats-charts.component.scss'],
})
export class UserStatsChartsComponent implements OnInit {
  @Input()
  public userQuizAttempts: QuizAttempt[] | null = null;
  public selectedMetric: keyof QuizAttemptStats = 'avgScore';
  public selectedMonths: string = '30';
  public config: any = {
    type: 'line',
    data: {
      labels: [],
      datasets: [
        {
          label: '',
          data: [],
          backgroundColor: 'rgba(54, 162, 235, 0.5)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          type: 'time',
          distribution: 'linear',
          time: {
            unit: 'day',
            tooltipFormat: 'dd-MM-yyyy',
            displayFormats: {
              day: 'dd MMM',
              month: 'MMM yyyy',
              semester: 'MMM yyyy',
              year: 'yyyy',
            },
          },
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
    avgNumberOfAttemptsPerQuestion: "Nombre d'essais moyen par question",
    avgInteractionRemindersPerQuestion:
      "Nombre moyen de rappels d'interaction par question",
    avgRemovedAnswers: 'Nombe moyens de réponses supprimées par question',
    hintRate: 'Taux d’utilisation des indices',
    skipRate: 'Taux de questions passées',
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

  constructor() {
    this.quizAttemptStats = Object.keys(
      this.quizAttemptStatsLabels
    ) as (keyof QuizAttemptStats)[];
  }

  ngOnInit(): void {
    _adapters._date.override({ locale: fr } as any);
    
    this.chart = new Chart('performanceChart', this.config);
    

    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quizzes = quizzes;

      console.log('Quizzes:', this.quizzes);
      //On reucupère uniquement les quiz qui ont été tentés par l'utilisateur
      this.quizzes = this.quizzes.filter(
        (quiz) =>
          this.userQuizAttempts &&
          this.userQuizAttempts.some(
            (attempt) => attempt.quizId.toString() === quiz.id.toString()
          )
      );
      this.dropdownList = this.quizzes.map((quiz) => ({
        id: quiz.id,
        itemName: `${quiz.name}`,
      }));

      this.selectedItems = [...this.dropdownList];

      this.dropdownSettings = {
        singleSelection: false,
        text: 'Sélectionnez des quiz',
        selectAllText: 'Tout sélectionner',
        unSelectAllText: 'Tout désélectionner',
        enableSearchFilter: true,
        allowSearchFilter: true,
      };
      this.updateChart();
    });
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  private filterByMonths(data: QuizAttempt[], period: string): QuizAttempt[] {
    const now = new Date();
    const dateLimit = new Date(now);
    if (period === 'allTime') {
      let userDate = this.user().dateOfCreation;
      if (userDate) {
        userDate = new Date(userDate);
        dateLimit.setFullYear(
          userDate.getFullYear(),
          userDate.getMonth(),
          userDate.getDate()
        );
      }
    } else {
      const days = parseInt(period, 10);
      dateLimit.setDate(now.getDate() - days);
    }

    const filteredData = data.filter(
      (quizAttempt) => new Date(quizAttempt.date) >= dateLimit
    );
    return filteredData.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  private getGranularity(): 'day' | 'month' | 'semester' {
    if (this.selectedMonths === 'allTime') {
      const now = Date.now();
      const created = new Date(this.user().dateOfCreation || now).getTime();
      const accountAgeDays = Math.ceil((now - created) / (1000 * 60 * 60 * 24));
      return accountAgeDays > 730 ? 'semester' : 'month';
    }

    const days = parseInt(this.selectedMonths, 10);
    if (days <= 30) return 'day';
    return 'month';
  }

  private getXAxisConfig(): {
    unit: 'day' | 'month';
    stepSize: number;
    autoSkip: boolean;
  } {
    switch (this.selectedMonths) {
      case '7':
        return { unit: 'day', stepSize: 1, autoSkip: false };
      case '30':
        return { unit: 'day', stepSize: 1, autoSkip: true };
      case '180':
      case '365':
        return { unit: 'month', stepSize: 1, autoSkip: false };
      case 'allTime': {
        const now = Date.now();
        const created = new Date(this.user().dateOfCreation || now).getTime();
        const ageDays = Math.ceil((now - created) / (1000 * 60 * 60 * 24));
        const autoSkip = ageDays > 365 ? true : false;
        return ageDays > 730
          ? { unit: 'month', stepSize: 6, autoSkip }
          : { unit: 'month', stepSize: 1, autoSkip };
      }
      default:
        return { unit: 'day', stepSize: 1, autoSkip: false };
    }
  }

  private getDateLimit(): Date {
    const now = new Date();
    if (this.selectedMonths === 'allTime') {
      const userDate = new Date(this.user().dateOfCreation ?? Date.now());
      //dans le cas ou l'utilitsateur existe depuis moins d'1mois
      if ( now.getTime() - userDate.getTime() < 30 * 24 * 60 * 60 * 1000) {
        now.setMonth(now.getMonth() - 1);
        return now;
      }
    
      return new Date(this.user().dateOfCreation || now);
    }
    const days = parseInt(this.selectedMonths, 10);
    const limit = new Date(now);
    limit.setDate(now.getDate() - days);
    return limit;
  }

  public updateChart(): void {
    if (!this.chart) return;

    const filteredByMonths = this.filterByMonths(
      this.userQuizAttempts ?? [],
      this.selectedMonths
    );
    const selectedQuizIds = this.selectedItems.map((i) => i.id.toString());
    const filteredData = filteredByMonths.filter((a) =>
      selectedQuizIds.includes(a.quizId.toString())
    );

    const stats = this.getMeanStatsPerInterval(filteredData);
    console.log('Filtered Data:', filteredData);
    const points = stats.map((i) => {
      const [year, month, day] = i.label.split('-').map(Number);
      return {
        x: new Date(year, month - 1, day),
        y: i.meansStats[this.selectedMetric],
      };
    });

    this.chart.data.datasets[0].data = points;
    this.chart.data.datasets[0].label =
      this.quizAttemptStatsLabels[this.selectedMetric];

    const { unit, stepSize, autoSkip } = this.getXAxisConfig();
    console.log(
      `Updating chart with unit: ${unit}, stepSize: ${stepSize}, autoSkip: ${autoSkip}`);
    const xScale = this.chart.options.scales.x;
    xScale.time.unit = unit;
    xScale.time.stepSize = stepSize;
    xScale.min = this.getDateLimit();
    xScale.max = new Date();
    console.log('X Scale:', xScale);
    console.log('Chart Data:', this.chart.data.datasets[0].data);
    console.log('Min Date:', xScale.min);
    console.log('Max Date:', xScale.max);

    xScale.ticks = {
      source: 'auto',
      autoSkip,
      maxRotation: 0,
      callback: (value: number | string) => {
        const date = new Date(value);
        return date.toLocaleDateString(
          'fr-FR',
          unit === 'day'
            ? { day: '2-digit', month: 'short', year: 'numeric' }
            : { month: 'short', year: 'numeric' }
        );
      },
    };
    this.chart.update();
  }

  private getMeanStatsPerInterval(data: QuizAttempt[]): {
    label: string;
    meansStats: { [K in keyof QuizAttemptStats]: number };
  }[] {
    if (!data.length) return [];

    const gran = this.getGranularity();
    const groups: Record<string, QuizAttempt[]> = {};

    data.forEach((attempt) => {
      const d = new Date(attempt.date);
      let key: string, label: string;

      if (gran === 'day') {
        key = label = d.toISOString().slice(0, 10);
      } else if (gran === 'month') {
        const m = d.getUTCMonth() + 1;
        key = `${d.getUTCFullYear()}-${String(m).padStart(2, '0')}`;
        label = `${key}-01`;
      } else {
        const month = d.getUTCMonth();
        const semStartMonth = month < 6 ? 0 : 6;
        key = `${d.getUTCFullYear()}-S${semStartMonth < 6 ? 1 : 2}`;
        label = `${d.getUTCFullYear()}-${String(semStartMonth + 1).padStart(
          2,
          '0'
        )}-01`;
      }

      if (!groups[key]) groups[key] = [];
      groups[key].push(attempt);
    });

    const statKeys = Object.keys(
      this.quizAttemptStatsLabels
    ) as (keyof QuizAttemptStats)[];
    return Object.entries(groups)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([key, attempts]) => {
        const meansStats = {} as { [K in keyof QuizAttemptStats]: number };
        statKeys.forEach((stat) => {
          const vals = attempts
            .map((a) => a.globalStats[stat])
            .filter((v) => typeof v === 'number') as number[];
          meansStats[stat] = vals.length
            ? +(vals.reduce((sum, n) => sum + n, 0) / vals.length).toFixed(2)
            : 0;
        });

        const label =
          gran === 'semester'
            ? new Date(attempts[0].date).getUTCFullYear() +
              '-' +
              (new Date(attempts[0].date).getUTCMonth() < 6 ? '01' : '07') +
              '-01'
            : gran === 'day'
            ? key
            : `${key}-01`;

        return { label, meansStats };
      });
  }

  public onMetricChange(event: any) {
    this.selectedMetric = event.target.value as keyof QuizAttemptStats;
    this.updateChart();
  }

  public onDateChange(event: any) {
    this.selectedMonths = event.target.value;
    localStorage.setItem('selectedMonths', this.selectedMonths); 
    this.updateChart();
  }
}
