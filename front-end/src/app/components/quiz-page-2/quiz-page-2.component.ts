import { Component } from '@angular/core';
import { QuizLogicService } from 'src/services/quiz-logic.service';

@Component({
  selector: 'app-quiz-page-2',
  templateUrl: './quiz-page-2.component.html',
  styleUrls: ['./quiz-page-2.component.scss']
})
export class QuizPage2 {
  constructor(public quizLogic: QuizLogicService) {}
}