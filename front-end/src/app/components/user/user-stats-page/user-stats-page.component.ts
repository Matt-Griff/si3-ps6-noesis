import { ChangeDetectorRef, Component, inject, OnDestroy, signal } from '@angular/core';
import { NgModule } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { UserService } from 'src/services/user-service.service';
import { UserStatsService } from 'src/services/user-stats-service.service';
import { StatsService } from 'src/services/user-stats.service';
import { User } from 'src/models/user.model'
import { UserStats } from 'src/models/user-stats.model';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-user-stats-page',
  templateUrl: './user-stats-page.component.html',
  styleUrls: ['./user-stats-page.component.scss'],
})
export class UserStatsPageComponent implements OnInit, OnDestroy{
  private userStatsService = inject(UserStatsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);//todo btn retour
  
  public quizAttempts: QuizAttempt[] = [];
  public quizAttempts$!: Observable<QuizAttempt[]>;
  public userID= signal<number | undefined>(undefined);
  public routeSubsciption: Subscription | null = null;
  currentUser: User|null = this.userService.getUserById(this.userID()!); 
  quizStats: any[] = [];
  userStats: any;

  dropdownList: { id: number; itemName: string }[] = [];
  selectedItems: { id: number; itemName: string }[] = [];
  dropdownSettings = {};

  constructor(
    private statsService: StatsService,
    private userService: UserService,
    private cdRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.routeSubsciption = this.route.params.subscribe(params =>{
      this.userID.set(params['id'] ? parseInt(params['id']) : undefined)
    });
    if(this.userID()){
      let user = this.userService.getUserById(this.userID()!);
      if(user){
        this.userStatsService.getQuizAttemptsByUserId(this.userID()!).subscribe(
          quizAttempts => {
            this.quizAttempts = quizAttempts;
            this.quizAttempts$.subscribe(quizAttempts => {
              this.quizAttempts = quizAttempts;
            });

      });      }
    }
    console.log(this.userID());
    this.loadUserData();
      this.loadStats();
      this.statsService.statsUpdated.subscribe(() => {
        this.loadUserData();
      });
      console.log('Stats calculées:', this.userStats);
  }

  ngOnDestroy(): void {
    this.routeSubsciption?.unsubscribe();
    }

  
    loadStats() {
      const userId = this.userService.getCurrentUserId();
      this.userStats = this.statsService.getUserStats(this.userID()!);
      this.cdRef.detectChanges(); 
    }
  
    loadUserData() {
      this.currentUser = this.userService.getCurrentUser();
      const userId = //converti en string
      this.userService.getCurrentUserId();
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
        storage: localStorage.getItem(`quizResults${userId}`)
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
