import { Component } from '@angular/core';
import { QuizLogicService } from 'src/services/quiz-logic.service';

@Component({
  selector: 'app-quiz-page',
  templateUrl: './quiz-page.component.html',
  styleUrls: ['./quiz-page.component.scss']
})
export class quizPage {
  constructor(public quizLogic: QuizLogicService){}
}