import { Component, Input, OnInit } from '@angular/core';
import { StatsService } from 'src/services/user-stats.service';

@Component({
  selector: 'app-stats-details',
  templateUrl: './stats-details.component.html',
  styleUrls: ['./stats-details.component.scss']
})
export class StatsDetailsComponent implements OnInit {
  @Input() quizId!: string;
  quizDetails: any[] = [];

  constructor(private statsService: StatsService) {}

  ngOnInit(): void {
    if (this.quizId) {
      this.statsService.getQuizDetails(this.statsService.getCurrentUserId(), this.quizId)
        .subscribe(details => {
          this.quizDetails = details;
        });
    }
  }
  
}
