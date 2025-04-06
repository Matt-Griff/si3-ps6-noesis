import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Quiz } from 'src/models/quiz.model';
import { QuizCreationService } from 'src/services/quiz-creation.service';


@Component({
  selector: 'app-navbar-quiz-list',
  templateUrl: './navbar-quiz-list.component.html',
  styleUrl: './navbar-quiz-list.component.scss'
})
export class NavbarComponent implements OnInit {

  public quizCreationService: QuizCreationService;
  private router: Router;
  
  constructor(quizCreationService: QuizCreationService, router: Router){
    this.quizCreationService = quizCreationService;
    this.router = router;
  }

  ngOnInit(): void {
    
  }

  public startQuizCreation() {
    let quiz: Quiz = this.quizCreationService.createNewQuiz();
    const navigationExtras = {
      state: {
        data: {
          quiz: quiz,
          questions: [],
        }
      }
    }
    this.router.navigate(['/quiz-creation'], navigationExtras);
  }

}
