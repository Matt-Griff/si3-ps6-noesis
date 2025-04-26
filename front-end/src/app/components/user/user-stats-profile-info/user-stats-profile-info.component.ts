import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-stats-profile-info',
  templateUrl: './user-stats-profile-info.component.html',
  styleUrls: ['./user-stats-profile-info.component.scss'],
})
export class UserStatsProfileInfoComponent {
  @Input() user: any;
  @Input() stats: any;
}
