import { Component, input, Input, InputSignal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { QuizResult } from 'src/models/quiz-result.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { User } from 'src/models/user.model';

@Component({
  selector: 'app-user-stats-history',
  templateUrl: './user-stats-history.component.html',
  styleUrls: ['./user-stats-history.component.scss']
})
export class UserStatsHistoryComponent{
  public userQuizAttempts : InputSignal<QuizAttempt[]> = input.required<QuizAttempt[]>();
  public user: InputSignal<User> = input.required<User>();
  private quizDetailRouter: Router;
  constructor(
    private router:Router
    
  ) {
    this.quizDetailRouter = router;
  }


goToQuizDetails(quizId:number,quizAttemptId:number) {

  console.log("route : ",)
  this.quizDetailRouter.navigate(["/statistiques/accueilli/"+this.user().id+"/quiz/"+quizId+"/attempt/"+quizAttemptId]);
}

  

}
