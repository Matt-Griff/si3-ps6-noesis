import { Component, inject, OnDestroy, signal } from '@angular/core';
import { NgModule } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { UserService } from 'src/services/user-service.service';
import { UserStatsService } from 'src/services/user-stats-service.service';

@Component({
  selector: 'app-user-stats-page',
  templateUrl: './user-stats-page.component.html',
  styleUrls: ['./user-stats-page.component.scss'],
})
export class UserStatsPageComponent implements OnInit, OnDestroy{
  private userService = inject(UserService);
  private userStatsService = inject(UserStatsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);//todo btn retour
  
  public quizAttempts: QuizAttempt[] = [];
  public userID= signal<number | undefined>(undefined);
  public routeSubsciption: Subscription | null = null;

  dropdownList: { id: number; itemName: string }[] = [];
  selectedItems: { id: number; itemName: string }[] = [];
  dropdownSettings = {};

  ngOnInit(): void {
    this.routeSubsciption = this.route.params.subscribe(params =>{
      this.userID.set(params['id'] ? parseInt(params['id']) : undefined)
    });
    if(this.userID()){
      let user = this.userService.getUserById(this.userID()!);
      if(user){
        this.quizAttempts = this.userStatsService.getQuizAttemptsByUserId(this.userID()!);
      }
    }
    console.log(this.userID());
  }

  ngOnDestroy(): void {
    this.routeSubsciption?.unsubscribe();
    }
  
}
