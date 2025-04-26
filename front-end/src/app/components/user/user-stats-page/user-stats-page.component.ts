import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { NgModule } from '@angular/core';
import { OnInit } from '@angular/core';
import { UserService } from 'src/services/user-service.service';
import { StatsService } from 'src/services/user-stats.service';
import { User } from 'src/models/user.model'
import { UserStats } from 'src/models/user-stats.model';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-user-stats-page',
  templateUrl: './user-stats-page.component.html',
  styleUrls: ['./user-stats-page.component.scss'],
})
export class UserStatsPageComponent implements OnInit {
  currentUser: User = this.userService.getDefaultUser(); 
  quizStats: any[] = [];
  userStats: any;
  
  constructor(
    private statsService: StatsService,
    private userService: UserService,
    private cdRef: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadUserData();
    this.loadStats();
    this.statsService.statsUpdated.subscribe(() => {
      this.loadUserData();
    });
    console.log('Stats calculées:', this.userStats);
  }

  loadStats() {
    const userId = this.userService.getCurrentUserId();
    this.userStats = this.statsService.getUserStats(userId);
    this.cdRef.detectChanges(); 
    console.log('Stats affichées:', this.userStats); // Debug
  }

  loadUserData() {
    this.currentUser = this.userService.getDefaultUser();
    const userId = this.currentUser.id;
    const stats = this.statsService.getUserStats(userId);
    this.userStats = stats || { 
      overall: {
        totalQuestions: 0,
        correctAnswers: 0,
        accuracy: 0,
        averageTime: 0
      }
    };
  
    this.quizStats = this.statsService.getQuizStats(userId) || [];
    console.log('Données chargées:', {
      user: this.currentUser,
      globalStats: this.userStats,
      quizStats: this.quizStats,
      storage: localStorage.getItem(`quizResults_${userId}`)
    });
    this.cdRef.detectChanges();
  }
  resetStats() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les statistiques ?')) {
      const userId = this.userService.getCurrentUserId();
      this.statsService.clearUserStats(userId);
      this.userStats = {
        overall: {
          totalQuestions: 0,
          correctAnswers: 0,
          accuracy: 0,
          averageTime: 0
        }
      };
      this.cdRef.detectChanges();
      console.log('UI mise à jour avec:', this.userStats);
    }
  }
}
