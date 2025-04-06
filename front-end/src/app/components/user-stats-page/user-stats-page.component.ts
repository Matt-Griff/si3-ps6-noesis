import { Component, inject } from '@angular/core';
import { NgModule } from '@angular/core';
import { OnInit } from '@angular/core';
import { UserService } from 'src/services/user-service.service';

@Component({
  selector: 'app-user-stats-page',
  templateUrl: './user-stats-page.component.html',
  styleUrls: ['./user-stats-page.component.scss'],
})
export class UserStatsPageComponent {
  private userService = inject(UserService);
  constructor() {}
  ngOnInit(): void {
    console.log(this.userService.getDefaultUserConfiguration());
  }
}
