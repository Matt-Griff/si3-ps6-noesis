import { Injectable } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';
import { QUIZ_LIST } from '../mocks/quiz.mock';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { serverUrl } from 'src/config/server.config';
import { Answer, Question } from 'src/models/question.model';


@Injectable({
  providedIn: 'root'
})
export class QuizService {
  /*
   * The list of quizzes.
   * The list is retrieved from the mock data.
   */

  private serverUrl = serverUrl + '/quizzes';
  // Initialize quizzes with mock data (QUIZ_LIST).

  // Observable containing the list of quizzes, initialized with an empty array.
  // Add '$' at the end of the variable name to indicate that it is an Observable.
  public quizzes$: BehaviorSubject<Quiz[]> = new BehaviorSubject<Quiz[]>([]);
  private quizzes: Quiz[] = [];


  /* The service's constructor.
   * The constructor may take service dependencies as parameters,
   * like HttpClient here, which will allow fetching data from a server.
   */
  constructor(private http: HttpClient) {
    this.retrieveQuizzes();
  }

  retrieveQuizzes(): void {
    this.http.get<Quiz[]>(this.serverUrl).subscribe((quizList) => {
      for (let i = 0; i < quizList.length; i++) {
        let id = quizList[i].id;
  
        this.http.get<Question[]>(this.serverUrl + '/' + id + '/questions').subscribe((questions) => {
          quizList[i].questions = questions;
  
          for (let j = 0; j < questions.length; j++) {
            let questionId = questions[j].id;
  
            this.http.get<Answer[]>(this.serverUrl + '/' + id + '/questions/' + questionId + '/answers').subscribe((answers) => {
              quizList[i].questions![j].answers = answers;
  
            });
          }
        });
      }
  
      this.quizzes = quizList;
      this.quizzes$.next(this.quizzes);
    });
  }
  
  
  addQuiz(quiz: Quiz): void {
    this.quizzes.push(quiz);
    this.quizzes$.next(this.quizzes);
  }

  deleteQuiz(quizId: string): void {
    this.quizzes = this.quizzes.filter(quiz => quiz.id !== quizId);
    this.quizzes$.next(this.quizzes);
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
