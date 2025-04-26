import { Component, inject } from '@angular/core';
import { NgModule } from '@angular/core';
import { OnInit } from '@angular/core';
import { UserService } from 'src/services/user-service.service';
import { StatsService } from 'src/services/user-stats.service';
import { User } from 'src/models/user.model'

@Component({
  selector: 'app-user-stats-page',
  templateUrl: './user-stats-page.component.html',
  styleUrls: ['./user-stats-page.component.scss'],
})
export class UserStatsPageComponent {
  userStats: any;
  quizStats: any[] = [];
  
  private userService = inject(UserService);
  private statsService = inject(StatsService);
  
  currentUser: User = this.userService.getDefaultUser();

  constructor() {}
  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData() {
    this.currentUser = this.userService.getDefaultUser();
    const userId = this.currentUser.id; 
    
    this.userStats = this.statsService.getUserStats(userId);
    this.quizStats = this.statsService.getQuizStats(userId);

    console.log('User data:', this.currentUser);
    console.log('Global stats:', this.userStats);
    console.log('Quiz stats:', this.quizStats);
  }

    refreshStats() {
    this.loadUserData();
  }
}
