import { Component, OnInit } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';
import { QuizService } from 'src/services/quiz-service.service';
import { Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quiz-list',
  templateUrl: './quizList.component.html',
  styleUrl: './quizList.component.scss'
})
export class QuizListComponent implements OnInit {

  public quizList : Quiz[] = [];
  public quizMap: Map<String, Quiz[]> = new Map<string, Quiz[]>();

  @Output()
  quizSelected: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(private router: Router, public quizService: QuizService) {
    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quizList = quizzes;
    });



    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quizList = quizzes;
      quizzes.forEach((quiz: Quiz) => {
        this.quizMap.has(quiz.theme) ? this.quizMap.get(quiz.theme)?.push(quiz) : this.quizMap.set(quiz.theme, [quiz]);
      });
    });
    console.log("Quiz list initialized:", this.quizList);
  }
  ngOnInit(): void {}

  selected(quiz: Quiz):void{
    console.log("Quiz clicked :", quiz, quiz.id);
    if (quiz.withImage === true){
      this.router.navigate(["/quizPage", quiz.id]);
    } else{
      this.router.navigate(["/quizPage2", quiz.id]);
    }
  }
}
