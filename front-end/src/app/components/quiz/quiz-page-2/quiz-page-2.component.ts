import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Quiz } from 'src/models/quiz.model';
import { QuizLogicService } from 'src/services/quiz-logic.service';
import { QuizService } from 'src/services/quiz-service.service';

@Component({
  selector: 'app-quiz-page-2',
  templateUrl: './quiz-page-2.component.html',
  styleUrls: ['./quiz-page-2.component.scss']
})
export class QuizPage2 {
  quiz!: Quiz;

  constructor(
    private route: ActivatedRoute, 
    public quizService: QuizService,
    public quizLogic: QuizLogicService
  ) { }

  ngOnInit(): void {
    const quizId = this.route.snapshot.paramMap.get('id');
    console.log('Quiz ID:', quizId); // Debug 1

    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      console.log('Quizzes loaded:', quizzes); // Debug 2
      this.quiz = quizzes.find((q) => q.id.toString() === quizId?.toString())!;
      console.log('Selected quiz:', this.quiz); // Debug 3

      if (!this.quiz) {
        console.error('Quiz introuvable !');
      } else {
        console.log('Questions:', this.quiz.questions); // Debug 4
        console.log('Question 1:', this.quiz.questions[1]); // Debug 5
      }
    });
  }
}