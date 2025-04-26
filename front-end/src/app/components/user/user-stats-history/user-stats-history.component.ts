import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-stats-history',
  templateUrl: './user-stats-history.component.html',
  styleUrls: ['./user-stats-history.component.scss']
})
export class UserStatsHistoryComponent {
  @Input() quizHistory: any[] = [];
  constructor() {
    
  }

}
