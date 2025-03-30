import { Component } from '@angular/core';
import { QuizLogicService } from 'src/services/quiz-logic.service';

@Component({
  selector: 'app-quiz-page-2',
  templateUrl: './quiz-page-2.component.html',
  styleUrls: ['./quiz-page-2.component.scss']
})
export class QuizPage2 {
  constructor(public quizLogic: QuizLogicService) {
    this.quizLogic.question = "Quelle est la durée d’un match de football?";
    this.quizLogic.options = [
      { text: '60 minutes', isCorrect: false, hidden: false },
      { text: '30 minutes', isCorrect: false, hidden: false },
      { text: '90 minutes', isCorrect: true, hidden: false },
      { text: '75 minutes', isCorrect: false, hidden: false }
    ];
  }
}