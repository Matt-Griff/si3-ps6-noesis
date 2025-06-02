import { Component, OnDestroy, OnInit } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';
import { QuizService } from 'src/services/quiz-service.service';
import { Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quiz-modificator',
  templateUrl: './quiz-modificator.component.html',
  styleUrls: ['./quiz-modificator.component.scss']
})
export class QuizModificatorComponent implements OnInit {
  public quizList: Quiz[] = [];
  public quizMap: Map<string, Quiz[]> = new Map<string, Quiz[]>();
  public showValidation: boolean = false;
  private quizIdToDelete: string | null = null;
  public quizSelected: Quiz | null = null;

  constructor(private router: Router, public quizService: QuizService) {}

  ngOnInit(): void {
    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quizList = quizzes;
      this.buildQuizMap(quizzes);
    });
  }

  private buildQuizMap(quizzes: Quiz[]): void {
    this.quizMap.clear();
    quizzes.forEach((quiz: Quiz) => {
      if (this.quizMap.has(quiz.theme)) {
        this.quizMap.get(quiz.theme)!.push(quiz);
      } else {
        this.quizMap.set(quiz.theme, [quiz]);
      }
    });
  }

  public activateValidation(quizId: string): void {
    this.quizIdToDelete = quizId;
    this.quizSelected = this.quizList.find((quiz) => quiz.id === quizId) || null;
    this.showValidation = true;
  }

  public deactivateValidation(): void {
    this.showValidation = false;
    this.quizIdToDelete = null;
  }

  public confirmDelete(): void {
    if (this.quizIdToDelete) {
      this.quizService.deleteQuiz(this.quizIdToDelete);
    }
    this.deactivateValidation();
  }

  public gotoModifyQuiz(quizId: string): void {
    this.router.navigate(['/quiz-configuration', quizId], { state: { quizId: quizId } });
  }

  public playQuiz(quizId: string) {
    this.router.navigate(["/quizPage", quizId], { state: { quizId: quizId } });
  }
}
