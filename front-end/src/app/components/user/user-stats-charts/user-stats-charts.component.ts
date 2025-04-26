import { Component, OnInit, Input } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables); 
@Component({
  selector: 'app-user-stats-charts',
  templateUrl: './user-stats-charts.component.html',
  styleUrls: ['./user-stats-charts.component.scss'],
})
export class UserStatsChartsComponent implements OnInit {
  @Input() quizStats: any[] = [];
  @Input() globalStats: any = {};
  public config: any = {
    type: 'line',
    data: {
      labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'], 
      datasets: [
        {
          label: 'quiz',
          data: [12, 15, 13, 23, 17, 22],
          borderColor: 'rgba(75, 192, 192, 1)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          fill: true,
        },
        {
          label: 'dactylographie',
          data: [8, 11, 16, 24, 31, 28],
          borderColor: 'rgba(192, 75, 192, 1)',
          backgroundColor: 'rgba(192, 75, 192, 0.2)',
          fill: true,
        },
      ],
    },
    options: {
      responsive: true, 
      scales: {
        x: {
          title: {
            display: true,
            text: 'Temps',
          },
        },
        y: {
          min: 0,
          max: 100,
          title: {
            display: true,
            text: '% de bonnes réponses',
          },
          beginAtZero: true,
        },
      },
    },
  };

  chart: any;
  ngOnInit(): void {
    this.chart = new Chart('performanceChart', this.config);
  }
}
