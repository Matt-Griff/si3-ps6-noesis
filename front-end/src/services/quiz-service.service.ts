import { Injectable } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';
import { QUIZ_LIST } from '../mocks/quiz.mock';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class QuizService {
  /*
   * The list of quizzes.
   * The list is retrieved from the mock data.
   */

  // Initialize quizzes with mock data (QUIZ_LIST).
  private quizzes: Quiz[] = QUIZ_LIST; 

  // Observable containing the list of quizzes, initialized with an empty array.
  // Add '$' at the end of the variable name to indicate that it is an Observable.
  public quizzes$: BehaviorSubject<Quiz[]> = new BehaviorSubject<Quiz[]>([]);

  /* The service's constructor.
   * The constructor may take service dependencies as parameters,
   * like HttpClient here, which will allow fetching data from a server.
   */
  constructor(private http: HttpClient) {
    this.quizzes$.next(this.quizzes);
  }
  
  addQuiz(quiz: Quiz): void {
    this.quizzes.push(quiz);
    this.quizzes$.next(this.quizzes);
  }

  deleteQuiz(quizId: string): void {
    // Filter out the quiz with the given ID from the list of quizzes.
    this.quizzes = this.quizzes.filter(quiz => quiz.id !== quizId);
    // Update the quizzes$ observable with the new list of quizzes.
    this.quizzes$.next(this.quizzes);
  }

  private loadQuizzes(): void {
    const savedQuizzes = localStorage.getItem('quizzes');
    if (savedQuizzes) {
      this.quizzes = JSON.parse(savedQuizzes);
    }
  }

  getQuizById(id: string): Observable<Quiz> {
    const quiz = this.quizzes.find(q => q.id === id);
    if (!quiz) {
      throw new Error(`Quiz with id ${id} not found`);
    }
    return of(quiz);
  }
  getAllQuizzes(): Quiz[] {
    return this.quizzes;
  }
}
