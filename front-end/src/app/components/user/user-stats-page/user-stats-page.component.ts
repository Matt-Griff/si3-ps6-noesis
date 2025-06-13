import {
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  signal,
} from '@angular/core';
import { NgModule } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { UserService } from 'src/services/user-service.service';
import { UserStatsService } from 'src/services/user-stats-service.service';
import { StatsService } from 'src/services/user-stats.service';
import { User } from 'src/models/user.model';
import { UserStats } from 'src/models/user-stats.model';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-user-stats-page',
  templateUrl: './user-stats-page.component.html',
  styleUrls: ['./user-stats-page.component.scss'],
})
export class UserStatsPageComponent implements OnInit, OnDestroy {
  private userStatsService = inject(UserStatsService);
  // private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router); //todo btn retour

  public quizAttempts: QuizAttempt[] = [];
  public quizAttempts$!: Observable<QuizAttempt[]>;
  public userID = signal<number | undefined>(undefined);
  public routeSubsciption: Subscription | null = null;
  public currentUser: User | null = null;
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
    this.routeSubsciption = this.route.params.subscribe((params) => {
      this.userID.set(params['id'] ? parseInt(params['id']) : undefined);
    });

    this.userService.users$.subscribe(users=>{
      this.currentUser = this.userService.getUserById(this.userID()!);
      console.log('Current user:', this.currentUser);

      if (this.currentUser){
        this.quizAttempts$ = this.userStatsService.getQuizAttemptsByUserId(this.userID()!);
        console.log('Quiz attempts:', this.quizAttempts$);
      }
    });
  }

  

  ngOnDestroy(): void {
    this.routeSubsciption?.unsubscribe();
  }

  
}
