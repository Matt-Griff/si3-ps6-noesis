import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Quiz } from 'src/models/quiz.model';
import { QuizLogicService } from 'src/services/quiz-logic.service';
import { QuizService } from 'src/services/quiz-service.service';

@Component({
  selector: 'app-quiz-page',
  templateUrl: './quiz-page.component.html',
  styleUrls: ['./quiz-page.component.scss']
})
export class quizPage {
  quiz!: Quiz;
  quizList!: Quiz[];
  questionNumber: string = '0';

  constructor(private route: ActivatedRoute, public quizService: QuizService, public quizLogic: QuizLogicService) { }

  ngOnInit(): void {
    const quizId = this.route.snapshot.paramMap.get('id');

    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quiz = quizzes.find((q) => q.id === quizId)!;

      if (!this.quiz) {
        console.error('Quiz introuvable !');
      }
    });
  }
  
  nextQuestion(){
    let number = parseInt(this.questionNumber);
    number += 1;
    this.questionNumber = number.toString();
  }

  questionNumberInt(){
    return parseInt(this.questionNumber);
  }

  getIdofCurrentQuestion(){
    return this.quiz.questions[this.questionNumberInt()].id;
  }

  getNumberOfAnswers(){
    return this.quizLogic.getNumberOfAnswers(this.quiz,this.getIdofCurrentQuestion());
  }

  getGridTemplateColumns(): string {
    const total = this.getNumberOfAnswers();
    const maxColumns = Math.min(total, 4);
    return `repeat(${maxColumns}, 1fr)`;
  }
}
