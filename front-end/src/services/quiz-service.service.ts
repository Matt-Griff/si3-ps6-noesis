import { Injectable } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';
import { QUIZ_LIST } from '../mocks/quiz.mock';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';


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
    // Initialize the quizzes$ observable with the quizzes array from the mock.
    this.quizzes$.next(this.quizzes);
  }
  
  addQuiz(quiz: Quiz): void {
    // Add the quiz to the list of quizzes.
    this.quizzes.push(quiz);
    // Update the quizzes$ observable with the new list of quizzes.
    this.quizzes$.next(this.quizzes);
  }

  deleteQuiz(quizId: string): void {
    // Filter out the quiz with the given ID from the list of quizzes.
    this.quizzes = this.quizzes.filter(quiz => quiz.id !== quizId);
    // Update the quizzes$ observable with the new list of quizzes.
    this.quizzes$.next(this.quizzes);
  }
  getAllQuizzes(): Quiz[] {
    return this.quizzes;
  }
}
