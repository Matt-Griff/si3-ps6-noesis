import { Component } from '@angular/core';
import { QuizLogicService } from 'src/services/quiz-logic.service';
import { ActivatedRoute } from '@angular/router';
import { Quiz } from 'src/models/quiz.model';
import { QuizService } from 'src/services/quiz-service.service';

@Component({
  selector: 'app-quiz-page-2',
  templateUrl: './quiz-page-2.component.html',
  styleUrls: ['./quiz-page-2.component.scss']
})
export class QuizPage2 {
  quiz!: Quiz;
    quizList!: Quiz[];
    questionNumber: string = '1';
  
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
  
}