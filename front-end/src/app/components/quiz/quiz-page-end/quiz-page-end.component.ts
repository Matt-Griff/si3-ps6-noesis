import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Quiz } from 'src/models/quiz.model';

@Component({
  selector: 'app-quiz-page-end',
  standalone: true,
  imports: [],
  templateUrl: './quiz-page-end.component.html',
  styleUrl: './quiz-page-end.component.scss'
})
export class QuizPageEndComponent {


  @Input() 
  public quiz: Quiz | undefined;

  constructor(private router: Router) {}

  returnHome() {
    this.router.navigate(['/']).then(() => {
      window.location.reload();
    });
  }

  returnToQuiz() {
    this.router.navigate(['/quizPage', this.quiz?.id]).then(() => {
      window.location.reload();
    });
  }
}
