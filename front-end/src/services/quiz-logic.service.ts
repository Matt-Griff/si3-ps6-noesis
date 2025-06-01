import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';
import { Quiz } from '../models/quiz.model';
import { Answer, Question } from '../models/question.model';
import { QuizService } from './quiz-service.service';


@Injectable({
  providedIn: 'root'
})
export class QuizLogicService {
  constructor(private http: HttpClient, private quizService: QuizService) {}

  validateAnswer(quizId: string, questionId: string, triedThreshold: number): Observable<boolean> {
  return this.getQuiz(quizId).pipe(
    map((quiz: Quiz | undefined) => {
      if (!quiz || !quiz.questions || quiz.questions.length === 0) {
        console.error('❌ validateAnswer → quiz introuvable ou vide pour ID:', quizId);
        return false;
      }

      const question = quiz.questions.find(q => q.id === questionId);
      if (!question) {
        console.error("Question introuvable");
        return false;
      }

      const selectedOptionId = question.selectedOptionId;
      const selectedOption = question.answers.find(a => a.id === selectedOptionId);
      if (!selectedOption) return false;

      selectedOption.nbClicked++;
      question.answerChecked = true;

      if (selectedOption.isCorrect) {
        question.message = "✅ Bravo, bonne réponse !";
        question.showValidationButton = false;
        question.showNextButton = true;

        this.quizService.updateQuiz(quiz).subscribe();
        return true;
      } else {
        question.numberOfErrors++;
        question.message = "❌ Vous y êtes presque! Essayez encore.";
        question.showValidationButton = false;

        setTimeout(() => {
          const toHide = question.answers.find(a => a.id === selectedOptionId);
          if (toHide && question.numberOfErrors >= triedThreshold) {
            toHide.hidden = true;
          }

          question.selectedOptionId = undefined;
          question.answerChecked = false;
          question.message = '';
          this.quizService.updateQuiz(quiz).subscribe();
        }, 1000);

        return false;
      }
    })
  );
}




  isSelectedOptionCorrect(quizId: string, questionId: string): Observable<boolean> {
    return this.getQuiz(quizId).pipe(
      map((quiz: Quiz | undefined) => {
        const question = quiz?.questions?.find(q => q.id === questionId);
        const selected = question?.answers?.find(a => a.id === question.selectedOptionId);
        return !!selected?.isCorrect;
      })
    );
  }

  selectOption(quizId: string, questionId: string, optionId: string): Observable<void> {
    return this.getQuiz(quizId).pipe(
      map((quiz: Quiz | undefined) => {
        if (!quiz?.questions) return;

        const question = quiz.questions.find(q => q.id === questionId);
        if (!question) return;

        question.selectedOptionId = optionId;

        this.quizService.updateQuiz(quiz).subscribe();
      })
    );
  }


  resetSelection(quizId: string, questionId: string): Observable<void> {
    return this.getQuiz(quizId).pipe(
      map((quiz: Quiz | undefined) => {
        if (!quiz?.questions) return;

        const question = quiz.questions.find(q => q.id === questionId);
        if (!question) return;

        question.selectedOptionId = undefined;
        question.showValidationButton = false;
        question.message = '';

        this.quizService.updateQuiz(quiz).subscribe();
      })
    );
  }

  getVisibleOptions(question: Question, numberMaxOfAnswers: number = 10): Answer[] {
    let visibleOptions = question.answers.filter(answer => !answer.hidden);

    if (visibleOptions.length <= numberMaxOfAnswers) {
      return this.shuffleArray(visibleOptions);
    }

    let correctAnswers = visibleOptions.filter(answer => answer.isCorrect);
    let incorrectAnswers = visibleOptions.filter(answer => !answer.isCorrect);

    let options: Answer[] = [];

    if (correctAnswers.length > 0) {
      const randomCorrect = correctAnswers[Math.floor(Math.random() * correctAnswers.length)];
      options.push(randomCorrect);
    }

    while (options.length < numberMaxOfAnswers && incorrectAnswers.length > 0) {
      const randomIndex = Math.floor(Math.random() * incorrectAnswers.length);
      options.push(incorrectAnswers.splice(randomIndex, 1)[0]);
    }

    return this.shuffleArray(options);
  }

  shuffleArray<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  getNumberOfAnswers(quiz: Quiz, questionId: string): number {
    const question = quiz.questions.find(q => q.id === questionId);
    return question ? question.answers.filter(a => !a.hidden).length : 0;
  }

  getCorrectAnswers(quiz: Quiz, questionId: string): string {
    const question = quiz.questions.find(q => q.id === questionId);
    const correct = question?.answers.find(a => a.isCorrect);
    return correct?.text ?? '';
  }

  private getQuiz(quizId: string): Observable<Quiz | undefined> {
    return this.quizService.quizzes$.pipe(
      map((quizzes: Quiz[]) => {
        console.log("🔍 Recherche quiz ID:", quizId, "dans quizzes:", quizzes.map(q => q.id));
        return quizzes.find(q => q.id.toString() === quizId.toString());
      })
    );
  }

}